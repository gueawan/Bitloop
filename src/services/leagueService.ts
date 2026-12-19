import { GITHUB_CONFIG } from '../config/githubConfig';
import {
  AvatarConfig,
  LeagueTierId,
  LocalizedText,
  RealLeaguePlayer,
  RemoteLeaguesDataset,
  RemoteLeagueRival,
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

export const REMOTE_LEAGUES_STORAGE_KEY = 'bitloop_remote_leagues';
export const LEAGUES_LAST_SYNC_STORAGE_KEY = 'bitloop_leagues_last_sync';
export const LEAGUES_WEEKLY_REFRESH_MS = 7 * 24 * 60 * 60 * 1000;

export const PLAYER_ID_STORAGE_KEY = 'bitloop_league_player_id';
export const REAL_LEADERBOARD_CACHE_KEY = 'bitloop_real_leaderboard_v1';
export const PENDING_LEAGUE_SYNC_KEY = 'bitloop_pending_league_sync';
export const SYNCED_LEAGUE_WEEK_KEY = 'bitloop_league_synced_week';
export const REAL_LEADERBOARD_TOP_LIMIT = 15;
export const REAL_LEADERBOARD_CACHE_TTL_MS = 60 * 1000;

export interface LeagueSyncResult {
  dataset: RemoteLeaguesDataset;
  fetchedFromRemote: boolean;
}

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
}

export interface LeagueScorePushResult {
  synced: boolean;
  skipped: boolean;
  queuedPending: boolean;
  weekId: string;
  tierId: LeagueTierId;
  playerId: string;
}

/**
 * Returns the active automatic ISO weekly key (e.g., `2026-W51`) for Firebase league partitioning.
 */
export function getCurrentLeagueWeekId(now: Date = new Date()): string {
  return getLocalWeekKey(now);
}

/**
 * Generates and persists a stable, login-free anonymous device `playerId` in `localStorage`.
 */
export function getOrCreatePlayerId(storage?: Storage): string {
  const store = getStorage(storage);
  if (store) {
    try {
      const existing = store.getItem(PLAYER_ID_STORAGE_KEY)?.trim();
      if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) {
        return existing;
      }
    } catch {
      // Fall through to generation
    }
  }

  let generated = '';
  try {
    if (typeof globalThis.crypto?.randomUUID === 'function') {
      generated = globalThis.crypto.randomUUID();
    }
  } catch {
    // Fallback below
  }
  if (!generated) {
    const rand = () => Math.floor(Math.random() * 0xffffffff).toString(16).padStart(8, '0');
    generated = `pl_${rand()}${rand()}`;
  }

  if (store) {
    try {
      store.setItem(PLAYER_ID_STORAGE_KEY, generated);
    } catch {
      // Ignore storage quota restrictions
    }
  }
  return generated;
}

/**
 * Encodes Bitloop's SVG AvatarConfig into a compact, RTDB-friendly `avatarId` string.
 */
export function encodeAvatarId(avatar: AvatarConfig): string {
  const c = clampAvatarConfig(avatar);
  const g = c.gender === 'female' ? 'f' : 'm';
  return `${g}:${c.bgIndex}:${c.skinIndex}:${c.expression}:${c.hairStyle}:${c.hairColor}:${c.accessory}:${c.outfitStyle}:${c.shirtIndex}`;
}

/**
 * Decodes an `avatarId` string back into a valid clamped AvatarConfig (or deterministic seed fallback).
 */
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
 * Validates and converts a Firebase RTDB map `{ [playerId]: { name, username, avatarId, xp, updatedAt } }`
 * into a descending XP-sorted array of real players (never fabricating bots).
 */
