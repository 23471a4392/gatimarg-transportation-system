import { describe, expect, it } from 'vitest';
import { BreakdownRecoveryService } from '../src/services/breakdownRecoveryService';
import { FuelPilferageService } from '../src/services/fuelPilferageService';

describe('BreakdownRecoveryService & FuelPilferageService', () => {
  it('estimates recovery crane vs mobile van costs accurately', () => {
    expect(BreakdownRecoveryService.estimateTowCost(50, false)).toBe(4750);
    expect(BreakdownRecoveryService.estimateTowCost(50, true)).toBe(16500);
  });

  it('flags unexplained ultrasonic tank drops by severity threshold', () => {
    expect(FuelPilferageService.analyzeTankDrop(200, 198).severity).toBe('NORMAL_VARIANCE');
    expect(FuelPilferageService.analyzeTankDrop(200, 190).severity).toBe('SUSPECT_SIPHON');
    const crit = FuelPilferageService.analyzeTankDrop(200, 170, 100);
    expect(crit).toEqual({ dropLitres: 30, lossInr: 3000, severity: 'CRITICAL_PILFERAGE_LOCK' });
  });
});
