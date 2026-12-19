import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clearRemoteRedeemCache,
  normalizeRedeemInput,
  redeemCode,
  RemoteRedeemPayload,
} from './redeemService';
import { sha256Hex } from '../utils/redeemCodes';
import { CREATOR_REDEEM_REWARD } from '../config/tokens';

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
