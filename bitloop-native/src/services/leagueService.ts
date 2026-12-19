import { GITHUB_CONFIG } from '../config/githubConfig';
import {
  AvatarConfig,
  LeagueTierId,
  LocalizedText,
  RealLeaguePlayer,
  RemoteLeaguesDataset,
  RemoteLeagueTierConfig,
  RemoteLeagueTierReward,
  UserProfile,
} from '../models/types';
import {
  avatarConfigFromSeed,
  clampAvatarConfig,
  DEMOTION_BOTTOM_COUNT,
  generateUsernameFromName,
  getLocalWeekKey,
  LEAGUE_ORDER,
  PROMOTION_TOP_COUNT,
} from '../utils/leagueEngine';
import { safeFetch } from '../utils/safeFetch';
import { defaultKvStore, KeyValueStore } from './kvStore';

export const REMOTE_LEAGUES_STORAGE_KEY = 'bitloop_remote_leagues';
export const LEAGUES_LAST_SYNC_STORAGE_KEY = 'bitloop_leagues_last_sync';
export const PLAYER_ID_STORAGE_KEY = 'bitloop_league_player_id';
export const REAL_LEADERBOARD_CACHE_KEY = 'bitloop_real_leaderboard_v1';
export const PENDING_LEAGUE_SYNC_KEY = 'bitloop_pending_league_sync';
export const REAL_LEADERBOARD_TOP_LIMIT = 15;
export const REAL_LEADERBOARD_CACHE_TTL_MS = 60 * 1000;

export interface FirebaseLeaguePayload {
  name: string;
  username: string;
  avatarId: string;
  xp: number;
  updatedAt: number;
  streak?: number;
}

export interface PendingLeagueSyncRecord {
  weekId: string;
  tierId: LeagueTierId;
  playerId: string;
  payload: FirebaseLeaguePayload;
}

export interface RealLeaderboardFetchResult {
  players: RealLeaguePlayer[];
  fetchedFromRemote: boolean;
  weekId: string;
  tierId: LeagueTierId;
  error?: string;
}

export interface LeagueScorePushResult {
  synced: boolean;
  skipped: boolean;
  queuedPending: boolean;
  weekId: string;
  tierId: LeagueTierId;
  playerId: string;
}

export interface LeagueSyncResult {
  dataset: RemoteLeaguesDataset;
  fetchedFromRemote: boolean;
}

function generateCryptoUuid(): string {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const Crypto = require('expo-crypto') as { randomUUID?: () => string };
    if (typeof Crypto?.randomUUID === 'function') {
      return Crypto.randomUUID();
    }
  } catch {
    // Ignore outside React Native
  }
  try {
    if (typeof globalThis.crypto?.randomUUID === 'function') {
      return globalThis.crypto.randomUUID();
    }
  } catch {
    // Ignore if global crypto is unavailable
  }
  const rand = () => Math.floor(Math.random() * 0xffffffff).toString(16).padStart(8, '0');
  return `pl_${rand()}${rand()}`;
}

export function getCurrentLeagueWeekId(now: Date = new Date()): string {
  return getLocalWeekKey(now);
}

/**
 * Generates and persists a stable, login-free anonymous device `playerId` in AsyncStorage.
 */
export async function getOrCreatePlayerId(
  store: KeyValueStore = defaultKvStore
): Promise<string> {
  try {
    const existing = (await store.getItem(PLAYER_ID_STORAGE_KEY))?.trim();
    if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) {
      return existing;
    }
  } catch {
    // Fall through to generation
  }

  const generated = generateCryptoUuid();
  try {
    await store.setItem(PLAYER_ID_STORAGE_KEY, generated);
  } catch {
    // Ignore write failures
  }
  return generated;
}

export function encodeAvatarId(avatar: AvatarConfig): string {
  const c = clampAvatarConfig(avatar);
  const g = c.gender === 'female' ? 'f' : 'm';
  return `${g}:${c.bgIndex}:${c.skinIndex}:${c.expression}:${c.hairStyle}:${c.hairColor}:${c.accessory}:${c.outfitStyle}:${c.shirtIndex}`;
}

