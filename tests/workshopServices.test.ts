import { describe, expect, it } from 'vitest';
import { FluidAnalysisService } from '../src/services/fluidAnalysisService';
import { WheelTorqueAuditService } from '../src/services/wheelTorqueAuditService';
import { SludgeToxicityService } from '../src/services/sludgeToxicityService';

describe('Workshop Fluid, WheelTorque & Sludge Services', () => {
  it('classifies spectrometry wear, torque tolerances, and sludge toxicity', () => {
    expect(FluidAnalysisService.evaluateSample(38, 6, 12, false, 7.8)).toBe('NORMAL_SUITABLE_FOR_SERVICE');
    expect(FluidAnalysisService.evaluateSample(82, 12, 28, false, 5.2)).toBe('CAUTION_MONITOR_WEAR');
    expect(FluidAnalysisService.evaluateSample(120, 40, 10, true, 3.0)).toBe('CRITICAL_IMMEDIATE_DRAIN_REQUIRED');

    expect(WheelTorqueAuditService.evaluateTorque(625, false)).toBe('FULLY_CALIBRATED_SAFE');
    expect(WheelTorqueAuditService.evaluateTorque(560, false)).toBe('RETORQUE_REQUIRED');
    expect(WheelTorqueAuditService.evaluateTorque(625, true)).toBe('NDT_CRACK_QUARANTINE');

    expect(SludgeToxicityService.evaluateSludge(200, 5, 0.2)).toBe('NON_HAZARDOUS_COMPLIANT_LANDFILL');
    expect(SludgeToxicityService.evaluateSludge(600, 20, 1.5)).toBe('HAZARDOUS_TSDF_SECURE_LANDFILL_MANDATORY');
    expect(SludgeToxicityService.evaluateSludge(1800, 70, 9.0)).toBe('CRITICAL_HIGH_LEACHATE_CONTAINMENT');
  });
});
