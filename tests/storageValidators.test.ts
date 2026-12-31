import { describe, expect, it } from 'vitest';
import {
  createSignedEnvelope,
  isNonEmptyStringArray,
  isValidManifestRecord,
  verifySignedEnvelope,
} from '../src/security/storageValidators';

describe('Signed Storage Envelopes & Schema Validators', () => {
  it('verifies valid signed envelopes and rejects tampered payloads', () => {
    const manifest = { tripCode: 'HYD-VJA-01', busNumber: 'TS 09 UA 7788', fareTotalInr: 18500, passengerCount: 32 };
    const env = createSignedEnvelope(manifest, 1);
    const ok = verifySignedEnvelope(JSON.stringify(env), isValidManifestRecord, 1);
    expect(ok.valid).toBe(true);
    expect(ok.data).toEqual(manifest);

    const tampered = { ...env, data: { ...manifest, fareTotalInr: 99999 } };
    expect(verifySignedEnvelope(JSON.stringify(tampered), isValidManifestRecord, 1).valid).toBe(false);
    expect(verifySignedEnvelope('{bad', isValidManifestRecord, 1).valid).toBe(false);
    expect(isNonEmptyStringArray(['a', 'b'])).toBe(true);
    expect(isNonEmptyStringArray(['a', ''])).toBe(false);
  });
});
