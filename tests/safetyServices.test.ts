import { describe, expect, it } from 'vitest';
import { HealthEmergencyService } from '../src/services/healthEmergencyService';
import { BlackspotSafetyService } from '../src/services/blackspotSafetyService';
import { DriverWellnessBioService } from '../src/services/driverWellnessBioService';

describe('Health, Blackspot & Biometric Safety Services', () => {
  it('triages passenger vitals and blackspot speeding correctly', () => {
    expect(HealthEmergencyService.evaluateVitals(88, 120, 140)).toBe('CRITICAL_AMBULANCE_INTERCEPT');
    expect(HealthEmergencyService.evaluateVitals(93, 98, 130)).toBe('STABILIZED_ONBOARD_OXYGEN');
    expect(HealthEmergencyService.evaluateVitals(98, 75, 120)).toBe('RESOLVED_FIRST_AID');
    expect(BlackspotSafetyService.checkSpeedViolation(65, 60)).toBe(true);
    expect(BlackspotSafetyService.checkSpeedViolation(55, 60)).toBe(false);
  });

  it('evaluates driver circadian fitness from sleep, HRV, HR, and BP', () => {
    expect(DriverWellnessBioService.evaluateFitness(7.8, 62, 68, 122)).toBe('FIT_FOR_HIGHWAY_DISPATCH');
    expect(DriverWellnessBioService.evaluateFitness(6.5, 42, 82, 130)).toBe('BORDERLINE_HRV_CAUTION');
    expect(DriverWellnessBioService.evaluateFitness(5.0, 28, 99, 160)).toBe('HIGH_FATIGUE_DUTY_DISQUALIFIED');
  });
});
