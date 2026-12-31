const FORBIDDEN_JSON_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

export function clampFiniteNumber(
  value: unknown,
  min: number,
  max: number,
  fallback: number
): number {
  const num = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, num));
}

export function sanitizePlainText(input: string, maxLength = 240): string {
  const withoutControls = input.replace(/[\u0000-\u001F\u007F]/g, ' ');
  const withoutTags = withoutControls.replace(/<[^>]*>/g, '');
  return withoutTags.replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function neutralizeCsvCell(value: unknown): string {
  const raw = value === null || value === undefined ? '' : String(value);
  const formulaPrefixed = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  const escaped = formulaPrefixed.replace(/"/g, '""');
  return `"${escaped}"`;
}

export function safeJsonParse<T>(raw: string): T | null {
  try {
    return JSON.parse(raw, (key, val) => {
      if (FORBIDDEN_JSON_KEYS.has(key)) {
        return undefined;
      }
      return val;
    }) as T;
  } catch {
    return null;
  }
}

export function isValidIndianBusRegistration(reg: string): boolean {
  const cleaned = reg.trim().toUpperCase().replace(/\s+/g, ' ');
  return /^[A-Z]{2}\s\d{2}\s[A-Z]{1,2}\s\d{4}$/.test(cleaned);
}

export function isValidGstin(gstin: string): boolean {
  return /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(gstin.trim().toUpperCase());
}

export function isValidPnr(pnr: string): boolean {
  return /^PNR-[0-9]{4}-[0-9]{4,6}$/.test(pnr.trim().toUpperCase());
}

export function computeRecordChecksum(payload: string): string {
  let hash = 2166136261;
  for (let i = 0; i < payload.length; i++) {
    hash ^= payload.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}
