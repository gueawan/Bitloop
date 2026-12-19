#!/usr/bin/env node
/**
 * Bitloop Offline PLN-Style 2-Tier Token Generator (zero external dependencies).
 *
 * Usage (CLI flags):
 *   npm run gen-token -- --tier player --type xp --value 500
 *   npm run gen-token -- --tier player --type points --value 250 --device A7K9M2
 *   npm run gen-token -- --tier creator --type creator_refill --value 10
 *   npm run gen-token -- --tier creator --type creator_bundle --value 20 --device A7K9M2
 *
 * Usage (Interactive prompt):
 *   npm run gen-token
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const CROCKFORD_ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const PLN_TOKEN_VERSION = 1;
const PLN_FLAG_DEVICE_LOCKED = 0x01;
const PLN_FLAG_CREATOR_TIER = 0x02;
const DEV_TEST_FALLBACK_SECRET = 'bitloop-dev-test-secret-not-for-prod';

function loadEnvLocalSecret() {
  const candidates = [
    path.resolve(process.cwd(), '.env.local'),
    path.resolve(process.cwd(), '.env'),
  ];
  for (const filePath of candidates) {
    if (!fs.existsSync(filePath)) continue;
    const raw = fs.readFileSync(filePath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const match = /^VITE_PLN_TOKEN_SECRET\s*=\s*(.+)$/.exec(trimmed);
      if (match) {
        let val = match[1].trim();
        if (
          (val.startsWith('"') && val.endsWith('"')) ||
          (val.startsWith("'") && val.endsWith("'"))
        ) {
          val = val.slice(1, -1).trim();
        }
        if (val) return val;
      }
    }
  }
  return '';
}

function resolveSigningSecret() {
  const fromEnv = process.env.VITE_PLN_TOKEN_SECRET?.trim();
  if (fromEnv) return { secret: fromEnv, source: 'env' };
  const fromFile = loadEnvLocalSecret();
  if (fromFile) return { secret: fromFile, source: '.env.local' };
  return { secret: DEV_TEST_FALLBACK_SECRET, source: 'dev-fallback' };
}

const RESOLVED_SECRET = resolveSigningSecret();
if (RESOLVED_SECRET.source === 'dev-fallback') {
  console.error(
    '[WARN] VITE_PLN_TOKEN_SECRET not found in env or .env.local; using dev-only test fallback.'
  );
}
const PLN_SIGNING_SECRET = RESOLVED_SECRET.secret;

const REWARD_TYPES = {
  points: { code: 0x01, creatorOnly: false, defaultValue: 100 },
  clues: { code: 0x02, creatorOnly: false, defaultValue: 5 },
  hearts: { code: 0x03, creatorOnly: false, defaultValue: 3 },
  xp: { code: 0x04, creatorOnly: false, defaultValue: 250 },
  hearts_full: { code: 0x05, creatorOnly: false, defaultValue: 5 },
  creator_refill: { code: 0x81, creatorOnly: true, defaultValue: 10 },
  creator_bundle: { code: 0x82, creatorOnly: true, defaultValue: 15 },
  creator_unlock_all: { code: 0x83, creatorOnly: true, defaultValue: 500 },
};

function normalizeDeviceCode(raw) {
  return String(raw || '')
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, '')
    .replace(/O/g, '0')
    .replace(/[IL]/g, '1');
}

function encodeCrockford80Bit(bytes) {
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

function formatPlnToken(raw16) {
  return `BLP-${raw16.slice(0, 4)}-${raw16.slice(4, 8)}-${raw16.slice(8, 12)}-${raw16.slice(12, 16)}`;
}

function mintToken({ tier, type, value, device, nonce }) {
  const meta = REWARD_TYPES[type];
  if (!meta) {
    throw new Error(
      `Unknown --type "${type}". Valid types: ${Object.keys(REWARD_TYPES).join(', ')}`
    );
  }
  if (tier !== 'player' && tier !== 'creator') {
    throw new Error(`Invalid --tier "${tier}". Must be "player" or "creator".`);
  }
  if (meta.creatorOnly && tier !== 'creator') {
    throw new Error(`Reward type "${type}" is Creator-only. Pass --tier creator.`);
  }

  const normalizedDevice = device ? normalizeDeviceCode(device) : null;
  if (normalizedDevice && !/^[0-9A-HJKMNP-TV-Z]{6}$/.test(normalizedDevice)) {
    throw new Error(
      `Invalid --device "${device}". Expected 6 Crockford Base32 chars (e.g. A7K9M2).`
    );
  }

  const numValue = Math.max(0, Math.min(65535, Math.floor(Number(value ?? meta.defaultValue))));
  if (!Number.isFinite(numValue)) {
    throw new Error(`Invalid --value "${value}". Must be an integer 0..65535.`);
  }

  const numNonce =
    nonce !== undefined && nonce !== ''
      ? Math.max(0, Math.min(65535, Math.floor(Number(nonce))))
      : crypto.randomInt(0, 65536);

  const flags =
    (normalizedDevice ? PLN_FLAG_DEVICE_LOCKED : 0) |
    (tier === 'creator' ? PLN_FLAG_CREATOR_TIER : 0);

  const bytes = Buffer.alloc(10);
  bytes[0] = ((PLN_TOKEN_VERSION & 0x0f) << 4) | (flags & 0x0f);
  bytes[1] = meta.code & 0xff;
  bytes[2] = (numValue >>> 8) & 0xff;
  bytes[3] = numValue & 0xff;
  bytes[4] = (numNonce >>> 8) & 0xff;
  bytes[5] = numNonce & 0xff;

  const payload = normalizedDevice
    ? Buffer.concat([bytes.subarray(0, 6), Buffer.from(normalizedDevice, 'utf8')])
    : bytes.subarray(0, 6);

  const mac = crypto.createHmac('sha256', PLN_SIGNING_SECRET).update(payload).digest();
  mac.copy(bytes, 6, 0, 4);

  return {
    token: formatPlnToken(encodeCrockford80Bit(bytes)),
    tier,
    type,
    value: numValue,
    device: normalizedDevice || 'UNIVERSAL',
    nonce: numNonce,
  };
}

function parseArgs(argv) {
  const parsed = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      parsed.help = true;
      continue;
    }
    if (arg.startsWith('--')) {
      const key = arg.slice(2);
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith('--')) {
        parsed[key] = next;
        i += 1;
      } else {
        parsed[key] = true;
      }
    }
  }
  return parsed;
}

function printHelp() {
  console.log(`
Bitloop Offline PLN Token Generator (BLP-XXXX-XXXX-XXXX-XXXX)

Flags:
  --tier   player | creator   (default: player)
  --type   Player:  points, clues, hearts, xp, hearts_full
           Creator: creator_refill, creator_bundle, creator_unlock_all (plus all player types)
  --value  Reward amount (0..65535)
  --device Optional 6-char Device ID (e.g. A7K9M2) to lock token to 1 device
  --nonce  Optional fixed uint16 nonce (default: random)
  --count  Number of unique tokens to generate (default: 1)

Examples:
  npm run gen-token -- --tier player --type xp --value 500
  npm run gen-token -- --tier player --type points --value 250 --device A7K9M2
  npm run gen-token -- --tier creator --type creator_refill --value 10
`);
}

async function runInteractive() {
  const rl = readline.createInterface({ input, output });
  try {
    console.log('\nBitloop Offline PLN Token Generator');
    console.log('-----------------------------------');
    const tierAns = (await rl.question('Tier [player / creator] (default: player): ')).trim().toLowerCase();
    const tier = tierAns === 'creator' ? 'creator' : 'player';

    const allowedTypes = Object.entries(REWARD_TYPES)
      .filter(([, meta]) => tier === 'creator' || !meta.creatorOnly)
      .map(([name]) => name);
    console.log(`Allowed types: ${allowedTypes.join(', ')}`);
    const typeAns = (
      await rl.question(`Reward type (default: ${tier === 'creator' ? 'creator_refill' : 'points'}): `)
    )
      .trim()
      .toLowerCase();
    const type = typeAns || (tier === 'creator' ? 'creator_refill' : 'points');

    const defaultVal = REWARD_TYPES[type]?.defaultValue ?? 100;
    const valueAns = (await rl.question(`Reward value (default: ${defaultVal}): `)).trim();
    const value = valueAns ? Number(valueAns) : defaultVal;

    const deviceAns = (
      await rl.question('Device ID 6 chars (leave empty for Universal token): ')
    ).trim();

    const countAns = (await rl.question('How many tokens? (default: 1): ')).trim();
    const count = Math.max(1, Math.min(50, Math.floor(Number(countAns || 1))));

    console.log('');
    for (let i = 0; i < count; i += 1) {
      const res = mintToken({ tier, type, value, device: deviceAns || undefined });
      console.log(
        `${res.token}  | tier=${res.tier} type=${res.type} value=${res.value} scope=${res.device} nonce=${res.nonce}`
      );
    }
    console.log('');
  } finally {
    rl.close();
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
    return;
  }

  if (Object.keys(args).length === 0) {
    await runInteractive();
    return;
  }

  const tier = String(args.tier || 'player').toLowerCase();
  const type = String(args.type || (tier === 'creator' ? 'creator_refill' : 'points')).toLowerCase();
  const value = args.value !== undefined ? Number(args.value) : REWARD_TYPES[type]?.defaultValue;
  const device = typeof args.device === 'string' ? args.device : undefined;
  const nonce = args.nonce !== undefined ? Number(args.nonce) : undefined;
  const count = Math.max(1, Math.min(100, Math.floor(Number(args.count || 1))));

  for (let i = 0; i < count; i += 1) {
    const res = mintToken({
      tier,
      type,
      value,
      device,
      nonce: count === 1 ? nonce : undefined,
    });
    console.log(
      `${res.token}  | tier=${res.tier} type=${res.type} value=${res.value} scope=${res.device} nonce=${res.nonce}`
    );
  }
}

main().catch((err) => {
  console.error('Error:', err instanceof Error ? err.message : String(err));
  process.exit(1);
});