export function parseFirebaseLeaderboardMap(
  raw: unknown,
  limit: number = REAL_LEADERBOARD_TOP_LIMIT
): RealLeaguePlayer[] {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return [];
  }
  const obj = raw as Record<string, unknown>;
  // Reject Firebase error payloads `{ error: "..." }`
  if (typeof obj.error === 'string' && Object.keys(obj).length === 1) {
    return [];
  }

  const players: RealLeaguePlayer[] = [];
  for (const [playerId, value] of Object.entries(obj)) {
    const cleanId = playerId.trim();
    if (!cleanId || cleanId.length > 64) continue;
    if (!value || typeof value !== 'object' || Array.isArray(value)) continue;
    const item = value as Record<string, unknown>;

    const rawXp = typeof item.xp === 'number' && Number.isFinite(item.xp) ? Math.floor(item.xp) : -1;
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

const TIER_KEY_ALIASES: Record<string, LeagueTierId> = {
  bronze: 'bronze',
  perunggu: 'bronze',
  silver: 'silver',
  perak: 'silver',
  gold: 'gold',
  emas: 'gold',
  sapphire: 'sapphire',
  safir: 'sapphire',
  diamond: 'diamond',
  berlian: 'diamond',
};

function computeNextMondayIso(now: Date = new Date()): string {
  const dayFromMonday = (now.getDay() + 6) % 7;
  const daysToNextMonday = 7 - dayFromMonday;
  const nextMonday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + daysToNextMonday,
    0,
    0,
    0,
    0
  );
  return nextMonday.toISOString();
}

function buildEmptyTierConfig(tier: LeagueTierId): RemoteLeagueTierConfig {
  return {
    promotionTop: tier === 'diamond' ? 0 : PROMOTION_TOP_COUNT,
    demotionBottom: tier === 'bronze' ? 0 : DEMOTION_BOTTOM_COUNT,
    rivals: [],
  };
}

/**
 * Returns an empty season shell with ZERO simulated/fake competitors.
 * Official leaderboard participants appear strictly after a valid `leagues.json`
 * is fetched from GitHub.
 */
export function getBundledLeaguesDataset(now: Date = new Date()): RemoteLeaguesDataset {
  const weekId = getLocalWeekKey(now);
  const tiers = {} as Record<LeagueTierId, RemoteLeagueTierConfig>;
  for (const tier of LEAGUE_ORDER) {
    tiers[tier] = buildEmptyTierConfig(tier);
  }

  return {
    weekId,
    seasonTitle: {
      id: `Musim ${weekId}`,
      en: `Season ${weekId}`,
    },
    endsAt: computeNextMondayIso(now),
    tiers,
    source: 'bundled',
  };
}

function parseLocalizedTitle(raw: unknown, fallback: LocalizedText): LocalizedText {
  if (typeof raw === 'string' && raw.trim().length > 0) {
    const t = raw.trim().slice(0, 64);
    return { id: t, en: t };
  }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return fallback;
  }
  const obj = raw as Record<string, unknown>;
  const id = typeof obj.id === 'string' && obj.id.trim().length > 0 ? obj.id.trim().slice(0, 64) : fallback.id;
  const en = typeof obj.en === 'string' && obj.en.trim().length > 0 ? obj.en.trim().slice(0, 64) : fallback.en;
  return { id, en };
}

function sanitizeAvatarUrl(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 512) return undefined;
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return undefined;
}

function parsePartialAvatarConfig(raw: unknown): RemoteLeagueRival['avatarConfig'] {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined;
  const obj = raw as Record<string, unknown>;
  const out: NonNullable<RemoteLeagueRival['avatarConfig']> = {};
  if (obj.gender === 'male' || obj.gender === 'female') out.gender = obj.gender;
  if (typeof obj.bgIndex === 'number' && Number.isFinite(obj.bgIndex)) out.bgIndex = obj.bgIndex;
  if (typeof obj.skinIndex === 'number' && Number.isFinite(obj.skinIndex)) out.skinIndex = obj.skinIndex;
  if (typeof obj.expression === 'number' && Number.isFinite(obj.expression)) out.expression = obj.expression;
  if (typeof obj.hairStyle === 'number' && Number.isFinite(obj.hairStyle)) out.hairStyle = obj.hairStyle;
  if (typeof obj.hairColor === 'number' && Number.isFinite(obj.hairColor)) out.hairColor = obj.hairColor;
  if (typeof obj.accessory === 'number' && Number.isFinite(obj.accessory)) out.accessory = obj.accessory;
  if (typeof obj.outfitStyle === 'number' && Number.isFinite(obj.outfitStyle)) out.outfitStyle = obj.outfitStyle;
  if (typeof obj.shirtIndex === 'number' && Number.isFinite(obj.shirtIndex)) out.shirtIndex = obj.shirtIndex;
  return Object.keys(out).length > 0 ? out : undefined;
}

