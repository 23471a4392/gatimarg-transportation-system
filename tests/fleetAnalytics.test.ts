import { describe, expect, it } from 'vitest';
import { computeFleetKpis } from '../src/analytics/fleetKpiEngine';
import { rankCorridorsByProfit } from '../src/analytics/corridorProfitability';
import { evaluateDieselEfficiency, evaluateEvEfficiency } from '../src/analytics/fuelEfficiencyAudit';
import { computeSlaReport } from '../src/analytics/slaComplianceTracker';
import { simulateFareElasticity } from '../src/analytics/fareElasticity';

describe('Fleet Analytics Engines', () => {
  it('computes EPKM, CPKM, profitability rank, fuel/EV efficiency, SLA grade, and elasticity', () => {
    const kpi = computeFleetKpis({ totalSeatsOffered: 100, seatsSold: 80, totalRevenueInr: 80000, totalOperatingCostInr: 60000, totalKmOperated: 1000, totalFleetBuses: 10, busesInService: 9, tripsTotal: 10, tripsOnTime: 9 });
    expect(kpi.loadFactorPct).toBe(80);
    expect(kpi.epkmInr).toBe(80);
    expect(kpi.cpkmInr).toBe(60);
    expect(kpi.operatingRatio).toBe(75);

    const ranked = rankCorridorsByProfit([
      { corridorCode: 'A', name: 'A', distanceKm: 200, averageFareInr: 800, seatCapacity: 40, variableCostPerKmInr: 35, fixedCostPerTripInr: 3000, actualLoadFactorPct: 90 },
      { corridorCode: 'B', name: 'B', distanceKm: 200, averageFareInr: 500, seatCapacity: 40, variableCostPerKmInr: 40, fixedCostPerTripInr: 4000, actualLoadFactorPct: 50 },
    ]);
    expect(ranked[0].corridorCode).toBe('A');
    expect(ranked[0].profitable).toBe(true);
    expect(ranked[1].profitable).toBe(false);

    expect(evaluateDieselEfficiency(480, 100).rating).toBe('EXCELLENT');
    expect(evaluateEvEfficiency(300, 300).co2SavedVsDieselKg).toBeLessThan(0);

    const sla = computeSlaReport([
      { tripCode: 'T1', delayMinutes: 5, cause: 'ON_TIME' },
      { tripCode: 'T2', delayMinutes: 45, cause: 'TRAFFIC' },
    ]);
    expect(sla.severeDelayCount).toBe(1);
    expect(sla.onTimePct).toBe(50);

    const surge = simulateFareElasticity({ baseFareInr: 1000, baseDemandSeats: 30, priceChangePct: 20, seatCapacity: 40 });
    expect(surge.adjustedFareInr).toBe(1200);
    expect(surge.projectedSeatsSold).toBeLessThan(30);
  });
});
