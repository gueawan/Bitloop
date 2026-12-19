/**
 * Creator Token SHA-256 hashes (lowercase 64-char hex strings).
 *
 * Security rule: NEVER put plaintext secret codes here.
 * To add your own private Creator code (reusable unlimited times, never expires):
 *   1. Run: node scripts/hash-token.mjs "KODE_RAHASIA_KAMU"
 *   2. Copy the printed 64-character lowercase SHA-256 hex string below.
 *
 * Input is trimmed and uppercased before hashing on both the helper script and the client.
 */
export const CREATOR_TOKEN_HASHES: readonly string[] = [
  // Example placeholder (replace or append your own hash generated via scripts/hash-token.mjs):
  // 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
];

/**
 * Reward granted every time a matching Creator Token is redeemed:
 * - Refills Hearts to 5/5 (strictly capped at MAX_HEARTS)
 * - Grants +10 Clues (unlimited Clue balance)
 */
export const CREATOR_REDEEM_REWARD = {
  refillHeartsToMax: true,
  hearts: 5,
  clues: 10,
  points: 0,
} as const;
