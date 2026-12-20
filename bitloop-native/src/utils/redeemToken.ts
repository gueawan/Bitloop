/**
 * Offline 2-tier cryptographic redeem token engine (`BLP-XXXX-XXXX-XXXX-XXXX`).
 *
 * Binary layout (80 bits = 10 bytes = 16 Crockford Base32 chars):
 * - Byte 0: version (upper 4 bits: 0x10 = v1) | flags (lower 4 bits: bit0 = Device-Locked, bit1 = Creator tier)
 * - Byte 1: rewardType (0x01..0x7F = Player tier rewards; 0x80..0xFF = Creator-only rewards)
 * - Bytes 2..3: rewardValue (uint16 big-endian, 0..65535)
 * - Bytes 4..5: nonce (uint16 big-endian unique token ID)
 * - Bytes 6..9: 32-bit truncated HMAC-SHA256 signature computed over bytes[0..5]
 *               (+ ASCII 6-char Device Code when Device-Locked)
 *
 * Pure TypeScript FIPS 180-4 SHA-256 + RFC 2104 HMAC-SHA256 so verification runs
 * identically and synchronously across Hermes (Android/iOS) and Node.js unit tests.
 */

export const CROCKFORD_ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
export const CRYPTO_TOKEN_VERSION = 1;
export const CRYPTO_FLAG_DEVICE_LOCKED = 0x01;
export const CRYPTO_FLAG_CREATOR_TIER = 0x02;

// Harmless dev/test-only fallback used solely when EXPO_PUBLIC_REDEEM_TOKEN_SECRET is unset in unit tests.
// Production Android APK builds inject EXPO_PUBLIC_REDEEM_TOKEN_SECRET via GitHub Actions Secrets.
export const REDEEM_DEV_TEST_FALLBACK_SECRET = 'bitloop-dev-test-secret-not-for-prod';

export function getRedeemTokenSecret(): string {
  try {
    const envSecret =
      typeof process !== 'undefined'
        ? process.env?.EXPO_PUBLIC_REDEEM_TOKEN_SECRET?.trim()
        : undefined;
    if (envSecret) return envSecret;
  } catch {
    // Ignore env lookup errors
  }
  return REDEEM_DEV_TEST_FALLBACK_SECRET;
}

export type RedeemTokenTier = 'player' | 'creator';

export type RedeemRewardTypeName =
  | 'points'
  | 'clues'
  | 'hearts'
  | 'xp'
  | 'hearts_full'
  | 'creator_refill'
  | 'creator_bundle'
  | 'creator_unlock_all';

export interface RedeemRewardTypeMeta {
  code: number;
  name: RedeemRewardTypeName;
  creatorOnly: boolean;
  labelId: string;
  labelEn: string;
}

export const REDEEM_REWARD_TYPES: readonly RedeemRewardTypeMeta[] = [
  { code: 0x01, name: 'points', creatorOnly: false, labelId: 'Bonus Poin', labelEn: 'Points Bonus' },
  { code: 0x02, name: 'clues', creatorOnly: false, labelId: 'Bonus Clue', labelEn: 'Clues Bonus' },
  { code: 0x03, name: 'hearts', creatorOnly: false, labelId: 'Bonus Hati', labelEn: 'Hearts Bonus' },
  { code: 0x04, name: 'xp', creatorOnly: false, labelId: 'Bonus XP', labelEn: 'XP Bonus' },
  {
    code: 0x05,
    name: 'hearts_full',
    creatorOnly: false,
    labelId: 'Isi Penuh Hati',
    labelEn: 'Full Hearts Refill',
  },
  {
    code: 0x81,
    name: 'creator_refill',
    creatorOnly: true,
    labelId: 'Token Creator (Hati & Clue)',
    labelEn: 'Creator Token (Hearts & Clues)',
  },
  {
    code: 0x82,
    name: 'creator_bundle',
    creatorOnly: true,
    labelId: 'Paket Creator',
    labelEn: 'Creator Bundle',
  },
  {
    code: 0x83,
    name: 'creator_unlock_all',
    creatorOnly: true,
    labelId: 'Paket Studio Owner',
    labelEn: 'Owner Studio Pack',
  },
] as const;