export function decodeAvatarId(avatarId: string, fallbackSeed = 'bitloop'): AvatarConfig {
  const trimmed = avatarId.trim();
  const match = /^([mf]):(\d+):(\d+):(\d+):(\d+):(\d+):(\d+):(\d+):(\d+)$/.exec(trimmed);
  if (!match) {
    return avatarConfigFromSeed(trimmed || fallbackSeed);
  }
  return clampAvatarConfig({
    gender: match[1] === 'f' ? 'female' : 'male',
    bgIndex: Number(match[2]),
    skinIndex: Number(match[3]),
    expression: Number(match[4]),
    hairStyle: Number(match[5]),
    hairColor: Number(match[6]),
    accessory: Number(match[7]),
    outfitStyle: Number(match[8]),
    shirtIndex: Number(match[9]),
  });
}

export function buildFirebasePlayerUrl(
  baseUrl: string,
  weekId: string,
  tierId: LeagueTierId,
  playerId: string
): string {
  const cleanBase = baseUrl.trim().replace(/\/+$/, '');
  return `${cleanBase}/leagues/${encodeURIComponent(weekId)}/${encodeURIComponent(tierId)}/${encodeURIComponent(playerId)}.json`;
}

export function buildFirebaseTop15Url(
  baseUrl: string,
  weekId: string,
  tierId: LeagueTierId,
  limit: number = REAL_LEADERBOARD_TOP_LIMIT
): string {
  const cleanBase = baseUrl.trim().replace(/\/+$/, '');
  return `${cleanBase}/leagues/${encodeURIComponent(weekId)}/${encodeURIComponent(tierId)}.json?orderBy=%22xp%22&limitToLast=${Math.max(1, Math.min(50, Math.floor(limit)))}`;
}

/**
 * Converts a Firebase RTDB map `{ [playerId]: { ... } }` into a descending XP-sorted
 * array of real players. Never fabricates bots.
 */
export function parseFirebaseLeaderboardMap(
  raw: unknown,
  limit: number = REAL_LEADERBOARD_TOP_LIMIT
): RealLeaguePlayer[] {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return [];
  }
  const obj = raw as Record<string, unknown>;
  if (typeof obj.error === 'string' && Object.keys(obj).length === 1) {
    return [];
  }

  const players: RealLeaguePlayer[] = [];
  for (const [playerId, value] of Object.entries(obj)) {
    const cleanId = playerId.trim();
    if (!cleanId || cleanId.length > 64) continue;
    if (!value || typeof value !== 'object' || Array.isArray(value)) continue;
    const item = value as Record<string, unknown>;

    const rawXp =
      typeof item.xp === 'number' && Number.isFinite(item.xp) ? Math.floor(item.xp) : -1;
    if (rawXp <= 0) continue;

    const name =
      typeof item.name === 'string' && item.name.trim().length > 0
        ? item.name.trim().slice(0, 40)
        : 'Coder';
    const username =
      typeof item.username === 'string' && item.username.trim().length > 0
        ? item.username.trim().replace(/^@+/, '').slice(0, 24)
        : generateUsernameFromName(name);
    const avatarId =
      typeof item.avatarId === 'string' && item.avatarId.trim().length > 0
        ? item.avatarId.trim().slice(0, 64)
        : cleanId;
    const updatedAt =
      typeof item.updatedAt === 'number' && Number.isFinite(item.updatedAt) && item.updatedAt > 0
        ? Math.floor(item.updatedAt)
        : Number.MAX_SAFE_INTEGER;
    const streak =
      typeof item.streak === 'number' && Number.isFinite(item.streak) && item.streak >= 0
        ? Math.min(9999, Math.floor(item.streak))
        : undefined;

    players.push({
      playerId: cleanId,
      name,
      username,
      avatarId,
      xp: rawXp,
      updatedAt,
      ...(streak !== undefined ? { streak } : {}),
    });
  }

  players.sort((a, b) => {
    if (b.xp !== a.xp) return b.xp - a.xp;
    if (a.updatedAt !== b.updatedAt) return a.updatedAt - b.updatedAt;
    return a.playerId.localeCompare(b.playerId);
  });

  return players.slice(0, Math.max(1, limit));
}

