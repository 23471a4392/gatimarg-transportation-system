import { describe, expect, it } from 'vitest';
import { constantTimeEqual, generateSecureToken, hashPasscode, verifyPasscode } from '../src/security/authCrypto';

describe('WebCrypto PBKDF2 Auth Utilities', () => {
  it('hashes and verifies passcodes with constant-time digest comparison', async () => {
    const rec = await hashPasscode('2468', undefined, 5000);
    expect(rec.algorithm).toBe('PBKDF2-SHA256');
    expect(await verifyPasscode('2468', rec)).toBe(true);
    expect(await verifyPasscode('9999', rec)).toBe(false);
    expect(constantTimeEqual('abc', 'abc')).toBe(true);
    expect(constantTimeEqual('abc', 'abd')).toBe(false);
    expect(generateSecureToken(16)).toHaveLength(32);
    await expect(hashPasscode('12')).rejects.toThrow(/at least 4/i);
  });
});