const REWARD_BY_CODE = new Map<number, RedeemRewardTypeMeta>(
  REDEEM_REWARD_TYPES.map((entry) => [entry.code, entry])
);
const REWARD_BY_NAME = new Map<RedeemRewardTypeName, RedeemRewardTypeMeta>(
  REDEEM_REWARD_TYPES.map((entry) => [entry.name, entry])
);

const CROCKFORD_DECODE_MAP: Record<string, number> = (() => {
  const map: Record<string, number> = {};
  for (let i = 0; i < CROCKFORD_ALPHABET.length; i += 1) {
    map[CROCKFORD_ALPHABET[i]] = i;
  }
  map['O'] = 0;
  map['I'] = 1;
  map['L'] = 1;
  return map;
})();

const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

export function utf8ToBytes(str: string): Uint8Array {
  if (typeof TextEncoder !== 'undefined') {
    return new TextEncoder().encode(str);
  }
  const out: number[] = [];
  for (let i = 0; i < str.length; i += 1) {
    const cp = str.charCodeAt(i);
    if (cp < 0x80) {
      out.push(cp);
    } else if (cp < 0x800) {
      out.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    } else {
      out.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    }
  }
  return new Uint8Array(out);
}

export function sha256Bytes(message: Uint8Array): Uint8Array {
  const bitLen = message.length * 8;
  const paddedLen = Math.ceil((message.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(message);
  padded[message.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;

  const w = new Uint32Array(64);
  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i += 1) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i += 1) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;

    for (let i = 0; i < 64; i += 1) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  const out = new Uint8Array(32);
  const outView = new DataView(out.buffer);
  outView.setUint32(0, h0, false);
  outView.setUint32(4, h1, false);
  outView.setUint32(8, h2, false);
  outView.setUint32(12, h3, false);
  outView.setUint32(16, h4, false);
  outView.setUint32(20, h5, false);
  outView.setUint32(24, h6, false);
  outView.setUint32(28, h7, false);
  return out;
}

export function sha256HexSync(input: string): string {
  const bytes = sha256Bytes(utf8ToBytes(input));
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function hmacSha256Bytes(key: Uint8Array, message: Uint8Array): Uint8Array {
  const blockSize = 64;
  let k = key;
  if (k.length > blockSize) {
    k = sha256Bytes(k);
  }
  const keyBlock = new Uint8Array(blockSize);
  keyBlock.set(k);

  const oPad = new Uint8Array(blockSize + 32);
  const iPad = new Uint8Array(blockSize + message.length);
  for (let i = 0; i < blockSize; i += 1) {
    oPad[i] = keyBlock[i] ^ 0x5c;
    iPad[i] = keyBlock[i] ^ 0x36;
  }
  iPad.set(message, blockSize);
  const innerHash = sha256Bytes(iPad);
  oPad.set(innerHash, blockSize);
  return sha256Bytes(oPad);
}

export function normalizeDeviceCode(raw: string): string {
  return raw
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, '')
    .replace(/O/g, '0')
    .replace(/[IL]/g, '1');
}

export function deriveDeviceCode(playerId: string): string {
  const digest = sha256Bytes(utf8ToBytes(`bitloop-device-v1:${playerId.trim()}`));
  let out = '';
  let bitBuffer = 0;
  let bitsInBuffer = 0;
  for (let i = 0; i < 4; i += 1) {
    bitBuffer = (bitBuffer << 8) | digest[i];
    bitsInBuffer += 8;
    while (bitsInBuffer >= 5 && out.length < 6) {
      bitsInBuffer -= 5;
      out += CROCKFORD_ALPHABET[(bitBuffer >>> bitsInBuffer) & 0x1f];
    }
  }
  return out;
}

export function encodeCrockford80Bit(bytes: Uint8Array): string {
  if (bytes.length !== 10) {
    throw new Error(`Expected exactly 10 bytes, got ${bytes.length}`);
  }
  let out = '';
  let bitBuffer = 0;
  let bitsInBuffer = 0;
  for (let i = 0; i < 10; i += 1) {
    bitBuffer = (bitBuffer << 8) | bytes[i];
    bitsInBuffer += 8;
    while (bitsInBuffer >= 5) {
      bitsInBuffer -= 5;
      out += CROCKFORD_ALPHABET[(bitBuffer >>> bitsInBuffer) & 0x1f];
    }
  }
  return out;
}

export function decodeCrockford80Bit(raw16: string): Uint8Array | null {
  if (raw16.length !== 16) return null;
  const out = new Uint8Array(10);
  let bitBuffer = 0;
  let bitsInBuffer = 0;
  let outIdx = 0;

  for (let i = 0; i < 16; i += 1) {
    const val = CROCKFORD_DECODE_MAP[raw16[i]];
    if (val === undefined) return null;
    bitBuffer = (bitBuffer << 5) | val;
    bitsInBuffer += 5;
    if (bitsInBuffer >= 8) {
      bitsInBuffer -= 8;
      out[outIdx] = (bitBuffer >>> bitsInBuffer) & 0xff;
      outIdx += 1;
    }
  }
  return outIdx === 10 ? out : null;
}

export function formatCryptoToken(raw16: string): string {
  return `BLP-${raw16.slice(0, 4)}-${raw16.slice(4, 8)}-${raw16.slice(8, 12)}-${raw16.slice(12, 16)}`;
}

export function extractNormalizedCrypto16(rawInput: string): string | null {
  const cleaned = rawInput
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, '');
  const stripped = cleaned.startsWith('BLP') && cleaned.length === 19 ? cleaned.slice(3) : cleaned;
  if (stripped.length !== 16) return null;
  const normalized = stripped.replace(/O/g, '0').replace(/[IL]/g, '1');
  for (let i = 0; i < 16; i += 1) {
    if (CROCKFORD_DECODE_MAP[normalized[i]] === undefined) return null;
  }
  return normalized;
}