export function sanitizeFirebaseLeaguePayload(input: {
  profile: Pick<UserProfile, 'displayName' | 'username' | 'avatar'>;
  xp: number;
  streak?: number;
  nowMs?: number;
}): FirebaseLeaguePayload {
  const name = (input.profile.displayName || 'Coder').trim().slice(0, 40) || 'Coder';
  const username =
    (input.profile.username || '').trim().replace(/^@+/, '').slice(0, 24) ||
    generateUsernameFromName(name);
  const xp = Number.isFinite(input.xp) ? Math.max(0, Math.floor(input.xp)) : 0;
  const updatedAt =
    typeof input.nowMs === 'number' && Number.isFinite(input.nowMs) && input.nowMs > 0
      ? Math.floor(input.nowMs)
      : Date.now();
  const streak =
    typeof input.streak === 'number' && Number.isFinite(input.streak) && input.streak >= 0
      ? Math.min(9999, Math.floor(input.streak))
      : undefined;

  return {
    name,
    username,
    avatarId: encodeAvatarId(input.profile.avatar),
    xp,
    updatedAt,
    ...(streak !== undefined ? { streak } : {}),
  };
}

interface LeaderboardCacheEnvelope {
  weekId: string;
  tierId: LeagueTierId;
  fetchedAt: number;
  players: RealLeaguePlayer[];
}

export async function loadCachedRealLeaderboard(
  weekId: string,
  tierId: LeagueTierId,
  store: KeyValueStore = defaultKvStore
): Promise<{ players: RealLeaguePlayer[]; fetchedAt: number }> {
  try {
    const raw = await store.getItem(REAL_LEADERBOARD_CACHE_KEY);
    if (!raw) return { players: [], fetchedAt: 0 };
    const parsed = JSON.parse(raw) as Partial<LeaderboardCacheEnvelope>;
    if (parsed.weekId !== weekId || parsed.tierId !== tierId || !Array.isArray(parsed.players)) {
      return { players: [], fetchedAt: 0 };
    }
    return {
      players: parsed.players,
      fetchedAt: typeof parsed.fetchedAt === 'number' ? parsed.fetchedAt : 0,
    };
  } catch {
    return { players: [], fetchedAt: 0 };
  }
}

async function saveCachedRealLeaderboard(
  envelope: LeaderboardCacheEnvelope,
  store: KeyValueStore = defaultKvStore
): Promise<void> {
  try {
    await store.setItem(REAL_LEADERBOARD_CACHE_KEY, JSON.stringify(envelope));
  } catch {
    // Ignore cache write errors
  }
}

