import { execFileSync } from 'node:child_process';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clearRemoteRedeemCache,
  getMyDeviceCode,
  loadClaimedRedeemCodes,
  normalizeRedeemInput,
  redeemCode,
  RemoteRedeemPayload,
} from './redeemService';
import { sha256Hex } from '../utils/redeemCodes';
import { CREATOR_REDEEM_REWARD } from '../config/tokens';
import {
  decodeCrockford80Bit,
  deriveDeviceCode,
  encodeCrockford80Bit,
  extractNormalizedPln16,
  formatPlnToken,
  generatePlnToken,
  verifyPlnToken,
} from '../utils/plnToken';
import {
  buildProgressBackupPayload,
  restoreDeviceIdentityFromBackup,
} from './storageService';
import {
  applyRedeemBundleToProgress,
  createInitialProgress,
  validateProgressBackup,
} from '../utils/lessonEngine';
import { getOrCreatePlayerId } from './leagueService';

test('Creator Token matches via SHA-256 hash, never expires, and is reusable unlimited times', async () => {
  const secretForTest = 'AWAN_SECRET_TEST_TOKEN';
  const expectedHash = (await sha256Hex(normalizeRedeemInput(secretForTest))).toLowerCase();
  const claimed: string[] = [];

  const first = await redeemCode('  awan_secret_test_token  ', {
    creatorHashes: [expectedHash],
    remotePayload: { codes: [] },
    claimedCodes: claimed,
    persistClaim: (code) => claimed.push(code),
    nowMs: Date.parse('2099-01-01T00:00:00Z'),
  });

  assert.equal(first.status, 'success');
  assert.equal(first.source, 'creator');
  assert.equal(first.reward?.refillHeartsToMax, true);
  assert.equal(first.reward?.clues, CREATOR_REDEEM_REWARD.clues);
  assert.equal(claimed.length, 0);

  // Calling again must succeed identically (unlimited reuse)
  const second = await redeemCode(secretForTest, {
    creatorHashes: [expectedHash],
    remotePayload: { codes: [] },
    claimedCodes: claimed,
    persistClaim: (code) => claimed.push(code),
    nowMs: Date.parse('2099-12-31T23:59:59Z'),
  });

  assert.equal(second.status, 'success');
  assert.equal(second.source, 'creator');
  assert.equal(second.reward?.refillHeartsToMax, true);
  assert.equal(second.reward?.clues, CREATOR_REDEEM_REWARD.clues);
});

test('GitHub redeem.json player codes enforce single-use claim and expiresAt cleanly', async () => {
  const samplePayload: RemoteRedeemPayload = {
    codes: [
      {
        code: 'BITLOOP2026',
        hearts: 2,
        clues: 3,
        points: 50,
        expiresAt: '2026-12-31T23:59:59Z',
        label: 'Bonus Spesial',
      },
      {
        code: 'OLD_EVENT',
        hearts: 3,
        clues: 5,
        points: 0,
        expiresAt: '2025-01-01T00:00:00Z',
        label: 'Event Lama',
      },
    ],
  };

  const claimed: string[] = [];
  const nowMid2026 = Date.parse('2026-06-15T12:00:00Z');

  // 1. Valid active code succeeds and marks itself claimed
  const okRes = await redeemCode(' bitloop2026 ', {
    creatorHashes: [],
    remotePayload: samplePayload,
    claimedCodes: claimed,
    persistClaim: (code) => claimed.push(code),
    nowMs: nowMid2026,
  });
  assert.equal(okRes.status, 'success');
  assert.equal(okRes.source, 'github');
  assert.equal(okRes.label, 'Bonus Spesial');
  assert.deepEqual(okRes.reward, { hearts: 2, clues: 3, points: 50 });
  assert.deepEqual(claimed, ['BITLOOP2026']);

  // 2. Duplicate claim is rejected with already_claimed
  const dupRes = await redeemCode('BITLOOP2026', {
    creatorHashes: [],
    remotePayload: samplePayload,
    claimedCodes: claimed,
    persistClaim: (code) => claimed.push(code),
    nowMs: nowMid2026,
  });
  assert.equal(dupRes.status, 'already_claimed');
  assert.equal(dupRes.source, 'github');

  // 3. Expired code is rejected with expired
  const expRes = await redeemCode('OLD_EVENT', {
    creatorHashes: [],
    remotePayload: samplePayload,
    claimedCodes: claimed,
    persistClaim: (code) => claimed.push(code),
    nowMs: nowMid2026,
  });
  assert.equal(expRes.status, 'expired');
  assert.equal(expRes.source, 'github');

  // 4. Unknown / invalid code returns invalid cleanly
  const badRes = await redeemCode('NOT_A_VALID_CODE', {
    creatorHashes: [],
    remotePayload: samplePayload,
    claimedCodes: claimed,
    persistClaim: (code) => claimed.push(code),
    nowMs: nowMid2026,
  });
  assert.equal(badRes.status, 'invalid');
});

