import { GITHUB_CONFIG } from '../config/githubConfig';
import { CREATOR_REDEEM_REWARD, CREATOR_TOKEN_HASHES } from '../config/tokens';
import { RedeemRewardBundle } from '../utils/lessonEngine';
import {
  CryptoTokenVerifyResult,
  deriveDeviceCode,
  isCryptoTokenInput,
  RedeemTokenTier,
  sha256HexSync,
  verifyCryptoToken,
} from '../utils/redeemToken';
import {
  USED_TOKENS_STORAGE_KEY,
  verifyRedeemToken,
} from '../utils/redeemCodes';
import { safeFetch } from '../utils/safeFetch';
import { defaultKvStore, KeyValueStore } from './kvStore';
import { getOrCreatePlayerId } from './leagueService';

export const CLAIMED_REDEEM_CODES_KEY = 'claimedRedeemCodes';
const REMOTE_REDEEM_CACHE_TTL_MS = 2 * 60 * 1000;

export interface RemoteRedeemEntry {
  code: string;
  hearts?: number;
  clues?: number;
  points?: number;
  expiresAt?: string;
  label?: string;
}

export interface RemoteRedeemPayload {
  codes: RemoteRedeemEntry[];
}

export type RedeemServiceStatus =
  | 'success'
  | 'already_claimed'
  | 'expired'
  | 'wrong_device'
  | 'invalid';

export interface RedeemServiceResult {
  status: RedeemServiceStatus;
  source?: 'offline_crypto' | 'creator' | 'github' | 'legacy';
  tier?: RedeemTokenTier;
  code?: string;
  label?: string;
  reward?: RedeemRewardBundle;
}

export interface RedeemOptions {
  nowMs?: number;
  deviceCode?: string;
  secret?: string;
  creatorHashes?: readonly string[];
  remotePayload?: RemoteRedeemPayload | null;
  claimedCodes?: readonly string[];
  fetchImpl?: typeof fetch;
  store?: KeyValueStore;
}

let cachedRemotePayload: { payload: RemoteRedeemPayload; fetchedAt: number } | null = null;

export function normalizeRedeemInput(raw: string): string {
  return raw.trim().toUpperCase();
}

export async function getMyDeviceCode(store: KeyValueStore = defaultKvStore): Promise<string> {
  const playerId = await getOrCreatePlayerId(store);
  return deriveDeviceCode(playerId);
}

