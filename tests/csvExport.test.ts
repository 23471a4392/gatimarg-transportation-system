import { describe, expect, it } from 'vitest';
import { buildSafeCsv } from '../src/utils/csvExport';

describe('csvExport', () => {
  it('builds CRLF RFC-4180 CSV with formula-injection protection', () => {
    const csv = buildSafeCsv(
      [{ bus: 'TS 09 UA 7788', note: '=SUM(A1:A2)', fare: 950 }],
      [
        { key: 'bus', header: 'Bus' },
        { key: 'note', header: 'Note' },
        { key: 'fare', header: 'Fare' },
      ]
    );
    expect(csv).toBe('"Bus","Note","Fare"\r\n"TS 09 UA 7788","\'=SUM(A1:A2)","950"');
  });
});
