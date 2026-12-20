import { sha256HexSync } from './redeemToken';

export interface RedeemTokenVerificationResult {
  valid: boolean;
  reason?: 'invalid' | 'already_used';
  hash?: string;
}

export const USED_TOKENS_STORAGE_KEY = 'bitloop_used_tokens';
export const REDEEM_CLUE_REWARD = 3;

export const VALID_TOKEN_HASHES: readonly string[] = [
  '8264d24912d2dd58425df99d3b6676be23bb73f5fb72676f505044533bf96429',
  '2011a4f6653194127b10df657689897d22a66614fb55f06684031b467780f4bd',
  'eb7317415c9e3ef1077bf4df4f60270067d75c0635d3b2003a28df61356e23c4',
  '9763144a756c0d8d13b3581d6c5360a0d22df219b7a2f14d43299aa719fd865b',
  '198f46514b06b348188732a4cc7a9c18a627792b1a8e878776e0d12a773c2020',
  '2c374e2882f9d4a653be52246a9c61b1846b80bd875b91ff09318cc47d435a9a',
  '738b7f3dd5dd570bd9d35b8d096d1f0e817dc99878b913f6e49e81a5cf9a1e13',
  '9484cf053f0a06b1345c44eb1c0744d3803445f6166080fb72c3c0594db0b8b0',
  '88e9c92a76bd34f6736726251f9d2956795f6653d56422284e6f9860d5082124',
  '2c68f3c667799aa2a78f251b775b4509b8853f75148d72f1c71558075c36867f',
  '3fa0948c2374717a5f506ef81fd0815b4b65e916833c79e904d3aa84d271c922',
  '375f28612c9df35a1230f3c681ef44dc31204c52be8901d1ec809986d6ec86b0',
  '288e333a727a929e70a324b4b2520f2459403e4f96a69a8f103d5bd567d4f24b',
  '32989e86552f71c4287948857d3b68524e629166a5fd291ff4818e00a6d201dc',
  '62a3e87d768416097a2e2c61611138b4f9036478516107d85a6f07fa9a0be08b',
];

const VALID_TOKEN_HASH_SET = new Set<string>(VALID_TOKEN_HASHES);

export function normalizeRedeemToken(rawCode: string): string {
  return rawCode.trim().toUpperCase().replace(/\s+/g, '');
}

export async function sha256Hex(input: string): Promise<string> {
  return sha256HexSync(input);
}

export async function verifyRedeemToken(
  rawCode: string,
  usedHashes: readonly string[]
): Promise<RedeemTokenVerificationResult> {
  const normalized = normalizeRedeemToken(rawCode);
  if (!normalized || normalized.length < 4 || normalized.length > 64) {
    return { valid: false, reason: 'invalid' };
  }
  const hash = sha256HexSync(normalized);
  if (!VALID_TOKEN_HASH_SET.has(hash)) {
    return { valid: false, reason: 'invalid' };
  }
  if (usedHashes.includes(hash)) {
    return { valid: false, reason: 'already_used', hash };
  }
  return { valid: true, hash };
}