export async function loadPendingLeagueSync(
  store: KeyValueStore = defaultKvStore
): Promise<PendingLeagueSyncRecord | null> {
  try {
    const raw = await store.getItem(PENDING_LEAGUE_SYNC_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PendingLeagueSyncRecord;
    if (!parsed || !parsed.weekId || !parsed.tierId || !parsed.playerId || !parsed.payload) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

async function savePendingLeagueSync(
  record: PendingLeagueSyncRecord | null,
  store: KeyValueStore = defaultKvStore
): Promise<void> {
  try {
    if (!record) {
      await store.removeItem(PENDING_LEAGUE_SYNC_KEY);
    } else {
      await store.setItem(PENDING_LEAGUE_SYNC_KEY, JSON.stringify(record));
    }
  } catch {
    // Ignore cache write errors
  }
}

/**
 * Fetches Top 15 real players for the active week & tier from Firebase RTDB REST API.
 * Falls back cleanly to AsyncStorage cache on network error. Never fabricates bots.
 */
export async function fetchRealLeaderboard(options: {
  tierId: LeagueTierId;
  weekId?: string;
  force?: boolean;
  baseUrl?: string;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  store?: KeyValueStore;
  nowMs?: number;
}): Promise<RealLeaderboardFetchResult> {
  const store = options.store ?? defaultKvStore;
  const nowMs = options.nowMs ?? Date.now();
  const weekId = options.weekId ?? getCurrentLeagueWeekId(new Date(nowMs));
  const tierId = options.tierId;
  const cached = await loadCachedRealLeaderboard(weekId, tierId, store);

  if (
    !options.force &&
    cached.fetchedAt > 0 &&
    nowMs - cached.fetchedAt < REAL_LEADERBOARD_CACHE_TTL_MS
  ) {
    return {
      players: cached.players,
      fetchedFromRemote: false,
      weekId,
      tierId,
    };
  }

  const baseUrl = options.baseUrl ?? GITHUB_CONFIG.firebaseLeagueBaseUrl;
  const url = buildFirebaseTop15Url(baseUrl, weekId, tierId, REAL_LEADERBOARD_TOP_LIMIT);

  try {
    const response = await safeFetch(url, {
      timeoutMs: options.timeoutMs ?? GITHUB_CONFIG.manualRequestTimeoutMs,
      fetchImpl: options.fetchImpl,
    });
    if (!response.ok) {
      return {
        players: cached.players,
        fetchedFromRemote: false,
        weekId,
        tierId,
        error: `HTTP ${response.status}`,
      };
    }
    const raw: unknown = await response.json();
    const players = parseFirebaseLeaderboardMap(raw, REAL_LEADERBOARD_TOP_LIMIT);
    await saveCachedRealLeaderboard({ weekId, tierId, fetchedAt: nowMs, players }, store);
    return {
      players,
      fetchedFromRemote: true,
      weekId,
      tierId,
    };
  } catch (err) {
    return {
      players: cached.players,
      fetchedFromRemote: false,
      weekId,
      tierId,
      error: err instanceof Error ? err.message : 'Network error',
    };
  }
}

/**
 * Pushes the device's weekly XP & profile to Firebase RTDB via `PUT`.
 * Automatically queues `pendingLeagueSync` in AsyncStorage when offline so it retries later.
 */
export async function syncMyLeagueScore(options: {
  tierId: LeagueTierId;
  profile: Pick<UserProfile, 'displayName' | 'username' | 'avatar'>;
  xp: number;
  streak?: number;
  weekId?: string;
  baseUrl?: string;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  store?: KeyValueStore;
  nowMs?: number;
}): Promise<LeagueScorePushResult> {
  const store = options.store ?? defaultKvStore;
  const nowMs = options.nowMs ?? Date.now();
  const weekId = options.weekId ?? getCurrentLeagueWeekId(new Date(nowMs));
  const playerId = await getOrCreatePlayerId(store);

  const payload = sanitizeFirebaseLeaguePayload({
    profile: options.profile,
    xp: options.xp,
    streak: options.streak,
    nowMs,
  });

  if (payload.xp <= 0) {
    return {
      synced: false,
      skipped: true,
      queuedPending: false,
      weekId,
      tierId: options.tierId,
      playerId,
    };
  }

  const baseUrl = options.baseUrl ?? GITHUB_CONFIG.firebaseLeagueBaseUrl;
  const url = buildFirebasePlayerUrl(baseUrl, weekId, options.tierId, playerId);

  try {
    const response = await safeFetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      timeoutMs: options.timeoutMs ?? GITHUB_CONFIG.manualRequestTimeoutMs,
      fetchImpl: options.fetchImpl,
    });
    if (response.ok) {
      await savePendingLeagueSync(null, store);
      return {
        synced: true,
        skipped: false,
        queuedPending: false,
        weekId,
        tierId: options.tierId,
        playerId,
      };
    }
  } catch {
    // Queue retry below
  }

  await savePendingLeagueSync({ weekId, tierId: options.tierId, playerId, payload }, store);
  return {
    synced: false,
    skipped: false,
    queuedPending: true,
    weekId,
    tierId: options.tierId,
    playerId,
  };
}

export async function flushPendingLeagueSync(options?: {
  baseUrl?: string;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  store?: KeyValueStore;
}): Promise<boolean> {
  const store = options?.store ?? defaultKvStore;
  const pending = await loadPendingLeagueSync(store);
  if (!pending) return false;

  const baseUrl = options?.baseUrl ?? GITHUB_CONFIG.firebaseLeagueBaseUrl;
  const url = buildFirebasePlayerUrl(baseUrl, pending.weekId, pending.tierId, pending.playerId);

  try {
    const response = await safeFetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pending.payload),
      timeoutMs: options?.timeoutMs ?? GITHUB_CONFIG.requestTimeoutMs,
      fetchImpl: options?.fetchImpl,
    });
    if (response.ok) {
      await savePendingLeagueSync(null, store);
      return true;
    }
  } catch {
    // Keep queued
  }
  return false;
}

export function createEmptyRemoteLeaguesDataset(
  now: Date = new Date()
): RemoteLeaguesDataset {
  const weekId = getCurrentLeagueWeekId(now);
  const emptyTier = (): RemoteLeagueTierConfig => ({
    promotionTop: PROMOTION_TOP_COUNT,
    demotionBottom: DEMOTION_BOTTOM_COUNT,
    rivals: [],
  });
  const tiers: Record<LeagueTierId, RemoteLeagueTierConfig> = {
    bronze: emptyTier(),
    silver: emptyTier(),
    gold: emptyTier(),
    sapphire: emptyTier(),
    diamond: emptyTier(),
  };
  return {
    weekId,
    seasonTitle: { id: 'Liga Mingguan Bitloop', en: 'Bitloop Weekly League' },
    endsAt: '',
    source: 'bundled',
    tiers,
  };
}

