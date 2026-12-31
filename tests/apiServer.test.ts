import { describe, expect, it } from 'vitest';
import { createRateLimiter } from '../server/securityMiddleware.mjs';
import { validateBookingPayload, validateIncidentPayload, validateRemittancePayload } from '../server/validation.mjs';
import { FleetApiStore } from '../server/store.mjs';

describe('Node REST API Security & Store', () => {
  it('enforces sliding-window rate limits per client IP', () => {
    let clock = 1000;
    const check = createRateLimiter({ maxRequests: 2, windowMs: 1000, nowFn: () => clock });
    expect(check('ip1').allowed).toBe(true);
    expect(check('ip1').allowed).toBe(true);
    expect(check('ip1').allowed).toBe(false);
    expect(check('ip2').allowed).toBe(true);
    clock += 1100;
    expect(check('ip1').allowed).toBe(true);
  });

  it('validates booking, remittance fraud ceiling, and incident payloads', () => {
    expect(validateBookingPayload({ passengerName: 'Asha', tripCode: 'HYD-VJA-01', seatNumber: 'L1', fareInr: 950 }).ok).toBe(true);
    expect(validateBookingPayload({ passengerName: 'A', tripCode: '', seatNumber: '', fareInr: -5 }).ok).toBe(false);
    expect(validateRemittancePayload({ tripCode: 'HYD-1', conductorBadge: 'CND-1', etmExpectedInr: 10000, physicalCashInr: 100000 }).ok).toBe(false);
    expect(validateIncidentPayload({ busNumber: 'TS 09 UA 7788', severity: 'HIGH', description: 'Tyre puncture on NH-65' }).ok).toBe(true);
    expect(validateIncidentPayload({ busNumber: 'BAD', severity: 'INFO', description: 'x' }).ok).toBe(false);
  });

  it('persists records and supports backup/restore snapshots in FleetApiStore', () => {
    const store = new FleetApiStore();
    store.addBooking({ passengerName: 'Raju', tripCode: 'HYD-VJA-EXP-01', seatNumber: 'U2', fareInr: 1200 });
    store.addRemittance({ tripCode: 'HYD-VJA-EXP-01', conductorBadge: 'CND-1', etmExpectedInr: 5000, physicalCashInr: 5000, varianceInr: 0 });
    store.addIncident({ busNumber: 'TS 09 UA 7788', severity: 'LOW', description: 'Wiper blade replacement' });
    const backup = store.exportSnapshot();
    const fresh = new FleetApiStore();
    const stats = fresh.restoreSnapshot(backup.snapshot);
    expect(stats.bookingsCount).toBe(2);
    expect(stats.remittancesCount).toBe(1);
    expect(stats.openIncidents).toBe(1);
  });
});
