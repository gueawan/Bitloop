import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getTotalPrehashedCodeCount,
  normalizeRedeemCodeInput,
  sha256Hex,
  verifyRedeemToken,
} from './redeemCodes';

const HEART_CODES = [
  'AWAN-HRT-7K9M2',
  'AWAN-HRT-4P8X6',
  'AWAN-HRT-9V3Q5',
  'AWAN-HRT-2N6W8',
  'AWAN-HRT-5R4J7',
];

const CLUE_CODES = [
  'AWAN-CLU-8T2F9',
  'AWAN-CLU-3M7L4',
  'AWAN-CLU-6D9K2',
  'AWAN-CLU-9H5P3',
  'AWAN-CLU-4B8Y6',
];

const POINT_CODES = [
  'AWAN-PTS-5C9Z3',
  'AWAN-PTS-8G4N7',
  'AWAN-PTS-2W6Q9',
  'AWAN-PTS-7X3M5',
  'AWAN-PTS-6K8V4',
];

test('ships exactly 15 pre-hashed offline redeem codes and validates all 15 via SHA-256', async () => {
  assert.equal(getTotalPrehashedCodeCount(), 15);

  for (const code of HEART_CODES) {
    const res = await verifyRedeemToken(code, []);
    assert.equal(res.status, 'success', `Expected ${code} to succeed`);
    assert.deepEqual(res.reward, { kind: 'hearts', amount: 5 });
    assert.ok(res.hash && res.hash.length === 64);
  }

  for (const code of CLUE_CODES) {
    const res = await verifyRedeemToken(code, []);
    assert.equal(res.status, 'success', `Expected ${code} to succeed`);
    assert.deepEqual(res.reward, { kind: 'clues', amount: 5 });
  }

  for (const code of POINT_CODES) {
    const res = await verifyRedeemToken(code, []);
    assert.equal(res.status, 'success', `Expected ${code} to succeed`);
    assert.deepEqual(res.reward, { kind: 'points', amount: 150 });
  }
});

test('normalizes whitespace/casing, rejects invalid codes, and enforces strict single-use', async () => {
  assert.equal(normalizeRedeemCodeInput('  awan-pts-5c9z3  '), 'AWAN-PTS-5C9Z3');

  const first = await verifyRedeemToken('  awan-pts-5c9z3 ', []);
  assert.equal(first.status, 'success');
  assert.ok(first.hash);

  const hash = await sha256Hex('AWAN-PTS-5C9Z3');
  assert.equal(first.hash, hash);

  const second = await verifyRedeemToken('AWAN-PTS-5C9Z3', [hash]);
  assert.equal(second.status, 'already_used');
  assert.equal(second.reward, undefined);

  const invalid = await verifyRedeemToken('AWAN-FAKE-00000', []);
  assert.equal(invalid.status, 'invalid');

  const tooShort = await verifyRedeemToken('ABC', []);
  assert.equal(tooShort.status, 'invalid');
});
