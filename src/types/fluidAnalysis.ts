export type OilSampleSeverity = 'NORMAL_SUITABLE_FOR_SERVICE' | 'CAUTION_MONITOR_WEAR' | 'CRITICAL_IMMEDIATE_DRAIN_REQUIRED';

export type LubricantFluidType = 
  | 'ENGINE_CRANKCASE_15W40_CK4'
  | 'I_SHIFT_AUTOMATED_TRANSMISSION_FLUID'
  | 'REAR_DIFFERENTIAL_HYPOID_85W140'
  | 'COOLANT_OAT_EXTENDED_LIFE';

export interface WearMetalsSpectrometryPpm {
  ironFePpm: number; // <= 80 ppm
  copperCuPpm: number; // <= 25 ppm (brass bush/cooler)
  leadPbPpm: number; // <= 20 ppm (crank bearings)
  aluminumAlPpm: number; // <= 30 ppm (piston skirt)
  chromiumCrPpm: number; // <= 10 ppm (piston rings)
}

export interface OilContaminantsAndPhysicals {
  siliconSiPpm: number; // <= 25 ppm (air filter dust)
  fuelDilutionPercent: number; // <= 2.5%
  sootPercentage: number; // <= 2.0%
  coolantGlycolDetected: boolean;
  viscosityAt100CCst: number; // 12.5 - 16.3 cSt
  totalBaseNumberTbn: number; // >= 5.0 mg KOH/g
}

export interface DepotFluidAnalysisReport {
  sampleReportId: string; // e.g. OIL-LAB-2026-9041
  busVehicleNumber: string;
  engineMakeModel: string;
  fluidType: LubricantFluidType;
  oilHoursOrKmRun: number; // e.g. 38,500 KM on oil
  sampleDate: string;
  wearMetals: WearMetalsSpectrometryPpm;
  contaminants: OilContaminantsAndPhysicals;
  severity: OilSampleSeverity;
  chiefTribologistDiagnosis: string;
  actionRequired: 'CONTINUE_IN_SERVICE' | 'SCHEDULE_OIL_AND_FILTER_CHANGE' | 'INSPECT_TURBO_AND_BEARINGS';
  labTechnicianName: string;
}