function parseTierRivals(rawRivals: unknown, tier: LeagueTierId): RemoteLeagueRival[] {
  if (!Array.isArray(rawRivals)) return [];
  const parsed: RemoteLeagueRival[] = [];
  for (let i = 0; i < rawRivals.length; i += 1) {
    const entry = rawRivals[i];
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
    const item = entry as Record<string, unknown>;
    const name =
      typeof item.name === 'string' && item.name.trim().length > 0
        ? item.name.trim().slice(0, 40)
        : null;
    if (!name) continue;

    const xpRaw = typeof item.xp === 'number' && Number.isFinite(item.xp) ? item.xp : 0;
    const id =
      typeof item.id === 'string' && item.id.trim().length > 0
        ? item.id.trim().slice(0, 40)
        : `${tier}_r${i + 1}`;
    const username =
      typeof item.username === 'string' && item.username.trim().length > 0
        ? item.username.trim().replace(/^@+/, '').slice(0, 24)
        : generateUsernameFromName(name);
    const avatarSeed =
      typeof item.avatarSeed === 'string' && item.avatarSeed.trim().length > 0
        ? item.avatarSeed.trim().slice(0, 48)
        : `${id}_${name}`;
    const streak =
      typeof item.streak === 'number' && Number.isFinite(item.streak) && item.streak >= 0
        ? Math.min(9999, Math.floor(item.streak))
        : undefined;
    const avatarUrl = sanitizeAvatarUrl(item.avatarUrl);
    const avatarConfig = parsePartialAvatarConfig(item.avatarConfig);

    parsed.push({
      id,
      name,
      username,
      xp: Math.max(0, Math.floor(xpRaw)),
      ...(streak !== undefined ? { streak } : {}),
      avatarSeed,
      ...(avatarUrl ? { avatarUrl } : {}),
      ...(avatarConfig ? { avatarConfig } : {}),
    });
  }
  return parsed.slice(0, 30);
}

/**
 * Parses and validates an external `league.json` payload into a normalized RemoteLeaguesDataset.
 * Supports `weekId`/`seasonId`, `seasonTitle`/`seasonName`, top-level `promotionCount`/`demotionCount`,
 * `rewards`, and per-tier `rivals`/`bots`/`players` lists.
 */