export function isCryptoTokenInput(rawInput: string): boolean {
  const trimmed = rawInput.trim().toUpperCase();
  if (trimmed.startsWith('BLP-')) return true;
  return extractNormalizedCrypto16(trimmed) !== null;
}

function computeTruncatedSig4(
  payload6: Uint8Array,
  deviceCode: string | null,
  secret: string
): Uint8Array {
  let msg = payload6;
  if (deviceCode) {
    const devBytes = utf8ToBytes(normalizeDeviceCode(deviceCode));
    const combined = new Uint8Array(6 + devBytes.length);
    combined.set(payload6, 0);
    combined.set(devBytes, 6);
    msg = combined;
  }
  const mac = hmacSha256Bytes(utf8ToBytes(secret), msg);
  return mac.slice(0, 4);
}

function constantTimeEqual4(a: Uint8Array, b: Uint8Array): boolean {
  let diff = 0;
  for (let i = 0; i < 4; i += 1) {
    diff |= (a[i] ?? 0) ^ (b[i] ?? 0);
  }
  return diff === 0;
}

export interface GenerateCryptoTokenOptions {
  tier: RedeemTokenTier;
  rewardType: RedeemRewardTypeName;
  rewardValue: number;
  deviceCode?: string;
  nonce?: number;
  secret?: string;
}

