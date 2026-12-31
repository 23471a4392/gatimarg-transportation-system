import { describe, expect, it } from 'vitest';
import { CashDropVaultService } from '../src/services/cashDropVaultService';
import { FastagDisputeService } from '../src/services/fastagDisputeService';
import { TollExemptionService } from '../src/services/tollExemptionService';

describe('CashDropVault, FastagDispute & TollExemption Services', () => {
  it('sums currency denominations and clamps FASTag overcharge deltas', () => {
    const total = CashDropVaultService.calculateDenominationTotal({
      notes500: 10, notes200: 5, notes100: 4, notes50: 2, notes20: 5, notes10: 5, coinsTotal: 50,
    });
    expect(total).toBe(6700);
    expect(FastagDisputeService.calculateExcess(480, 240)).toBe(240);
    expect(FastagDisputeService.calculateExcess(200, 240)).toBe(0);
  });

  it('validates active vs expired toll exemption dates', () => {
    expect(
      TollExemptionService.isExemptionValid({
        exemptionOrderId: 'T1', busVehicleNumber: 'TS 09 UA 7788', exemptionCategory: 'STATE_DISASTER_RELIEF_CONVOY',
        governmentAuthorityOrderRef: 'GO-1', sanctioningOfficer: 'Sec', highwayCorridor: 'NH-65',
        exemptPlazasList: [], fastagZeroRateWhitelistToken: 'TOK', authorizedFromDate: '2020-01-01',
        authorizedUntilDate: '2099-12-31', status: 'ACTIVE_EXEMPTION_WHITELISTED',
      })
    ).toBe(true);
    expect(
      TollExemptionService.isExemptionValid({
        exemptionOrderId: 'T2', busVehicleNumber: 'TS 09 UA 7788', exemptionCategory: 'STATE_DISASTER_RELIEF_CONVOY',
        governmentAuthorityOrderRef: 'GO-2', sanctioningOfficer: 'Sec', highwayCorridor: 'NH-65',
        exemptPlazasList: [], fastagZeroRateWhitelistToken: 'TOK', authorizedFromDate: '2020-01-01',
        authorizedUntilDate: '2020-01-02', status: 'ACTIVE_EXEMPTION_WHITELISTED',
      })
    ).toBe(false);
  });
});