export function parseRemoteLeaguesJson(
  raw: unknown,
  source: 'github' | 'bundled' = 'github',
  now: Date = new Date()
): RemoteLeaguesDataset | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return null;
  }

  const obj = raw as Record<string, unknown>;
  const weekIdCandidate =
    typeof obj.weekId === 'string' && obj.weekId.trim().length > 0
      ? obj.weekId.trim()
      : typeof obj.seasonId === 'string' && obj.seasonId.trim().length > 0
      ? obj.seasonId.trim()
      : null;
  const weekId = weekIdCandidate ? weekIdCandidate.slice(0, 32) : null;

  if (!weekId) return null;

  const fallback = getBundledLeaguesDataset(now);
  const seasonTitle = parseLocalizedTitle(obj.seasonTitle ?? obj.seasonName, {
    id: `Musim ${weekId}`,
    en: `Season ${weekId}`,
  });

  const endsAt =
    typeof obj.endsAt === 'string' && Number.isFinite(Date.parse(obj.endsAt))
      ? obj.endsAt
      : fallback.endsAt;

  const version =
    typeof obj.version === 'number' && Number.isFinite(obj.version) && obj.version > 0
      ? Math.floor(obj.version)
      : undefined;

  const globalPromotionDefault =
    typeof obj.promotionCount === 'number' &&
    Number.isFinite(obj.promotionCount) &&
    obj.promotionCount >= 0
      ? Math.min(15, Math.floor(obj.promotionCount))
      : null;

  const globalDemotionDefault =
    typeof obj.demotionCount === 'number' &&
    Number.isFinite(obj.demotionCount) &&
    obj.demotionCount >= 0
      ? Math.min(15, Math.floor(obj.demotionCount))
      : null;

  let rewards: Partial<Record<LeagueTierId, RemoteLeagueTierReward>> | undefined;
  if (obj.rewards && typeof obj.rewards === 'object' && !Array.isArray(obj.rewards)) {
    const parsedRewards: Partial<Record<LeagueTierId, RemoteLeagueTierReward>> = {};
    for (const [rk, rv] of Object.entries(obj.rewards as Record<string, unknown>)) {
      const mappedTier = TIER_KEY_ALIASES[rk.trim().toLowerCase()];
      if (!mappedTier || !rv || typeof rv !== 'object' || Array.isArray(rv)) continue;
      const rec = rv as Record<string, unknown>;
      const promotion =
        typeof rec.promotion === 'number' && Number.isFinite(rec.promotion) && rec.promotion >= 0
          ? Math.floor(rec.promotion)
          : 0;
      const top1 =
        typeof rec.top1 === 'number' && Number.isFinite(rec.top1) && rec.top1 >= 0
          ? Math.floor(rec.top1)
          : 0;
      parsedRewards[mappedTier] = { promotion, top1 };
    }
    if (Object.keys(parsedRewards).length > 0) {
      rewards = parsedRewards;
    }
  }

  const rawTiers =
    obj.tiers && typeof obj.tiers === 'object' && !Array.isArray(obj.tiers)
      ? (obj.tiers as Record<string, unknown>)
      : null;

  if (!rawTiers) return null;

  const normalizedRawTiers: Partial<Record<LeagueTierId, Record<string, unknown>>> = {};
  for (const [k, v] of Object.entries(rawTiers)) {
    const mappedTier = TIER_KEY_ALIASES[k.trim().toLowerCase()];
    if (mappedTier && v && typeof v === 'object' && !Array.isArray(v)) {
      normalizedRawTiers[mappedTier] = v as Record<string, unknown>;
    }
  }

  let matchedAnyTier = false;
  const tiers = {} as Record<LeagueTierId, RemoteLeagueTierConfig>;

  for (const tier of LEAGUE_ORDER) {
    const rawTier = normalizedRawTiers[tier];
    const emptyTier = buildEmptyTierConfig(tier);

    if (!rawTier) {
      tiers[tier] = emptyTier;
      continue;
    }

    matchedAnyTier = true;

    const rawParticipants = Array.isArray(rawTier.rivals)
      ? rawTier.rivals
      : Array.isArray(rawTier.bots)
      ? rawTier.bots
      : Array.isArray(rawTier.players)
      ? rawTier.players
      : [];
    const rivals = parseTierRivals(rawParticipants, tier);

    const rawPromo =
      typeof rawTier.promotionTop === 'number'
        ? rawTier.promotionTop
        : typeof rawTier.promotionCount === 'number'
        ? rawTier.promotionCount
        : globalPromotionDefault;

    const promotionTop =
      tier === 'diamond'
        ? 0
        : typeof rawPromo === 'number' && Number.isFinite(rawPromo) && rawPromo >= 0
        ? Math.min(15, Math.floor(rawPromo))
        : emptyTier.promotionTop;

    const rawDemo =
      typeof rawTier.demotionBottom === 'number'
        ? rawTier.demotionBottom
        : typeof rawTier.demotionCount === 'number'
        ? rawTier.demotionCount
        : globalDemotionDefault;

    const demotionBottom =
      tier === 'bronze'
        ? 0
        : typeof rawDemo === 'number' && Number.isFinite(rawDemo) && rawDemo >= 0
        ? Math.min(15, Math.floor(rawDemo))
        : emptyTier.demotionBottom;

    const rewardPoints =
      typeof rawTier.rewardPoints === 'number' &&
      Number.isFinite(rawTier.rewardPoints) &&
      rawTier.rewardPoints >= 0
        ? Math.floor(rawTier.rewardPoints)
        : rewards?.[tier]?.top1;

    tiers[tier] = {
      promotionTop,
      demotionBottom,
      ...(rewardPoints !== undefined ? { rewardPoints } : {}),
      rivals,
    };
  }

  if (!matchedAnyTier) return null;

  return {
    ...(version !== undefined ? { version } : {}),
    weekId,
    seasonTitle,
    endsAt,
    ...(rewards ? { rewards } : {}),
    tiers,
    source,
  };
}

