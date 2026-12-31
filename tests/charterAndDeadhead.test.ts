import { describe, expect, it } from 'vitest';
import { CharterQuotationService } from '../src/services/charterQuotationService';
import { DeadheadOptimizationService } from '../src/services/deadheadOptimizationService';

describe('CharterQuotation & DeadheadOptimization Services', () => {
  it('computes charter quotes with excess km, bata, permits, 5% GST, and 50% advance', () => {
    const q = CharterQuotationService.calculateQuotation('VOLVO_9600_MULTI_AXLE_SLEEPER_15M', 2, 3, 1200);
    expect(q.basePackage).toBe(168000);
    expect(q.excessMileageCost).toBe(33000);
    expect(q.gst5).toBeGreaterThan(0);
    expect(q.advancePayable).toBeCloseTo(q.grandTotal * 0.5, 1);
  });

  it('computes deadhead fuel, tolls, and net loss clamping', () => {
    const covered = DeadheadOptimizationService.computeDeadheadEconomics(135, 10000);
    expect(covered.netLoss).toBe(0);
    const partial = DeadheadOptimizationService.computeDeadheadEconomics(274, 2000);
    expect(partial.netLoss).toBe(partial.grossCost - 2000);
  });
});