export function generateCryptoToken(options: GenerateCryptoTokenOptions): {
  token: string;
  canonical: string;
  tier: RedeemTokenTier;
  deviceLocked: boolean;
  rewardType: RedeemRewardTypeName;
  rewardValue: number;
  nonce: number;
} {
  const meta = REWARD_BY_NAME.get(options.rewardType);
  if (!meta) {
    throw new Error(`Unknown reward type: ${options.rewardType}`);
  }
  if (meta.creatorOnly && options.tier !== 'creator') {
    throw new Error(`Reward type "${options.rewardType}" requires Creator tier.`);
  }

  const normalizedDevice = options.deviceCode ? normalizeDeviceCode(options.deviceCode) : null;
  if (normalizedDevice && normalizedDevice.length !== 6) {
    throw new Error(`Device code must be 6 Crockford Base32 characters (got "${options.deviceCode}").`);
  }

  const deviceLocked = Boolean(normalizedDevice);
  const flags =
    (deviceLocked ? CRYPTO_FLAG_DEVICE_LOCKED : 0) |
    (options.tier === 'creator' ? CRYPTO_FLAG_CREATOR_TIER : 0);

  const rewardValue = Math.max(0, Math.min(65535, Math.floor(options.rewardValue)));
  const nonce =
    typeof options.nonce === 'number' && Number.isFinite(options.nonce)
      ? Math.max(0, Math.min(65535, Math.floor(options.nonce)))
      : Math.floor(Math.random() * 65536);

  const bytes = new Uint8Array(10);
  bytes[0] = ((CRYPTO_TOKEN_VERSION & 0x0f) << 4) | (flags & 0x0f);
  bytes[1] = meta.code & 0xff;
  bytes[2] = (rewardValue >>> 8) & 0xff;
  bytes[3] = rewardValue & 0xff;
  bytes[4] = (nonce >>> 8) & 0xff;
  bytes[5] = nonce & 0xff;

  const sig4 = computeTruncatedSig4(
    bytes.slice(0, 6),
    normalizedDevice,
    options.secret ?? getRedeemTokenSecret()
  );
  bytes.set(sig4, 6);

  const raw16 = encodeCrockford80Bit(bytes);
  const formatted = formatCryptoToken(raw16);

  return {
    token: formatted,
    canonical: formatted,
    tier: options.tier,
    deviceLocked,
    rewardType: options.rewardType,
    rewardValue,
    nonce,
  };
}

export type CryptoTokenVerifyStatus = 'valid' | 'wrong_device' | 'unauthorized_tier' | 'invalid';

export interface CryptoTokenVerifyResult {
  status: CryptoTokenVerifyStatus;
  canonical?: string;
  tier?: RedeemTokenTier;
  deviceLocked?: boolean;
  rewardType?: RedeemRewardTypeName;
  rewardValue?: number;
  nonce?: number;
  meta?: RedeemRewardTypeMeta;
}

export function verifyCryptoToken(
  rawInput: string,
  currentDeviceCode: string,
  secret: string = getRedeemTokenSecret()
): CryptoTokenVerifyResult {
  const raw16 = extractNormalizedCrypto16(rawInput);
  if (!raw16) {
    return { status: 'invalid' };
  }

  const bytes = decodeCrockford80Bit(raw16);
  if (!bytes) {
    return { status: 'invalid' };
  }

  const version = (bytes[0] >>> 4) & 0x0f;
  const flags = bytes[0] & 0x0f;
  if (version !== CRYPTO_TOKEN_VERSION) {
    return { status: 'invalid' };
  }
  if ((flags & ~0x03) !== 0) {
    return { status: 'invalid' };
  }

  const deviceLocked = (flags & CRYPTO_FLAG_DEVICE_LOCKED) !== 0;
  const tier: RedeemTokenTier = (flags & CRYPTO_FLAG_CREATOR_TIER) !== 0 ? 'creator' : 'player';

  const rewardCode = bytes[1];
  const meta = REWARD_BY_CODE.get(rewardCode);
  if (!meta) {
    return { status: 'invalid' };
  }

  if (meta.creatorOnly && tier !== 'creator') {
    return { status: 'unauthorized_tier' };
  }

  const rewardValue = ((bytes[2] << 8) | bytes[3]) >>> 0;
  const nonce = ((bytes[4] << 8) | bytes[5]) >>> 0;

  const payload6 = bytes.slice(0, 6);
  const providedSig4 = bytes.slice(6, 10);

  const normalizedDevice = normalizeDeviceCode(currentDeviceCode);
  if (deviceLocked && normalizedDevice.length !== 6) {
    return { status: 'wrong_device' };
  }

  const expectedSig4 = computeTruncatedSig4(
    payload6,
    deviceLocked ? normalizedDevice : null,
    secret
  );

  if (!constantTimeEqual4(providedSig4, expectedSig4)) {
    return { status: deviceLocked ? 'wrong_device' : 'invalid' };
  }

  return {
    status: 'valid',
    canonical: formatCryptoToken(raw16),
    tier,
    deviceLocked,
    rewardType: meta.name,
    rewardValue,
    nonce,
    meta,
  };
}
