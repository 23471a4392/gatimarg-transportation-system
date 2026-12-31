import {
  SludgeToxicityAssayReport,
  HeavyMetalsAssayMgKg,
  SludgeToxicityClassification,
} from '../types/sludgeToxicity';

export const INITIAL_SLUDGE_REPORTS: SludgeToxicityAssayReport[] = [
  {
    assayReportId: 'SLG-TOX-2026-0810',
    depotFacilityLocation: 'Hyderabad Central Maintenance Depot & Automated Wash Plant',
    sludgeBatchNumber: 'BATCH-FILTERPRESS-2026-38',
    samplingDate: '2026-09-02',
    moistureContentPercent: 22.5,
    totalPetroleumHydrocarbonsTphMgKg: 640, // Below 1000 mg/kg
    heavyMetals: {
      leadPbMgKg: 18.2, // Below 50
      cadmiumCdMgKg: 1.4, // Below 5
      chromiumCrMgKg: 22.0, // Below 50
      nickelNiMgKg: 14.5,
      zincZnMgKg: 112.0,
    },
    leachateToxicityCharacteristicTclpStatus: 'PASSED_WITHIN_CPCB_LIMITS',
    classification: 'HAZARDOUS_TSDF_SECURE_LANDFILL_MANDATORY',
    certifiedEnvironmentalChemist: 'Dr. T. Sudhakar (CPCB Accredited Lab)',
    tsdfDisposalManifestForm10Number: 'TGPCB-HW-FORM10-99014',
    disposalConsignmentTonnage: 4.8,
  },
  {
    assayReportId: 'SLG-TOX-2026-0811',
    depotFacilityLocation: 'Vijayawada Regional Depot 2 (Autonagar)',
    sludgeBatchNumber: 'BATCH-FILTERPRESS-2026-39',
    samplingDate: '2026-09-03',
    moistureContentPercent: 26.0,
    totalPetroleumHydrocarbonsTphMgKg: 420,
    heavyMetals: {
      leadPbMgKg: 12.0,
      cadmiumCdMgKg: 0.8,
      chromiumCrMgKg: 15.4,
      nickelNiMgKg: 9.8,
      zincZnMgKg: 85.0,
    },
    leachateToxicityCharacteristicTclpStatus: 'PASSED_WITHIN_CPCB_LIMITS',
    classification: 'HAZARDOUS_TSDF_SECURE_LANDFILL_MANDATORY',
    certifiedEnvironmentalChemist: 'Dr. T. Sudhakar (CPCB Accredited Lab)',
    tsdfDisposalManifestForm10Number: 'APPCB-HW-FORM10-44102',
    disposalConsignmentTonnage: 3.2,
  },
];

export class SludgeToxicityService {
  /**
   * Evaluates sludge toxicity under CPCB norms
   */
  public static evaluateSludge(tph: number, lead: number, cadmium: number): SludgeToxicityClassification {
    if (tph > 1500 || lead > 60 || cadmium > 8) {
      return 'CRITICAL_HIGH_LEACHATE_CONTAINMENT';
    }
    if (tph > 300 || lead > 10 || cadmium > 0.5) {
      return 'HAZARDOUS_TSDF_SECURE_LANDFILL_MANDATORY';
    }
    return 'NON_HAZARDOUS_COMPLIANT_LANDFILL';
  }
}
