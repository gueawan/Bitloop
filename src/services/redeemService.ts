import { GITHUB_CONFIG } from '../config/githubConfig';
import { CREATOR_REDEEM_REWARD, CREATOR_TOKEN_HASHES } from '../config/tokens';
import { safeFetch } from '../utils/safeFetch';
import { RedeemRewardBundle } from '../utils/lessonEngine';
import {
  deriveDeviceCode,
  isPlnTokenInput,
  PlnTokenTier,
  PlnVerifyResult,
  verifyPlnToken,
} from '../utils/plnToken';
import { getOrCreatePlayerId } from './leagueService';
import {
  loadUsedTokenHashes,
  markTokenHashUsed,
  sha256Hex,
  verifyRedeemToken,
} from '../utils/redeemCodes';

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
  source?: 'offline_pln' | 'creator' | 'github' | 'legacy';
  tier?: PlnTokenTier;
  code?: string;
  label?: string;
  reward?: RedeemRewardBundle;
}

export interface RedeemOptions {
  nowMs?: number;
  deviceCode?: string;
  creatorHashes?: readonly string[];
  remotePayload?: RemoteRedeemPayload | null;
  claimedCodes?: readonly string[];
  persistClaim?: (normalizedCode: string) => void;
  fetchImpl?: typeof fetch;
  storage?: Storage;
}

let cachedRemotePayload: { payload: RemoteRedeemPayload; fetchedAt: number } | null = null;

/**
 * Normalizes user redeem input consistently with `scripts/hash-token.mjs`:
 * trims outer whitespace and uppercases.
 */
export function normalizeRedeemInput(raw: string): string {
  return raw.trim().toUpperCase();
}

export function getMyDeviceCode(storage?: Storage): string {
  const playerId = getOrCreatePlayerId(storage);
  return deriveDeviceCode(playerId);
}