export async function loadClaimedRedeemCodes(
  store: KeyValueStore = defaultKvStore
): Promise<string[]> {
  try {
    const raw = await store.getItem(CLAIMED_REDEEM_CODES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
      .map((item) => normalizeRedeemInput(item));
  } catch {
    return [];
  }
}

export async function markRedeemCodeClaimed(
  normalizedCode: string,
  store: KeyValueStore = defaultKvStore
): Promise<string[]> {
  const clean = normalizeRedeemInput(normalizedCode);
  const existing = await loadClaimedRedeemCodes(store);
  if (existing.includes(clean)) return existing;
  const next = [...existing, clean].slice(-500);
  try {
    await store.setItem(CLAIMED_REDEEM_CODES_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage error
  }
  return next;
}

export async function restoreClaimedRedeemCodes(
  incomingCodes: readonly string[],
  store: KeyValueStore = defaultKvStore
): Promise<string[]> {
  const existing = await loadClaimedRedeemCodes(store);
  const merged = Array.from(
    new Set([
      ...existing,
      ...incomingCodes
        .filter((c): c is string => typeof c === 'string' && c.trim().length > 0)
        .map((c) => normalizeRedeemInput(c)),
    ])
  ).slice(0, 500);
  try {
    await store.setItem(CLAIMED_REDEEM_CODES_KEY, JSON.stringify(merged));
  } catch {
    // Ignore storage error
  }
  return merged;
}

async function loadUsedLegacyTokenHashes(store: KeyValueStore): Promise<string[]> {
  try {
    const raw = await store.getItem(USED_TOKENS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === 'string')
      : [];
  } catch {
    return [];
  }
}

async function markUsedLegacyTokenHash(hash: string, store: KeyValueStore): Promise<void> {
  const existing = await loadUsedLegacyTokenHashes(store);
  if (existing.includes(hash)) return;
  await store.setItem(USED_TOKENS_STORAGE_KEY, JSON.stringify([...existing, hash]));
}

function mapCryptoRewardToBundle(verified: CryptoTokenVerifyResult): RedeemRewardBundle | null {
  if (verified.status !== 'valid' || !verified.rewardType) return null;
  const val = Math.max(0, Math.floor(verified.rewardValue ?? 0));

  switch (verified.rewardType) {
    case 'points':
      return val > 0 ? { points: val } : null;
    case 'clues':
      return val > 0 ? { clues: val } : null;
    case 'hearts':
      return val > 0 ? { hearts: val } : null;
    case 'xp':
      return val > 0 ? { xp: val } : null;
    case 'hearts_full':
      return { refillHeartsToMax: true, hearts: 5 };
    case 'creator_refill':
      return { refillHeartsToMax: true, hearts: 5, clues: Math.max(1, val || 10) };
    case 'creator_bundle': {
      const clues = Math.max(1, val || 15);
      return { refillHeartsToMax: true, hearts: 5, clues, points: clues * 10 };
    }
    case 'creator_unlock_all':
      return { refillHeartsToMax: true, hearts: 5, clues: 50, points: Math.max(100, val) };
    default:
      return null;
  }
}

export function sanitizeRemoteRedeemPayload(raw: unknown): RemoteRedeemPayload {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { codes: [] };
  }
  const obj = raw as Record<string, unknown>;
  if (!Array.isArray(obj.codes)) {
    return { codes: [] };
  }
  const codes: RemoteRedeemEntry[] = [];
  for (const item of obj.codes) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
    const rec = item as Record<string, unknown>;
    if (typeof rec.code !== 'string' || rec.code.trim().length === 0) continue;
    codes.push({
      code: normalizeRedeemInput(rec.code),
      hearts:
        typeof rec.hearts === 'number' && Number.isFinite(rec.hearts) && rec.hearts > 0
          ? Math.floor(rec.hearts)
          : 0,
      clues:
        typeof rec.clues === 'number' && Number.isFinite(rec.clues) && rec.clues > 0
          ? Math.floor(rec.clues)
          : 0,
      points:
        typeof rec.points === 'number' && Number.isFinite(rec.points) && rec.points > 0
          ? Math.floor(rec.points)
          : 0,
      expiresAt:
        typeof rec.expiresAt === 'string' && rec.expiresAt.trim().length > 0
          ? rec.expiresAt.trim()
          : undefined,
      label:
        typeof rec.label === 'string' && rec.label.trim().length > 0
          ? rec.label.trim().slice(0, 60)
          : undefined,
    });
  }
  return { codes };
}

export async function fetchRemoteRedeemCodes(options?: {
  force?: boolean;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  nowMs?: number;
}): Promise<{ payload: RemoteRedeemPayload; fetchedFromRemote: boolean }> {
  const nowMs = options?.nowMs ?? Date.now();
  if (
    !options?.force &&
    cachedRemotePayload &&
    nowMs - cachedRemotePayload.fetchedAt < REMOTE_REDEEM_CACHE_TTL_MS
  ) {
    return { payload: cachedRemotePayload.payload, fetchedFromRemote: false };
  }

  try {
    const response = await safeFetch(GITHUB_CONFIG.redeemUrl, {
      timeoutMs: options?.timeoutMs ?? GITHUB_CONFIG.manualRequestTimeoutMs,
      fetchImpl: options?.fetchImpl,
      bustCache: true,
    });
    if (!response.ok) {
      return {
        payload: cachedRemotePayload?.payload ?? { codes: [] },
        fetchedFromRemote: false,
      };
    }
    const raw: unknown = await response.json();
    const sanitized = sanitizeRemoteRedeemPayload(raw);
    cachedRemotePayload = { payload: sanitized, fetchedAt: nowMs };
    return { payload: sanitized, fetchedFromRemote: true };
  } catch {
    return {
      payload: cachedRemotePayload?.payload ?? { codes: [] },
      fetchedFromRemote: false,
    };
  }
}

export function clearRemoteRedeemCache(): void {
  cachedRemotePayload = null;
}

/**
 * Unified 4-stage redeem evaluator:
 * 1. Offline 2-tier HMAC-SHA256 cryptographic tokens (`BLP-XXXX-XXXX-XXXX-XXXX`, replay-protected)
 * 2. Creator SHA-256 hashes (never expires, unlimited reuse)
 * 3. Legacy pre-hashed offline tokens
 * 4. GitHub `redeem.json` event codes (UTC expiry + single-use per device)
 */
