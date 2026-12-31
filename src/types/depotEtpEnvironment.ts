export type EffluentComplianceStatus = 'WITHIN_CPCB_NORMS' | 'CAUTION_BORDERLINE' | 'EXCEEDED_POLLUTION_VIOLATION';

export type WasteSludgeCategory = 'FUEL_INTERCEPTOR_OILY_SLUDGE' | 'ETP_CHEMICAL_SEDIMENT' | 'USED_SOLVENT_RAGS';

export interface DepotEtpWaterQualityTelemetry {
  readingId: string;
  depotLocation: 'HYDERABAD_CENTRAL_DEPOT' | 'VIJAYAWADA_DEPOT_2';
  effluentSamplePoint: 'BUS_WASH_GANTRY_DRAIN' | 'OIL_WATER_SEPARATOR_OUTLET' | 'FINAL_TREATED_RECYCLE_TANK';
  phLevel: number; // 6.5 - 8.5
  totalSuspendedSolidsTssMgL: number; // <= 100
  biochemicalOxygenDemandBodMgL: number; // <= 30
  chemicalOxygenDemandCodMgL: number; // <= 250
  oilAndGreaseMgL: number; // <= 10
  turbidityNtu: number;
  dailyWaterRecycledLitres: number;
  status: EffluentComplianceStatus;
  testedByTechnician: string;
  testedTimestamp: string;
}

export interface HazardousSludgeMovementManifest {
  manifestForm10Number: string; // e.g. HAZ-CPCB-2026-904
  depotLocation: string;
  wasteCategory: WasteSludgeCategory;
  quantityMetricTonnes: number;
  hazardousWasteCarrierVehicle: string;
  authorizedTreatmentTsdfFacility: string; // e.g. Ramky TSDF Dindigul
  tsdfClearanceApprovalNumber: string;
  manifestIssueDate: string;
  dispatchStatus: 'LOADED_AWAITING_ESCORT' | 'EN_ROUTE_TO_TSDF' | 'SAFELY_INCINERATED_DISPOSED';
}
