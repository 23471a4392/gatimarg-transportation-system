import {
  DepotFluidAnalysisReport,
  OilSampleSeverity,
  WearMetalsSpectrometryPpm,
  OilContaminantsAndPhysicals,
  LubricantFluidType,
} from '../types/fluidAnalysis';

export const INITIAL_FLUID_REPORTS: DepotFluidAnalysisReport[] = [
  {
    sampleReportId: 'OIL-LAB-2026-0810',
    busVehicleNumber: 'TS 09 UA 7788',
    engineMakeModel: 'Volvo D11K 430 HP Euro-6 Diesel',
    fluidType: 'ENGINE_CRANKCASE_15W40_CK4',
    oilHoursOrKmRun: 36400,
    sampleDate: '2026-09-02',
    wearMetals: {
      ironFePpm: 38, // Normal (lim 80)
      copperCuPpm: 12,
      leadPbPpm: 6,
      aluminumAlPpm: 14,
      chromiumCrPpm: 3,
    },
    contaminants: {
      siliconSiPpm: 12,
      fuelDilutionPercent: 0.8,
      sootPercentage: 0.6,
      coolantGlycolDetected: false,
      viscosityAt100CCst: 14.2, // Perfect for 15W-40
      totalBaseNumberTbn: 7.8, // Healthy reserve
    },
    severity: 'NORMAL_SUITABLE_FOR_SERVICE',
    chiefTribologistDiagnosis: 'All wear metals and oxidation inhibitors within optimal OEM parameters. Low soot and zero glycol. Oil is healthy for another 15,000 KM.',
    actionRequired: 'CONTINUE_IN_SERVICE',
    labTechnicianName: 'S. Koteswara Rao (Senior Tribologist)',
  },
  {
    sampleReportId: 'OIL-LAB-2026-0811',
    busVehicleNumber: 'TS 08 UB 9900',
    engineMakeModel: 'BharatBenz OM926 240 HP',
    fluidType: 'ENGINE_CRANKCASE_15W40_CK4',
    oilHoursOrKmRun: 48500,
    sampleDate: '2026-09-03',
    wearMetals: {
      ironFePpm: 84, // Elevated iron
      copperCuPpm: 26,
      leadPbPpm: 18,
      aluminumAlPpm: 24,
      chromiumCrPpm: 8,
    },
    contaminants: {
      siliconSiPpm: 29, // Dirt ingress through air intake boot
      fuelDilutionPercent: 1.8,
      sootPercentage: 1.4,
      coolantGlycolDetected: false,
      viscosityAt100CCst: 12.8,
      totalBaseNumberTbn: 4.8, // Acid reserve depleted
    },
    severity: 'CAUTION_MONITOR_WEAR',
    chiefTribologistDiagnosis: 'High silicon indicates atmospheric dust bypass past air filter clamp. Elevated iron wear and depleted TBN reserve. Immediate oil drain and air filter replacement recommended.',
    actionRequired: 'SCHEDULE_OIL_AND_FILTER_CHANGE',
    labTechnicianName: 'S. Koteswara Rao (Senior Tribologist)',
  },
];

export class FluidAnalysisService {
  /**
   * Evaluates oil sample severity
   */
  public static evaluateSample(
    iron: number,
    lead: number,
    silicon: number,
    glycol: boolean,
    tbn: number
  ): OilSampleSeverity {
    if (iron > 100 || lead > 30 || glycol || tbn < 4.0) {
      return 'CRITICAL_IMMEDIATE_DRAIN_REQUIRED';
    }
    if (iron > 75 || lead > 16 || silicon > 25 || tbn < 5.5) {
      return 'CAUTION_MONITOR_WEAR';
    }
    return 'NORMAL_SUITABLE_FOR_SERVICE';
  }
}
