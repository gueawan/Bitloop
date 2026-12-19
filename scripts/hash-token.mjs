#!/usr/bin/env node
/**
 * Zero-dependency SHA-256 hash generator for Bitloop Creator Tokens.
 *
 * Usage:
 *   node scripts/hash-token.mjs "KODE_RAHASIA_KAMU"
 *
 * Paste the generated lowercase SHA-256 hex digest into:
 *   src/config/tokens.ts -> CREATOR_TOKEN_HASHES
 */
import { createHash } from 'node:crypto';

const rawInput = process.argv.slice(2).join(' ').trim();

if (!rawInput) {
  console.error('Usage: node scripts/hash-token.mjs "KODE_RAHASIA_KAMU"');
  process.exit(1);
}

const normalized = rawInput.trim().toUpperCase();
const hash = createHash('sha256').update(normalized, 'utf8').digest('hex').toLowerCase();

console.log('');
console.log('Bitloop Creator Token SHA-256 Hash');
console.log('----------------------------------');
console.log(`Normalized length : ${normalized.length} chars`);
console.log(`SHA-256 (hex)     : ${hash}`);
console.log('');
console.log('Paste into src/config/tokens.ts -> CREATOR_TOKEN_HASHES:');
console.log(`  '${hash}',`);
console.log('');
