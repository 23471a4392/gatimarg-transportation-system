import { describe, expect, it } from 'vitest';
import { INITIAL_FRANCHISE_AGENTS, ParcelFranchiseService } from '../src/services/parcelFranchiseService';

describe('ParcelFranchiseService', () => {
  it('maps franchise tiers to accurate default commission rates', () => {
    expect(ParcelFranchiseService.getDefaultCommissionRate('REGIONAL_MASTER_HUB')).toBe(14);
    expect(ParcelFranchiseService.getDefaultCommissionRate('CITY_BOOKING_OFFICE')).toBe(11);
    expect(ParcelFranchiseService.getDefaultCommissionRate('HIGHWAY_FEEDER_AGENT')).toBe(8);
  });

  it('computes commission, 5% TDS deduction, net payout, and network summary', () => {
    const res = ParcelFranchiseService.calculateSettlement(200000, 10, 5);
    expect(res).toEqual({ commission: 20000, tds: 1000, netPayout: 19000 });
    const summary = ParcelFranchiseService.summarizeNetwork(INITIAL_FRANCHISE_AGENTS);
    expect(summary.totalParcels).toBeGreaterThan(3000);
    expect(summary.pendingSettlements).toBe(2);
  });
});