export async function redeemCode(
  rawInput: string,
  options?: RedeemOptions
): Promise<RedeemServiceResult> {
  const store = options?.store ?? defaultKvStore;
  const normalized = normalizeRedeemInput(rawInput);
  if (!normalized || normalized.length < 4 || normalized.length > 64) {
    return { status: 'invalid' };
  }

  const claimedList = options?.claimedCodes
    ? options.claimedCodes.map((c) => normalizeRedeemInput(c))
    : await loadClaimedRedeemCodes(store);

  // Stage 1: Offline 2-tier cryptographic token
  if (isCryptoTokenInput(normalized)) {
    const deviceCode = options?.deviceCode ?? (await getMyDeviceCode(store));
    const verified = verifyCryptoToken(normalized, deviceCode, options?.secret);

    if (verified.status === 'wrong_device') {
      return { status: 'wrong_device' };
    }
    if (verified.status === 'unauthorized_tier' || verified.status === 'invalid') {
      return { status: 'invalid' };
    }
    if (verified.status === 'valid' && verified.canonical) {
      const canonical = normalizeRedeemInput(verified.canonical);
      if (claimedList.includes(canonical)) {
        return { status: 'already_claimed', source: 'offline_crypto', code: canonical };
      }
      const reward = mapCryptoRewardToBundle(verified);
      if (!reward) {
        return { status: 'invalid' };
      }
      await markRedeemCodeClaimed(canonical, store);
      return {
        status: 'success',
        source: 'offline_crypto',
        tier: verified.tier,
        code: canonical,
        label: verified.meta?.labelId,
        reward,
      };
    }
  }

  // Stage 2: Creator SHA-256 hash tokens (reusable, never expire)
  const creatorHashes = (options?.creatorHashes ?? CREATOR_TOKEN_HASHES)
    .map((h) => h.trim().toLowerCase())
    .filter((h) => /^[0-9a-f]{64}$/.test(h));
  if (creatorHashes.length > 0) {
    const inputHash = sha256HexSync(normalized);
    if (creatorHashes.includes(inputHash)) {
      return {
        status: 'success',
        source: 'creator',
        tier: 'creator',
        code: normalized,
        label: 'Creator Token',
        reward: { ...CREATOR_REDEEM_REWARD },
      };
    }
  }

  // Stage 3: Legacy pre-hashed offline tokens
  const usedLegacy = await loadUsedLegacyTokenHashes(store);
  const legacyRes = await verifyRedeemToken(normalized, usedLegacy);
  if (legacyRes.valid && legacyRes.hash) {
    await markUsedLegacyTokenHash(legacyRes.hash, store);
    return {
      status: 'success',
      source: 'legacy',
      tier: 'player',
      code: normalized,
      label: 'Bonus Clue',
      reward: { clues: 3 },
    };
  }
  if (legacyRes.reason === 'already_used') {
    return { status: 'already_claimed', source: 'legacy', code: normalized };
  }

  // Stage 4: GitHub redeem.json event codes
  const remotePayload =
    options?.remotePayload !== undefined
      ? options.remotePayload
      : (await fetchRemoteRedeemCodes({ fetchImpl: options?.fetchImpl, nowMs: options?.nowMs }))
          .payload;

  const entry = remotePayload?.codes.find((c) => normalizeRedeemInput(c.code) === normalized);
  if (!entry) {
    return { status: 'invalid' };
  }

  const nowMs = options?.nowMs ?? Date.now();
  if (entry.expiresAt) {
    const expiresAtMs = Date.parse(entry.expiresAt);
    if (Number.isFinite(expiresAtMs) && nowMs > expiresAtMs) {
      return { status: 'expired', source: 'github', code: normalized };
    }
  }

  if (claimedList.includes(normalized)) {
    return { status: 'already_claimed', source: 'github', code: normalized };
  }

  await markRedeemCodeClaimed(normalized, store);
  return {
    status: 'success',
    source: 'github',
    tier: 'player',
    code: normalized,
    label: entry.label,
    reward: {
      hearts: entry.hearts ?? 0,
      clues: entry.clues ?? 0,
      points: entry.points ?? 0,
    },
  };
}