function parseLocalizedLabel(raw: unknown, fallback: string): LocalizedText {
  if (typeof raw === 'string' && raw.trim()) {
    return { id: raw.trim(), en: raw.trim() };
  }
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    const obj = raw as Record<string, unknown>;
    const idText = typeof obj.id === 'string' && obj.id.trim() ? obj.id.trim() : fallback;
    const enText = typeof obj.en === 'string' && obj.en.trim() ? obj.en.trim() : idText;
    return { id: idText, en: enText };
  }
  return { id: fallback, en: fallback };
}

export function parseRemoteLeaguesMetadata(
  raw: unknown,
  now: Date = new Date()
): RemoteLeaguesDataset {
  const base = createEmptyRemoteLeaguesDataset(now);
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return base;
  }
  const obj = raw as Record<string, unknown>;
  const rawSeasonName =
    typeof obj.seasonName === 'string' && obj.seasonName.trim()
      ? obj.seasonName.trim()
      : 'Liga Mingguan Bitloop';
  const seasonTitle = parseLocalizedLabel(obj.seasonTitle ?? rawSeasonName, rawSeasonName);
  const promotionCount =
    typeof obj.promotionCount === 'number' && obj.promotionCount > 0
      ? Math.floor(obj.promotionCount)
      : PROMOTION_TOP_COUNT;
  const demotionCount =
    typeof obj.demotionCount === 'number' && obj.demotionCount >= 0
      ? Math.floor(obj.demotionCount)
      : DEMOTION_BOTTOM_COUNT;

  const tiers: Record<LeagueTierId, RemoteLeagueTierConfig> = { ...base.tiers };
  for (const tierId of LEAGUE_ORDER) {
    tiers[tierId] = {
      promotionTop: promotionCount,
      demotionBottom: demotionCount,
      rivals: [],
    };
  }

  const rewards: Partial<Record<LeagueTierId, RemoteLeagueTierReward>> = {};
  if (obj.rewards && typeof obj.rewards === 'object' && !Array.isArray(obj.rewards)) {
    for (const [tierId, val] of Object.entries(obj.rewards as Record<string, unknown>)) {
      if (!LEAGUE_ORDER.includes(tierId as LeagueTierId) || !val || typeof val !== 'object') {
        continue;
      }
      const r = val as Record<string, unknown>;
      rewards[tierId as LeagueTierId] = {
        promotion: typeof r.promotion === 'number' ? r.promotion : 25,
        top1: typeof r.top1 === 'number' ? r.top1 : 60,
      };
    }
  }

  return {
    ...base,
    weekId: typeof obj.weekId === 'string' && obj.weekId.trim() ? obj.weekId.trim() : base.weekId,
    seasonTitle,
    endsAt: typeof obj.endsAt === 'string' ? obj.endsAt.trim() : '',
    tiers,
    rewards: Object.keys(rewards).length > 0 ? rewards : undefined,
    source: 'github',
  };
}

export async function syncLeaguesMetadataFromGitHub(options?: {
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  store?: KeyValueStore;
  bustCache?: boolean;
}): Promise<LeagueSyncResult> {
  const store = options?.store ?? defaultKvStore;
  try {
    const response = await safeFetch(GITHUB_CONFIG.leagueUrl, {
      timeoutMs: options?.timeoutMs ?? GITHUB_CONFIG.requestTimeoutMs,
      fetchImpl: options?.fetchImpl,
      bustCache: options?.bustCache ?? false,
    });
    if (response.ok) {
      const raw: unknown = await response.json();
      const dataset = parseRemoteLeaguesMetadata(raw);
      await store.setItem(REMOTE_LEAGUES_STORAGE_KEY, JSON.stringify(dataset));
      await store.setItem(LEAGUES_LAST_SYNC_STORAGE_KEY, String(Date.now()));
      return { dataset, fetchedFromRemote: true };
    }
  } catch {
    // Fall back to cached dataset
  }

  try {
    const cachedRaw = await store.getItem(REMOTE_LEAGUES_STORAGE_KEY);
    if (cachedRaw) {
      return { dataset: JSON.parse(cachedRaw) as RemoteLeaguesDataset, fetchedFromRemote: false };
    }
  } catch {
    // Ignore parse error
  }
  return { dataset: createEmptyRemoteLeaguesDataset(), fetchedFromRemote: false };
}