test('Unreachable remote redeem.json fails silently to invalid without throwing', async () => {
  clearRemoteRedeemCache();
  const failingFetch = (async () => {
    throw new Error('Network unreachable');
  }) as unknown as typeof fetch;

  const res = await redeemCode('RANDOM_CODE_999', {
    creatorHashes: [],
    claimedCodes: [],
    fetchImpl: failingFetch,
  });
  assert.equal(res.status, 'invalid');
});

function createMemoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.has(key) ? map.get(key)! : null;
    },
    key(index: number) {
      return Array.from(map.keys())[index] ?? null;
    },
    removeItem(key: string) {
      map.delete(key);
    },
    setItem(key: string, value: string) {
      map.set(key, String(value));
    },
  };
}

test('Offline PLN tokens: universal & device-locked, CLI parity, tier isolation, tamper & wrong-device rejection, replay protection', async () => {
  const deviceA = deriveDeviceCode('device-alpha-uuid-1234');
  const deviceB = deriveDeviceCode('device-beta-uuid-5678');
  assert.equal(deviceA.length, 6);
  assert.equal(deviceB.length, 6);
  assert.notEqual(deviceA, deviceB);

  // 1. Universal Player XP token works on any device & accepts Crockford normalization (lowercase, O->0, I/L->1)
  const univ = generatePlnToken({
    tier: 'player',
    rewardType: 'xp',
    rewardValue: 500,
    nonce: 1234,
  });
  assert.match(univ.token, /^BLP-[0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4}$/);

  const claimed: string[] = [];
  const fuzzyInput = univ.token
    .toLowerCase()
    .replace(/0/g, 'o')
    .replace(/1/g, 'l')
    .replace(/-/g, ' ');
  const okUniv = await redeemCode(fuzzyInput, {
    deviceCode: deviceA,
    claimedCodes: claimed,
    persistClaim: (c) => claimed.push(c),
  });
  assert.equal(okUniv.status, 'success');
  assert.equal(okUniv.source, 'offline_pln');
  assert.equal(okUniv.tier, 'player');
  assert.deepEqual(okUniv.reward, { xp: 500 });
  assert.deepEqual(claimed, [univ.canonical]);

  // Applying XP reward increments both total XP and weekly League XP
  const prog = applyRedeemBundleToProgress(createInitialProgress(), okUniv.reward!);
  assert.equal(prog.xp, 500);
  assert.equal(prog.league.weeklyXp, 500);

  // 2. Replay protection blocks double-claims
  const dup = await redeemCode(univ.token, {
    deviceCode: deviceA,
    claimedCodes: claimed,
    persistClaim: (c) => claimed.push(c),
  });
  assert.equal(dup.status, 'already_claimed');

  // 3. Device-locked token succeeds on matching device and rejects wrong device cleanly
  const locked = generatePlnToken({
    tier: 'player',
    rewardType: 'points',
    rewardValue: 250,
    deviceCode: deviceA,
    nonce: 4321,
  });
  const wrongDev = await redeemCode(locked.token, {
    deviceCode: deviceB,
    claimedCodes: [],
  });
  assert.equal(wrongDev.status, 'wrong_device');

  const rightDev = await redeemCode(locked.token, {
    deviceCode: deviceA,
    claimedCodes: [],
    persistClaim: () => {},
  });
  assert.equal(rightDev.status, 'success');
  assert.deepEqual(rightDev.reward, { points: 250 });

  // 4. Creator-tier token works for Creator-only rewards, while Player-tier MUST reject Creator-only rewards
  assert.throws(() =>
    generatePlnToken({
      tier: 'player',
      rewardType: 'creator_refill',
      rewardValue: 10,
    })
  );
  const creatorTok = generatePlnToken({
    tier: 'creator',
    rewardType: 'creator_refill',
    rewardValue: 12,
    nonce: 777,
  });
  const okCreator = await redeemCode(creatorTok.token, {
    deviceCode: deviceB,
    claimedCodes: [],
    persistClaim: () => {},
  });
  assert.equal(okCreator.status, 'success');
  assert.equal(okCreator.tier, 'creator');
  assert.deepEqual(okCreator.reward, { refillHeartsToMax: true, hearts: 5, clues: 12 });

  // Manually craft a tampered token flipping Creator tier flag off on a Creator-only reward
  const raw16 = extractNormalizedPln16(creatorTok.token)!;
  const tamperedBytes = decodeCrockford80Bit(raw16)!;
  tamperedBytes[0] = tamperedBytes[0] & ~0x02; // strip creator flag
  const forgedPlayerCreator = formatPlnToken(encodeCrockford80Bit(tamperedBytes));
  assert.equal(verifyPlnToken(forgedPlayerCreator, deviceB).status, 'unauthorized_tier');

  // 5. Tampered payload / signature rejection
  const sigTampered = decodeCrockford80Bit(extractNormalizedPln16(univ.token)!)!;
  sigTampered[2] ^= 0x01; // alter rewardValue by 1 bit
  const badSigToken = formatPlnToken(encodeCrockford80Bit(sigTampered));
  assert.equal(verifyPlnToken(badSigToken, deviceA).status, 'invalid');

  // 6. CLI generator script parity with pure-JS plnToken.ts verifier (explicit test env secret)
  const testCliSecret = 'bitloop-unit-test-cli-secret-parity-01';
  const cliOut = execFileSync(
    process.execPath,
    [
      path.join(process.cwd(), 'scripts/generate-token.mjs'),
      '--tier',
      'player',
      '--type',
      'xp',
      '--value',
      '500',
      '--device',
      deviceA,
      '--nonce',
      '999',
    ],
    {
      encoding: 'utf8',
      env: { ...process.env, VITE_PLN_TOKEN_SECRET: testCliSecret },
    }
  );
  const cliTokenMatch = cliOut.match(/BLP-[0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4}/);
  assert.ok(cliTokenMatch, `CLI output missing token: ${cliOut}`);
  const cliVerified = verifyPlnToken(cliTokenMatch![0], deviceA, testCliSecret);
  assert.equal(cliVerified.status, 'valid');
  assert.equal(cliVerified.rewardType, 'xp');
  assert.equal(cliVerified.rewardValue, 500);
  assert.equal(cliVerified.deviceLocked, true);
  // Verifying with wrong/fallback secret must fail cleanly
  assert.equal(verifyPlnToken(cliTokenMatch![0], deviceA, 'wrong-secret').status, 'wrong_device');
});

