import { describe, expect, it } from 'vitest';
import { computeCorridorPnl, computeFuelVariance, computeGstSac9964, handleFleetWorkerRequest } from '../src/workers/fleetComputeHandlers';

describe('Fleet Compute Worker Handlers', () => {
  it('computes corridor P&L, fuel variance alerts, and GST SAC 9964 splits', () => {
    expect(computeCorridorPnl({ revenueInr: 40000, fuelCostInr: 12000, tollCostInr: 2000, crewAllowanceInr: 3000, maintenanceCostInr: 3000 })).toEqual({
      totalExpenseInr: 20000,
      netProfitInr: 20000,
      operatingMarginPct: 50,
    });
    expect(computeFuelVariance(60, 72, 100)).toEqual({ varianceLitres: 12, costImpactInr: 1200, flagAlert: true });
    expect(computeGstSac9964(1000, false)).toEqual({ sacCode: '9964', baseFareInr: 1000, cgstInr: 25, sgstInr: 25, igstInr: 0, grandTotalInr: 1050 });
    expect(computeGstSac9964(1000, true).igstInr).toBe(50);
    expect(handleFleetWorkerRequest({ id: '1', task: 'gst-sac9964', payload: { baseFareInr: 500 } }).ok).toBe(true);
  });
});
