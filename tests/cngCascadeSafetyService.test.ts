import { describe, expect, it } from 'vitest';
import { CngCascadeSafetyService } from '../src/services/cngCascadeSafetyService';

describe('CngCascadeSafetyService', () => {
  it('classifies PESO pressure, methane leak ppm, and ESD valve states', () => {
    expect(CngCascadeSafetyService.evaluateBank(200, 20, true)).toBe('SAFE_NORMAL');
    expect(CngCascadeSafetyService.evaluateBank(240, 20, true)).toBe('PRESSURE_WARNING');
    expect(CngCascadeSafetyService.evaluateBank(200, 600, true)).toBe('EMERGENCY_LEAK_SHUTOFF');
    expect(CngCascadeSafetyService.evaluateBank(200, 10, false)).toBe('EMERGENCY_LEAK_SHUTOFF');
  });
});
