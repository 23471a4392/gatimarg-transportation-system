import { describe, expect, it } from 'vitest';
import { DepotSessionManager } from '../src/auth/depotSessionManager';

describe('DepotSessionManager', () => {
  it('registers role accounts, unlocks sessions, expires TTL, and locks after 5 failures', async () => {
    let clock = 1000;
    const mgr = new DepotSessionManager({ iterations: 1000, now: () => clock });
    await mgr.registerAccount({ id: 'mgr-1', displayName: 'Ops Manager', role: 'manager', badgeNumber: 'emp-01', pin: '4321' });
    expect(mgr.listAccounts()[0].badgeNumber).toBe('EMP-01');

    const ok = await mgr.unlock('mgr-1', '4321');
    expect(ok.ok).toBe(true);
    expect(mgr.getActiveSession()?.role).toBe('manager');

    clock += 31 * 60 * 1000;
    expect(mgr.getActiveSession()).toBeNull();

    for (let i = 0; i < 5; i++) {
      await mgr.unlock('mgr-1', '0000');
    }
    const locked = await mgr.unlock('mgr-1', '4321');
    expect(locked.ok).toBe(false);
    expect(locked.error).toMatch(/locked/i);
  });
});
