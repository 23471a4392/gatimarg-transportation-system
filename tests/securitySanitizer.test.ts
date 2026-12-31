import { describe, expect, it } from 'vitest';
import {
  clampFiniteNumber,
  computeRecordChecksum,
  escapeHtml,
  isValidGstin,
  isValidIndianBusRegistration,
  isValidPnr,
  neutralizeCsvCell,
  safeJsonParse,
  sanitizePlainText,
} from '../src/security/sanitizer';

describe('Security Sanitizer & Transport Validators', () => {
  it('sanitizes HTML, neutralizes CSV formula injection, and parses JSON safely', () => {
    expect(sanitizePlainText('  <b>Hello</b>\u0007World  ')).toBe('Hello World');
    expect(escapeHtml('<script>"x"&\'y\'</script>')).toBe('&lt;script&gt;&quot;x&quot;&amp;&#39;y&#39;&lt;/script&gt;');
    expect(neutralizeCsvCell('=CMD()')).toBe('"\'=CMD()"');
    expect(neutralizeCsvCell('OK')).toBe('"OK"');
    const parsed = safeJsonParse<Record<string, unknown>>('{"a":1,"__proto__":{"polluted":true}}');
    expect(parsed?.a).toBe(1);
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
    expect(safeJsonParse('{invalid')).toBeNull();
  });

  it('validates Indian bus registrations, GSTIN, PNR, clamp, and checksums', () => {
    expect(isValidIndianBusRegistration('TS 09 UA 7788')).toBe(true);
    expect(isValidIndianBusRegistration('INVALID')).toBe(false);
    expect(isValidGstin('36AAACD9910E1Z9')).toBe(true);
    expect(isValidGstin('BADGST')).toBe(false);
    expect(isValidPnr('PNR-2026-9041')).toBe(true);
    expect(isValidPnr('12345')).toBe(false);
    expect(clampFiniteNumber(999, 0, 100, 50)).toBe(100);
    expect(clampFiniteNumber(Number.NaN, 0, 100, 50)).toBe(50);
    expect(computeRecordChecksum('abc')).toBe(computeRecordChecksum('abc'));
    expect(computeRecordChecksum('abc')).not.toBe(computeRecordChecksum('abd'));
  });
});