function getStorage(storage?: Storage): Storage | null {
  if (storage) return storage;
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  return null;
}

export function loadCachedLeaguesDataset(
  storage?: Storage,
  now: Date = new Date()
): RemoteLeaguesDataset {
  const store = getStorage(storage);
  if (!store) return getBundledLeaguesDataset(now);
  try {
    const raw = store.getItem(REMOTE_LEAGUES_STORAGE_KEY);
    if (!raw) return getBundledLeaguesDataset(now);
    const parsed = JSON.parse(raw) as unknown;
    return parseRemoteLeaguesJson(parsed, 'github', now) ?? getBundledLeaguesDataset(now);
  } catch {
    return getBundledLeaguesDataset(now);
  }
}

/**
 * Weekly auto-update policy:
 * Returns true if >= 7 days have passed since `bitloop_leagues_last_sync`,
 * OR if no remote sync has been recorded yet,
 * OR if the cached dataset's `endsAt` timestamp has already passed.
 */
export function shouldSyncRemoteLeagues(
  nowMs: number = Date.now(),
  storage?: Storage
): boolean {
  const store = getStorage(storage);
  if (!store) return true;

  try {
    const rawLastSync = store.getItem(LEAGUES_LAST_SYNC_STORAGE_KEY);
    if (!rawLastSync) return true;
    const lastSync = Number.parseInt(rawLastSync, 10);
    if (!Number.isFinite(lastSync) || lastSync <= 0) return true;
    if (nowMs - lastSync >= LEAGUES_WEEKLY_REFRESH_MS) return true;

    const rawCached = store.getItem(REMOTE_LEAGUES_STORAGE_KEY);
    if (rawCached) {
      const parsed = JSON.parse(rawCached) as Record<string, unknown>;
      if (typeof parsed?.endsAt === 'string') {
        const endsAtMs = Date.parse(parsed.endsAt);
        if (Number.isFinite(endsAtMs) && endsAtMs <= nowMs) {
          return true;
        }
      }
    }
    return false;
  } catch {
    return true;
  }
}

