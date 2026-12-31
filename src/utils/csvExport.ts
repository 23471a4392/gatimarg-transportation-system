import { neutralizeCsvCell } from '../security/sanitizer';

export function buildSafeCsv<T extends Record<string, unknown>>(
  rows: T[],
  columns: Array<{ key: keyof T; header: string }>
): string {
  const headerLine = columns.map((col) => neutralizeCsvCell(col.header)).join(',');
  const dataLines = rows.map((row) =>
    columns.map((col) => neutralizeCsvCell(row[col.key])).join(',')
  );
  return [headerLine, ...dataLines].join('\r\n');
}

export function triggerTextDownload(
  filename: string,
  content: string,
  mimeType = 'text/plain;charset=utf-8'
): boolean {
  if (typeof document === 'undefined' || typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') {
    return false;
  }
  const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, '_');
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = safeName;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
  return true;
}

export function downloadCsvReport<T extends Record<string, unknown>>(
  filename: string,
  rows: T[],
  columns: Array<{ key: keyof T; header: string }>
): boolean {
  const csv = buildSafeCsv(rows, columns);
  return triggerTextDownload(filename.endsWith('.csv') ? filename : `${filename}.csv`, csv, 'text/csv;charset=utf-8');
}

export function downloadJsonBackup(filename: string, data: unknown): boolean {
  const json = JSON.stringify(data, null, 2);
  return triggerTextDownload(
    filename.endsWith('.json') ? filename : `${filename}.json`,
    json,
    'application/json;charset=utf-8'
  );
}
