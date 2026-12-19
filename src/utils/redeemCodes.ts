/**
 * Offline single-use redeem code verification engine.
 *
 * Security design:
 * - Zero plaintext codes are shipped in the client bundle.
 * - Only pre-computed SHA-256 hex digests are stored below.
 * - Validation uses browser-native Web Crypto API (crypto.subtle.digest).
 * - Redeemed code hashes are persisted in localStorage under `bitloop_used_tokens`
 *   so each code can only be claimed once per device.
 */

export const USED_TOKENS_STORAGE_KEY = 'bitloop_used_tokens';

export type RedeemRewardKind = 'hearts' | 'clues' | 'points';

export interface RedeemReward {
  kind: RedeemRewardKind;
  amount: number;
}

export interface RedeemOutcome {
  status: 'success' | 'invalid' | 'already_used';
  hash?: string;
  reward?: RedeemReward;
}

const PREHASHED_REDEEM_CODES: Readonly<Record<string, RedeemReward>> = Object.freeze({
  // 5 single-use codes: +5 Hearts
  '117191db0eb1d7abb9d153c90e044f456c597f8bdd196f22fa39191f4e52521d': { kind: 'hearts', amount: 5 },
  '752d1efc4738f79c4c09d6ffc498c27ea9db77427805d6d23f10cf89f9959156': { kind: 'hearts', amount: 5 },
  '7a6deb9d0aa73a803abff7c18ed3fac7813284ec31423cee52ea094b339d081b': { kind: 'hearts', amount: 5 },
  'aa35e34cf0a6a960dcd1f3732f909d2b6c0636bcf46b661ba086ef8794bbc6f3': { kind: 'hearts', amount: 5 },
  'fcae83b175a94b1a335ca3b9ed45ea68a6002b79192019eb1890c0347a4c1af8': { kind: 'hearts', amount: 5 },

  // 5 single-use codes: +5 Clues
  '7e08921e095ea9579f6013b6458d2c2c4a1c4073f46d84e6ac520c78460b9c51': { kind: 'clues', amount: 5 },
  '5a6889c21e91d1de7137f6380ddd4ab196147fb9cea44e06271bed70de870e76': { kind: 'clues', amount: 5 },
  'f159a65fe3c5cbf08e6b6cd1fc2d1375b0870fb154b60b586015bfc37942532f': { kind: 'clues', amount: 5 },
  'f8aa95f32c7d54383c97d90feb16e9178cf0ed69b1e8158b2d31424bfc9ae9e6': { kind: 'clues', amount: 5 },
  'c0826d7c43111cc1c86c884d598f044d0eb62310f2c8bdbd1be3bf019500b8c8': { kind: 'clues', amount: 5 },

  // 5 single-use codes: +150 Points
  '3133611a707d09393e2d254bc7c83ec95c1462644a73d3b9f80d968c9e05657d': { kind: 'points', amount: 150 },
  '5408ca79c081770e0cffc8de79c14875c52f8081979490f23e28913a2804d3dc': { kind: 'points', amount: 150 },
  'fc4aa5ec50394ca53d4884c51d07d278afa7dd7ca381c5bc25a392b03afc38af': { kind: 'points', amount: 150 },
  '764d3e2bf126bacbc7b14ad5cc9cf1d7e79402215e254a3a7ab7e2a1506cf76e': { kind: 'points', amount: 150 },
  '251bf944c494e8211b888a80d00cfbecd627376b88d975df0eea6aad217fe6d5': { kind: 'points', amount: 150 },
});

export function normalizeRedeemCodeInput(rawCode: string): string {
  return rawCode.trim().toUpperCase().replace(/\s+/g, '');
}

export async function sha256Hex(text: string): Promise<string> {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) {
    throw new Error('Web Crypto API is unavailable in this environment.');
  }
  const encoded = new TextEncoder().encode(text);
  const digestBuffer = await subtle.digest('SHA-256', encoded);
  const bytes = new Uint8Array(digestBuffer);
  let hex = '';
  for (let i = 0; i < bytes.length; i += 1) {
    hex += bytes[i].toString(16).padStart(2, '0');
  }
  return hex;
}

export function loadUsedTokenHashes(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(USED_TOKENS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === 'string');
  } catch {
    return [];
  }
}

export function markTokenHashUsed(hash: string): string[] {
  const existing = loadUsedTokenHashes();
  if (existing.includes(hash)) return existing;
  const next = [...existing, hash];
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(USED_TOKENS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }
  return next;
}

/**
 * Pure async validation helper (testable in Node & browser).
 */
export async function verifyRedeemToken(
  rawInput: string,
  usedHashes: readonly string[]
): Promise<RedeemOutcome> {
  const normalized = normalizeRedeemCodeInput(rawInput);
  if (normalized.length < 6) {
    return { status: 'invalid' };
  }

  const hash = await sha256Hex(normalized);
  const reward = PREHASHED_REDEEM_CODES[hash];
  if (!reward) {
    return { status: 'invalid' };
  }

  if (usedHashes.includes(hash)) {
    return { status: 'already_used', hash };
  }

  return {
    status: 'success',
    hash,
    reward,
  };
}

/**
 * Browser helper that validates and atomically marks the token hash as used in localStorage.
 */
export async function redeemOfflineToken(rawInput: string): Promise<RedeemOutcome> {
  const used = loadUsedTokenHashes();
  const result = await verifyRedeemToken(rawInput, used);
  if (result.status === 'success' && result.hash) {
    markTokenHashUsed(result.hash);
  }
  return result;
}

export function getTotalPrehashedCodeCount(): number {
  return Object.keys(PREHASHED_REDEEM_CODES).length;
}
