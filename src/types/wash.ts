export type WashCategory = 
  | 'FULL_EXTERIOR_GANTRY_WASH' 
  | 'UNDERBODY_CHASSIS_DEGREASING' 
  | 'INTERIOR_VACUUM_OZONE_STERILIZATION' 
  | 'SLEEPER_LINEN_CHANGE_STEAM_DETAIL';

export type WashTaskStatus = 
  | 'QUEUED_STAGING_YARD' 
  | 'IN_PROGRESS_ACTIVE_CYCLE' 
  | 'QUALITY_INSPECTION_PASSED' 
  | 'REJECTED_FOR_RE_CLEAN';

export interface WashBayTask {
  id: string;
  jobCardNumber: string; // e.g. WSH-2026-9812
  busVehicleNumber: string;
  bayNumber: 'BAY_1_AUTOMATED_GANTRY' | 'BAY_2_UNDERBODY_PRESSURE_JET' | 'BAY_3_INTERIOR_OZONE_DETAILING';
  washCategory: WashCategory;
  supervisorName: string;
  cleaningOperator: string;
  recycledWaterLitres: number;
  freshWaterLitres: number;
  activeFoamConcentrateLitres: number;
  ozoneDisinfectionDone: boolean;
  pestInspectionDone: boolean;
  qualityRatingStars: number; // 1 to 5
  status: WashTaskStatus;
  startedAt: string;
  completedAt?: string;
  remarks?: string;
}

export interface LinenLaundryExchange {
  id: string;
  batchReference: string; // e.g. LND-2026-0814
  busVehicleNumber: string;
  laundryVendor: string;
  exchangeDate: string;
  blanketsIssuedFresh: number;
  blanketsReturnedSoiled: number;
  bedsheetsIssuedFresh: number;
  bedsheetsReturnedSoiled: number;
  pillowCoversIssuedFresh: number;
  pillowCoversReturnedSoiled: number;
  disposableHeadrestsReplaced: number;
  damagedRejectedCount: number;
  vendorCostInr: number;
  hygieneInspector: string;
}
