import { GITHUB_CONFIG } from '../config/githubConfig';
import {
  LeagueTierId,
  LocalizedText,
  RemoteLeaguesDataset,
  RemoteLeagueRival,
  RemoteLeagueTierConfig,
  RemoteLeagueTierReward,
} from '../models/types';
import {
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

export interface LeagueSyncResult {
  dataset: RemoteLeaguesDataset;
  fetchedFromRemote: boolean;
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

    const rawParticipants = Array.isArray(rawTier.rivals)
      ? rawTier.rivals
      : Array.isArray(rawTier.bots)
      ? rawTier.bots
      : Array.isArray(rawTier.players)
      ? rawTier.players
      : [];
    const rivals = parseTierRivals(rawParticipants, tier);
    if (rivals.length > 0) {
      matchedAnyTier = true;
    }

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
