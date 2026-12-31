import { describe, expect, it } from 'vitest';
import { BrakeDynamometerService } from '../src/services/brakeDynamometerService';

describe('BrakeDynamometerService', () => {
  it('computes L/R brake imbalance percentage and AIS-153 verdicts', () => {
    expect(BrakeDynamometerService.computeImbalancePercent(25, 24)).toBe(4);
    expect(BrakeDynamometerService.computeImbalancePercent(0, 0)).toBe(0);
    expect(BrakeDynamometerService.evaluateVerdict(5, 8.5, true)).toBe('ROADWORTHY_PASS');
    expect(BrakeDynamometerService.evaluateVerdict(24, 8.0, true)).toBe('RECALIBRATE_IMBALANCE');
    expect(BrakeDynamometerService.evaluateVerdict(10, 8.5, false)).toBe('GROUND_CRITICAL_BRAKE_FAIL');
    expect(BrakeDynamometerService.evaluateVerdict(35, 8.5, true)).toBe('GROUND_CRITICAL_BRAKE_FAIL');
  });
});
