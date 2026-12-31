import { computeRecordChecksum, safeJsonParse } from './sanitizer';

export interface SignedEnvelope<T> {
  version: number;
  checksum: string;
  savedAt: string;
  data: T;
}

export interface ValidationOutcome<T> {
  valid: boolean;
  data: T | null;
  reason?: string;
}

export function createSignedEnvelope<T>(data: T, version = 1): SignedEnvelope<T> {
  const serialized = JSON.stringify(data);
  return {
    version,
    checksum: computeRecordChecksum(serialized),
    savedAt: new Date().toISOString(),
    data,
  };
}

export function verifySignedEnvelope<T>(
  raw: string,
  validator: (value: unknown) => value is T,
  expectedVersion = 1
): ValidationOutcome<T> {
  const parsed = safeJsonParse<SignedEnvelope<unknown>>(raw);
  if (!parsed || typeof parsed !== 'object') {
    return { valid: false, data: null, reason: 'Malformed JSON envelope' };
  }
  if (parsed.version !== expectedVersion) {
    return { valid: false, data: null, reason: `Version mismatch: expected ${expectedVersion}` };
  }
  if (typeof parsed.checksum !== 'string') {
    return { valid: false, data: null, reason: 'Missing checksum' };
  }
  const actual = computeRecordChecksum(JSON.stringify(parsed.data));
  if (actual !== parsed.checksum) {
    return { valid: false, data: null, reason: 'Checksum integrity verification failed' };
  }
  if (!validator(parsed.data)) {
    return { valid: false, data: null, reason: 'Runtime schema validation failed' };
  }
  return { valid: true, data: parsed.data };
}

export function isNonEmptyStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string' && item.trim().length > 0);
}

export interface StoredManifestRecord {
  tripCode: string;
  busNumber: string;
  fareTotalInr: number;
  passengerCount: number;
}

export function isValidManifestRecord(value: unknown): value is StoredManifestRecord {
  if (!value || typeof value !== 'object') return false;
  const rec = value as Record<string, unknown>;
  return (
    typeof rec.tripCode === 'string' &&
    rec.tripCode.trim().length >= 3 &&
    typeof rec.busNumber === 'string' &&
    rec.busNumber.trim().length >= 6 &&
    typeof rec.fareTotalInr === 'number' &&
    Number.isFinite(rec.fareTotalInr) &&
    rec.fareTotalInr >= 0 &&
    typeof rec.passengerCount === 'number' &&
    Number.isInteger(rec.passengerCount) &&
    rec.passengerCount >= 0 &&
    rec.passengerCount <= 120
  );
}
