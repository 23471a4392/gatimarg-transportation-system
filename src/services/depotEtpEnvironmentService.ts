import {
  DepotEtpWaterQualityTelemetry,
  HazardousSludgeMovementManifest,
  EffluentComplianceStatus,
  WasteSludgeCategory,
} from '../types/depotEtpEnvironment';

export const INITIAL_ETP_READINGS: DepotEtpWaterQualityTelemetry[] = [
  {
    readingId: 'etp-rd-01',
    depotLocation: 'HYDERABAD_CENTRAL_DEPOT',
    effluentSamplePoint: 'FINAL_TREATED_RECYCLE_TANK',
    phLevel: 7.35,
    totalSuspendedSolidsTssMgL: 42.0, // Norm <= 100
    biochemicalOxygenDemandBodMgL: 14.5, // Norm <= 30
    chemicalOxygenDemandCodMgL: 112.0, // Norm <= 250
    oilAndGreaseMgL: 3.2, // Norm <= 10
    turbidityNtu: 8.4,
    dailyWaterRecycledLitres: 34500, // 34.5k litres reused for washing
    status: 'WITHIN_CPCB_NORMS',
    testedByTechnician: 'K. Somasekhar (Env Chemist)',
    testedTimestamp: '2026-09-03 11:30 IST',
  },
  {
    readingId: 'etp-rd-02',
    depotLocation: 'HYDERABAD_CENTRAL_DEPOT',
    effluentSamplePoint: 'OIL_WATER_SEPARATOR_OUTLET',
    phLevel: 7.10,
    totalSuspendedSolidsTssMgL: 88.0,
    biochemicalOxygenDemandBodMgL: 28.0,
    chemicalOxygenDemandCodMgL: 210.0,
    oilAndGreaseMgL: 8.9,
    turbidityNtu: 18.0,
    dailyWaterRecycledLitres: 0,
    status: 'CAUTION_BORDERLINE',
    testedByTechnician: 'K. Somasekhar (Env Chemist)',
    testedTimestamp: '2026-09-03 08:15 IST',
  },
  {
    readingId: 'etp-rd-03',
    depotLocation: 'VIJAYAWADA_DEPOT_2',
    effluentSamplePoint: 'FINAL_TREATED_RECYCLE_TANK',
    phLevel: 7.42,
    totalSuspendedSolidsTssMgL: 38.5,
    biochemicalOxygenDemandBodMgL: 12.0,
    chemicalOxygenDemandCodMgL: 98.0,
    oilAndGreaseMgL: 2.8,
    turbidityNtu: 6.5,
    dailyWaterRecycledLitres: 22000,
    status: 'WITHIN_CPCB_NORMS',
    testedByTechnician: 'B. Jagannadham',
    testedTimestamp: '2026-09-03 10:00 IST',
  },
];

export const INITIAL_SLUDGE_MANIFESTS: HazardousSludgeMovementManifest[] = [
  {
    manifestForm10Number: 'HAZ-FORM10-TS-2026-0881',
    depotLocation: 'Hyderabad Central Maintenance Depot',
    wasteCategory: 'FUEL_INTERCEPTOR_OILY_SLUDGE',
    quantityMetricTonnes: 3.4,
    hazardousWasteCarrierVehicle: 'TS 07 UA 9104 (GPS Tracked Tanker)',
    authorizedTreatmentTsdfFacility: 'Hyderabad Waste Management Project (Ramky TSDF Dundigal)',
    tsdfClearanceApprovalNumber: 'TSPCB/HW-DNDGL/2025/4412',
    manifestIssueDate: '2026-09-01',
    dispatchStatus: 'SAFELY_INCINERATED_DISPOSED',
  },
];

export class DepotEtpEnvironmentService {
  /**
   * Evaluates sample against CPCB discharge standards
   */
  public static evaluateSample(
    ph: number,
    tss: number,
    bod: number,
    cod: number,
    og: number
  ): EffluentComplianceStatus {
    if (ph < 6.0 || ph > 9.0 || tss > 100 || bod > 30 || cod > 250 || og > 10) {
      return 'EXCEEDED_POLLUTION_VIOLATION';
    }
    if (ph < 6.5 || ph > 8.5 || tss > 80 || bod > 25 || cod > 200 || og > 8) {
      return 'CAUTION_BORDERLINE';
    }
    return 'WITHIN_CPCB_NORMS';
  }
}
