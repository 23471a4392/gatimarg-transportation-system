import { DvirInspectionCheck, DvirReport } from '../types/dvir';

export const STANDARD_DVIR_CHECKS: DvirInspectionCheck[] = [
  { id: 'chk-1', category: 'TYRES_WHEELS', name: 'Wheel Lug Nuts Torque & Visual Tightness', passed: true, severity: 'NO_DEFECT' },
  { id: 'chk-2', category: 'TYRES_WHEELS', name: 'Tyre Inflation & Sidewall Bulge Inspection', passed: true, severity: 'NO_DEFECT' },
  { id: 'chk-3', category: 'ENGINE_FLUIDS_DEF', name: 'Engine Lube Oil Level (Dipstick within bounds)', passed: true, severity: 'NO_DEFECT' },
  { id: 'chk-4', category: 'ENGINE_FLUIDS_DEF', name: 'Radiator Coolant Reservoir Expansion Tank', passed: true, severity: 'NO_DEFECT' },
  { id: 'chk-5', category: 'ENGINE_FLUIDS_DEF', name: 'Diesel Exhaust Fluid (DEF / AdBlue) > 30%', passed: true, severity: 'NO_DEFECT' },
  { id: 'chk-6', category: 'BRAKES_STEERING', name: 'Dual Dual Air Reservoir Pressure >= 8.5 Bar', passed: true, severity: 'NO_DEFECT' },
  { id: 'chk-7', category: 'BRAKES_STEERING', name: 'Spring Parking Brake Holding & Quick Release', passed: true, severity: 'NO_DEFECT' },
  { id: 'chk-8', category: 'BRAKES_STEERING', name: 'Steering Free Play (Within 30mm safety arc)', passed: true, severity: 'NO_DEFECT' },
  { id: 'chk-9', category: 'LIGHTS_SIGNALS', name: 'Bi-LED High/Low Headlamps & Fog Projectors', passed: true, severity: 'NO_DEFECT' },
  { id: 'chk-10', category: 'LIGHTS_SIGNALS', name: 'Turn Indicators, Hazard Flashers & Tail Lamps', passed: true, severity: 'NO_DEFECT' },
  { id: 'chk-11', category: 'CABIN_EMERGENCY_SAFETY', name: 'Dry Powder Fire Extinguisher (Gauge in Green)', passed: true, severity: 'NO_DEFECT' },
  { id: 'chk-12', category: 'CABIN_EMERGENCY_SAFETY', name: 'Emergency Window Glass Escape Hammers (4 Present)', passed: true, severity: 'NO_DEFECT' },
  { id: 'chk-13', category: 'CABIN_EMERGENCY_SAFETY', name: 'Emergency Exit Door Latch & Roof Hatch Release', passed: true, severity: 'NO_DEFECT' },
  { id: 'chk-14', category: 'CABIN_EMERGENCY_SAFETY', name: 'Mandatory First Aid Kit & Burn Dressing Sealed', passed: true, severity: 'NO_DEFECT' },
  { id: 'chk-15', category: 'CABIN_EMERGENCY_SAFETY', name: 'Windshield Wiper Blades & Washer Fluid Jet', passed: true, severity: 'NO_DEFECT' },
];

export class DvirInspectionService {
  /**
   * Assesses report checks and marks whether coach is fit to operate
   */
  public static evaluateFitness(checks: DvirInspectionCheck[], airPressureBar: number): {
    safeToOperate: boolean;
    criticalCount: number;
    reason?: string;
  } {
    const criticals = checks.filter((c) => !c.passed && c.severity === 'CRITICAL_GROUND_BUS');
    if (airPressureBar < 7.5) {
      return {
        safeToOperate: false,
        criticalCount: criticals.length + 1,
        reason: 'Air brake reservoir below mandatory 7.5 bar minimum operating pressure.',
      };
    }
    if (criticals.length > 0) {
      return {
        safeToOperate: false,
        criticalCount: criticals.length,
        reason: `${criticals.length} critical safety defect(s) detected. Vehicle grounded pending depot mechanic sign-off.`,
      };
    }
    return {
      safeToOperate: true,
      criticalCount: 0,
    };
  }
}