export async function syncLeaguesFromGitHub(options?: {
  url?: string;
  force?: boolean;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  storage?: Storage;
  nowMs?: number;
}): Promise<LeagueSyncResult> {
  const {
    url = GITHUB_CONFIG.leagueUrl,
    force = false,
    timeoutMs = force ? GITHUB_CONFIG.manualRequestTimeoutMs : GITHUB_CONFIG.startupTimeoutMs,
    fetchImpl,
    storage,
    nowMs = Date.now(),
  } = options ?? {};

  const nowDate = new Date(nowMs);
  const cached = loadCachedLeaguesDataset(storage, nowDate);

  if (!force && !shouldSyncRemoteLeagues(nowMs, storage)) {
    return { dataset: cached, fetchedFromRemote: false };
  }

  try {
    const res = await safeFetch(url, {
      timeoutMs,
      fetchImpl,
      bustCache: force,
    });

    if (!res.ok) {
      return { dataset: cached, fetchedFromRemote: false };
    }

    const raw = (await res.json()) as unknown;
    const parsed = parseRemoteLeaguesJson(raw, 'github', nowDate);
    if (!parsed) {
      return { dataset: cached, fetchedFromRemote: false };
    }

    const store = getStorage(storage);
    if (store) {
      try {
        store.setItem(REMOTE_LEAGUES_STORAGE_KEY, JSON.stringify(parsed));
        store.setItem(LEAGUES_LAST_SYNC_STORAGE_KEY, String(nowMs));
      } catch {
        // Ignore storage quota errors
      }
    }

    return { dataset: parsed, fetchedFromRemote: true };
  } catch {
    return { dataset: cached, fetchedFromRemote: false };
  }
}

interface RealLeaderboardCacheEntry {
  weekId: string;
  tierId: LeagueTierId;
  fetchedAt: number;
  players: RealLeaguePlayer[];
}