test('Progress backup export & import preserves stable playerId, 6-char Device Code, and claimed tokens across phones', () => {
  const phone1Storage = createMemoryStorage();
  const phone2Storage = createMemoryStorage();

  const origPlayerId = getOrCreatePlayerId(phone1Storage);
  const origDeviceCode = getMyDeviceCode(phone1Storage);
  const token = generatePlnToken({ tier: 'player', rewardType: 'points', rewardValue: 50, nonce: 11 });

  phone1Storage.setItem('claimedRedeemCodes', JSON.stringify([token.canonical]));
  const backupJson = JSON.stringify(buildProgressBackupPayload(createInitialProgress(), phone1Storage));

  const validated = validateProgressBackup(JSON.parse(backupJson));
  assert.equal(validated.valid, true);
  assert.equal(validated.progress?.devicePlayerId, origPlayerId);
  assert.deepEqual(validated.progress?.claimedRedeemCodes, [token.canonical]);

  const restored = restoreDeviceIdentityFromBackup(validated.progress!, phone2Storage);
  assert.equal(restored.playerId, origPlayerId);
  assert.equal(getMyDeviceCode(phone2Storage), origDeviceCode);
  assert.deepEqual(loadClaimedRedeemCodes(phone2Storage), [token.canonical]);
});