export function loadClaimedRedeemCodes(storage?: Storage): string[] {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : null);
  if (!store) return [];
  try {
    const raw = store.getItem(CLAIMED_REDEEM_CODES_KEY);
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

export function markRedeemCodeClaimed(normalizedCode: string, storage?: Storage): string[] {
  const clean = normalizeRedeemInput(normalizedCode);
  const existing = loadClaimedRedeemCodes(storage);
  if (existing.includes(clean)) return existing;
  const next = [...existing, clean];
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : null);
  if (store) {
    try {
      store.setItem(CLAIMED_REDEEM_CODES_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }
  return next;
}

export function restoreClaimedRedeemCodes(
  incomingCodes: readonly string[],
  storage?: Storage
): string[] {
  const merged = Array.from(
    new Set([
      ...loadClaimedRedeemCodes(storage),
      ...incomingCodes
        .filter((c): c is string => typeof c === 'string' && c.trim().length > 0)
        .map((c) => normalizeRedeemInput(c)),
    ])
  ).slice(0, 500);
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : null);
  if (store) {
    try {
      store.setItem(CLAIMED_REDEEM_CODES_KEY, JSON.stringify(merged));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }
  return merged;
}

function mapPlnRewardToBundle(verified: PlnVerifyResult): RedeemRewardBundle | null {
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

/**
 * Fetches player event redeem codes from GitHub `redeem.json` with silent fallback.
 */
export async function fetchRemoteRedeemCodes(
  options?: { force?: boolean; timeoutMs?: number; fetchImpl?: typeof fetch; nowMs?: number }
): Promise<RemoteRedeemPayload> {
  const result = await fetchRemoteRedeemCodesWithMeta(options);
  return result.payload;
}

export async function fetchRemoteRedeemCodesWithMeta(
  options?: { force?: boolean; timeoutMs?: number; fetchImpl?: typeof fetch; nowMs?: number }
): Promise<{ payload: RemoteRedeemPayload; fetchedFromRemote: boolean }> {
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
 * Self-managed redeem verification pipeline:
 * 1. Creator Token (SHA-256 hashed via Web Crypto API; unlimited reuse, never expires)
 * 2. Player Event Token (GitHub `redeem.json`; enforces `expiresAt` and single-use per device)
 * 3. Legacy pre-hashed single-use token fallback (`redeemCodes.ts`)
 */
export async function redeemCode(
  rawInput: string,
  options?: RedeemOptions
): Promise<RedeemServiceResult> {
  const normalized = normalizeRedeemInput(rawInput);
  if (normalized.length < 3) {
    return { status: 'invalid' };
  }

  const nowMs = options?.nowMs ?? Date.now();
  const creatorHashes = (options?.creatorHashes ?? CREATOR_TOKEN_HASHES).map((h) =>
    h.trim().toLowerCase()
  );

  // 1. Creator Token (SHA-256 client-side verification, never expires, unlimited reuse)
  try {
    const inputHash = (await sha256Hex(normalized)).toLowerCase();
    if (creatorHashes.includes(inputHash)) {
      return {
        status: 'success',
        source: 'creator',
        label: 'Creator Token',
        reward: {
          refillHeartsToMax: CREATOR_REDEEM_REWARD.refillHeartsToMax,
          hearts: CREATOR_REDEEM_REWARD.hearts,
          clues: CREATOR_REDEEM_REWARD.clues,
          points: CREATOR_REDEEM_REWARD.points,
        },
      };
    }
  } catch {
    // Web Crypto unavailable; continue to remote check safely
  }

  // 1.5 Offline PLN-Style 2-Tier Cryptographic Token (`BLP-XXXX-XXXX-XXXX-XXXX`)
  if (isPlnTokenInput(rawInput)) {
    const currentDeviceCode = options?.deviceCode ?? getMyDeviceCode(options?.storage);
    const plnResult = verifyPlnToken(rawInput, currentDeviceCode);

    if (plnResult.status === 'wrong_device') {
      return { status: 'wrong_device', source: 'offline_pln' };
    }
    if (plnResult.status !== 'valid' || !plnResult.canonical) {
      return { status: 'invalid', source: 'offline_pln' };
    }

    const reward = mapPlnRewardToBundle(plnResult);
    if (!reward) {
      return { status: 'invalid', source: 'offline_pln' };
    }

    const claimed = options?.claimedCodes ?? loadClaimedRedeemCodes(options?.storage);
    if (claimed.includes(plnResult.canonical)) {
      return {
        status: 'already_claimed',
        source: 'offline_pln',
        tier: plnResult.tier,
        code: plnResult.canonical,
        label: plnResult.meta?.labelId,
      };
    }

    if (options?.persistClaim) {
      options.persistClaim(plnResult.canonical);
    } else {
      markRedeemCodeClaimed(plnResult.canonical, options?.storage);
    }

    return {
      status: 'success',
      source: 'offline_pln',
      tier: plnResult.tier,
      code: plnResult.canonical,
      label: plnResult.meta?.labelId,
      reward,
    };
  }

  // 2. Player Event Tokens from GitHub `redeem.json`
  const payload =
    options?.remotePayload !== undefined
      ? sanitizeRemoteRedeemPayload(options.remotePayload)
      : await fetchRemoteRedeemCodes({ fetchImpl: options?.fetchImpl, nowMs });

  const matchedEntry = payload.codes.find(
    (entry) => normalizeRedeemInput(entry.code) === normalized
  );

  if (matchedEntry) {
    if (matchedEntry.expiresAt) {
      const expiresMs = Date.parse(matchedEntry.expiresAt);
      if (Number.isFinite(expiresMs) && nowMs > expiresMs) {
        return {
          status: 'expired',
          source: 'github',
          code: normalized,
          label: matchedEntry.label,
        };
      }
    }

    const claimed = options?.claimedCodes ?? loadClaimedRedeemCodes();
    if (claimed.includes(normalized)) {
      return {
        status: 'already_claimed',
        source: 'github',
        code: normalized,
        label: matchedEntry.label,
      };
    }

    const hearts = Math.max(0, Math.floor(matchedEntry.hearts ?? 0));
    const clues = Math.max(0, Math.floor(matchedEntry.clues ?? 0));
    const points = Math.max(0, Math.floor(matchedEntry.points ?? 0));

    if (hearts === 0 && clues === 0 && points === 0) {
      return { status: 'invalid' };
    }

    if (options?.persistClaim) {
      options.persistClaim(normalized);
    } else {
      markRedeemCodeClaimed(normalized);
    }

    return {
      status: 'success',
      source: 'github',
      code: normalized,
      label: matchedEntry.label,
      reward: { hearts, clues, points },
    };
  }

  // 3. Backward-compatible fallback for legacy pre-hashed single-use tokens
  try {
    const usedLegacy = loadUsedTokenHashes();
    const legacyRes = await verifyRedeemToken(rawInput, usedLegacy);
    if (legacyRes.status === 'already_used') {
      return { status: 'already_claimed', source: 'legacy' };
    }
    if (legacyRes.status === 'success' && legacyRes.reward && legacyRes.hash) {
      markTokenHashUsed(legacyRes.hash);
      return {
        status: 'success',
        source: 'legacy',
        reward:
          legacyRes.reward.kind === 'hearts'
            ? { hearts: legacyRes.reward.amount }
            : legacyRes.reward.kind === 'clues'
            ? { clues: legacyRes.reward.amount }
            : { points: legacyRes.reward.amount },
      };
    }
  } catch {
    // Ignore Web Crypto errors cleanly
  }

  return { status: 'invalid' };
}
