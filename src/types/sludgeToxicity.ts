export type SludgeToxicityClassification = 
  | 'NON_HAZARDOUS_COMPLIANT_LANDFILL'
  | 'HAZARDOUS_TSDF_SECURE_LANDFILL_MANDATORY'
  | 'CRITICAL_HIGH_LEACHATE_CONTAINMENT';

export interface HeavyMetalsAssayMgKg {
  leadPbMgKg: number; // Limit <= 50 mg/kg
  cadmiumCdMgKg: number; // Limit <= 5 mg/kg
  chromiumCrMgKg: number; // Limit <= 50 mg/kg
  nickelNiMgKg: number; // Limit <= 50 mg/kg
  zincZnMgKg: number; // Limit <= 200 mg/kg
}

export interface SludgeToxicityAssayReport {
  assayReportId: string; // e.g. SLG-TOX-2026-0810
  depotFacilityLocation: string; // Hyderabad MGBS Central Wash Plant
  sludgeBatchNumber: string;
  samplingDate: string;
  moistureContentPercent: number; // e.g. 24% (filter press cake)
  totalPetroleumHydrocarbonsTphMgKg: number; // <= 1000 mg/kg
  heavyMetals: HeavyMetalsAssayMgKg;
  leachateToxicityCharacteristicTclpStatus: 'PASSED_WITHIN_CPCB_LIMITS' | 'EXCEEDED_LEACHATE_LIMIT';
  classification: SludgeToxicityClassification;
  certifiedEnvironmentalChemist: string;
  tsdfDisposalManifestForm10Number?: string;
  disposalConsignmentTonnage: number;
}