function readRealLeaderboardCache(
  storage?: Storage
): Record<string, RealLeaderboardCacheEntry> {
  const store = getStorage(storage);
  if (!store) return {};
  try {
    const raw = store.getItem(REAL_LEADERBOARD_CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as Record<string, RealLeaderboardCacheEntry>;
  } catch {
    return {};
  }
}

function writeRealLeaderboardCache(
  weekId: string,
  tierId: LeagueTierId,
  players: RealLeaguePlayer[],
  nowMs: number,
  storage?: Storage
): void {
  const store = getStorage(storage);
  if (!store) return;
  try {
    const existing = readRealLeaderboardCache(store);
    const key = `${weekId}:${tierId}`;
    const next: Record<string, RealLeaderboardCacheEntry> = {
      ...existing,
      [key]: { weekId, tierId, fetchedAt: nowMs, players },
    };
    // Keep cache lean: retain only the most recent 10 (week, tier) entries
    const keys = Object.keys(next);
    if (keys.length > 10) {
      keys
        .sort((a, b) => (next[a]?.fetchedAt ?? 0) - (next[b]?.fetchedAt ?? 0))
        .slice(0, keys.length - 10)
        .forEach((oldKey) => {
          delete next[oldKey];
        });
    }
    store.setItem(REAL_LEADERBOARD_CACHE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadCachedRealLeaderboard(
  tierId: LeagueTierId,
  weekId: string = getCurrentLeagueWeekId(),
  storage?: Storage
): RealLeaguePlayer[] {
  const cache = readRealLeaderboardCache(storage);
  const entry = cache[`${weekId}:${tierId}`];
  if (!entry || !Array.isArray(entry.players)) return [];
  return entry.players;
}

export function getPendingLeagueSync(storage?: Storage): PendingLeagueSyncRecord | null {
  const store = getStorage(storage);
  if (!store) return null;
  try {
    const raw = store.getItem(PENDING_LEAGUE_SYNC_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PendingLeagueSyncRecord;
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      typeof parsed.weekId !== 'string' ||
      typeof parsed.tierId !== 'string' ||
      typeof parsed.playerId !== 'string' ||
      !parsed.payload ||
      typeof parsed.payload.xp !== 'number'
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function savePendingLeagueSync(record: PendingLeagueSyncRecord | null, storage?: Storage): void {
  const store = getStorage(storage);
  if (!store) return;
  try {
    if (!record) {
      store.removeItem(PENDING_LEAGUE_SYNC_KEY);
    } else {
      store.setItem(PENDING_LEAGUE_SYNC_KEY, JSON.stringify(record));
    }
  } catch {
    // Ignore storage quota errors
  }
}

function hasSyncedWeekLocally(weekId: string, storage?: Storage): boolean {
  const store = getStorage(storage);
  if (!store) return false;
  try {
    return store.getItem(SYNCED_LEAGUE_WEEK_KEY) === weekId;
  } catch {
    return false;
  }
}

function markWeekSyncedLocally(weekId: string, storage?: Storage): void {
  const store = getStorage(storage);
  if (!store) return;
  try {
    store.setItem(SYNCED_LEAGUE_WEEK_KEY, weekId);
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Pushes the current device's real weekly XP & profile to Firebase RTDB via plain REST `PUT`.
 * - Only pushes when `xp > 0` (or when updating profile while already on this week's board).
 * - Saves a `pendingLeagueSync` record in `localStorage` if offline so it retries automatically later.
 */
export async function syncMyLeagueScore(options: {
  tierId: LeagueTierId;
  xp: number;
  profile: Pick<UserProfile, 'displayName' | 'username' | 'avatar'>;
  streak?: number;
  weekId?: string;
  playerId?: string;
  forceProfileUpdate?: boolean;
  baseUrl?: string;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  storage?: Storage;
  nowMs?: number;
}): Promise<LeagueScorePushResult> {
  const nowMs = options.nowMs ?? Date.now();
  const weekId = options.weekId?.trim() || getCurrentLeagueWeekId(new Date(nowMs));
  const tierId = options.tierId;
  const playerId = options.playerId?.trim() || getOrCreatePlayerId(options.storage);
  const baseUrl = options.baseUrl ?? GITHUB_CONFIG.firebaseLeagueBaseUrl;
  const timeoutMs = options.timeoutMs ?? GITHUB_CONFIG.manualRequestTimeoutMs;
  const cleanXp = Number.isFinite(options.xp) ? Math.max(0, Math.floor(options.xp)) : 0;

  const alreadyOnBoard = hasSyncedWeekLocally(weekId, options.storage);
  if (cleanXp <= 0 && !(options.forceProfileUpdate && alreadyOnBoard)) {
    return {
      synced: false,
      skipped: true,
      queuedPending: false,
      weekId,
      tierId,
      playerId,
    };
  }

  const payload = sanitizeFirebaseLeaguePayload({
    profile: options.profile,
    xp: cleanXp,
    streak: options.streak,
    nowMs,
  });

  const url = buildFirebasePlayerUrl(baseUrl, weekId, tierId, playerId);

  try {
    const res = await safeFetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      timeoutMs,
      fetchImpl: options.fetchImpl,
    });

    if (res.ok) {
      savePendingLeagueSync(null, options.storage);
      markWeekSyncedLocally(weekId, options.storage);
      return {
        synced: true,
        skipped: false,
        queuedPending: false,
        weekId,
        tierId,
        playerId,
      };
    }
  } catch {
    // Queue pending retry below
  }

  savePendingLeagueSync({ weekId, tierId, playerId, payload }, options.storage);
  return {
    synced: false,
    skipped: false,
    queuedPending: true,
    weekId,
    tierId,
    playerId,
  };
}

/**
 * Retries any queued `pendingLeagueSync` score push once connectivity returns.
 */
export async function flushPendingLeagueSync(options?: {
  baseUrl?: string;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  storage?: Storage;
  nowMs?: number;
}): Promise<boolean> {
  const pending = getPendingLeagueSync(options?.storage);
  if (!pending) return false;

  const currentWeekId = getCurrentLeagueWeekId(new Date(options?.nowMs ?? Date.now()));
  // Discard stale pending pushes from previous weeks so old scores never pollute a new week
  if (pending.weekId !== currentWeekId) {
    savePendingLeagueSync(null, options?.storage);
    return false;
  }

  const baseUrl = options?.baseUrl ?? GITHUB_CONFIG.firebaseLeagueBaseUrl;
  const timeoutMs = options?.timeoutMs ?? GITHUB_CONFIG.startupTimeoutMs;
  const url = buildFirebasePlayerUrl(baseUrl, pending.weekId, pending.tierId, pending.playerId);

  try {
    const res = await safeFetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pending.payload),
      timeoutMs,
      fetchImpl: options?.fetchImpl,
    });
    if (res.ok) {
      savePendingLeagueSync(null, options?.storage);
      markWeekSyncedLocally(pending.weekId, options?.storage);
      return true;
    }
  } catch {
    // Keep queued for next retry
  }
  return false;
}

/**
 * Fetches strictly the Top 15 real players for `(weekId, tierId)` from Firebase RTDB REST API.
 * Uses `orderBy="xp"&limitToLast=15` to minimize bandwidth, caches valid results in `localStorage`,
 * and returns an honest empty array (`[]`) when 0 real players exist (never fabricates bots).
 */
export async function fetchRealLeaderboard(options: {
  tierId: LeagueTierId;
  weekId?: string;
  force?: boolean;
  baseUrl?: string;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  storage?: Storage;
  nowMs?: number;
}): Promise<RealLeaderboardFetchResult> {
  const nowMs = options.nowMs ?? Date.now();
  const weekId = options.weekId?.trim() || getCurrentLeagueWeekId(new Date(nowMs));
  const tierId = options.tierId;
  const baseUrl = options.baseUrl ?? GITHUB_CONFIG.firebaseLeagueBaseUrl;
  const timeoutMs =
    options.timeoutMs ??
    (options.force ? GITHUB_CONFIG.manualRequestTimeoutMs : GITHUB_CONFIG.startupTimeoutMs);

  // Flush any offline pending score before reading the board
  if (getPendingLeagueSync(options.storage)) {
    await flushPendingLeagueSync({
      baseUrl,
      timeoutMs,
      fetchImpl: options.fetchImpl,
      storage: options.storage,
      nowMs,
    });
  }

  const cacheMap = readRealLeaderboardCache(options.storage);
  const cachedEntry = cacheMap[`${weekId}:${tierId}`];
  const cachedPlayers = cachedEntry?.players ?? [];

  if (
    !options.force &&
    cachedEntry &&
    nowMs - cachedEntry.fetchedAt < REAL_LEADERBOARD_CACHE_TTL_MS
  ) {
    return {
      players: cachedPlayers,
      fetchedFromRemote: false,
      weekId,
      tierId,
    };
  }

  const top15Url = buildFirebaseTop15Url(baseUrl, weekId, tierId, REAL_LEADERBOARD_TOP_LIMIT);

  try {
    let res = await safeFetch(top15Url, {
      timeoutMs,
      fetchImpl: options.fetchImpl,
    });

    // If Firebase RTDB rules don't yet define `.indexOn: ["xp"]`, RTDB responds 400.
    // Gracefully fall back to reading the tier node once and slicing Top 15 client-side.
    if (res.status === 400) {
      const cleanBase = baseUrl.trim().replace(/\/+$/, '');
      const unindexedUrl = `${cleanBase}/leagues/${encodeURIComponent(weekId)}/${encodeURIComponent(tierId)}.json`;
      res = await safeFetch(unindexedUrl, {
        timeoutMs,
        fetchImpl: options.fetchImpl,
      });
    }

    if (!res.ok) {
      return {
        players: cachedPlayers,
        fetchedFromRemote: false,
        weekId,
        tierId,
      };
    }

    const raw = (await res.json()) as unknown;
    const players = raw === null ? [] : parseFirebaseLeaderboardMap(raw, REAL_LEADERBOARD_TOP_LIMIT);
    writeRealLeaderboardCache(weekId, tierId, players, nowMs, options.storage);
    return {
      players,
      fetchedFromRemote: true,
      weekId,
      tierId,
    };
  } catch {
    return {
      players: cachedPlayers,
      fetchedFromRemote: false,
      weekId,
      tierId,
    };
  }
}
