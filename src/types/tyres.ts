export type WheelPosition = 
  | 'FRONT_LEFT_STEER' 
  | 'FRONT_RIGHT_STEER' 
  | 'REAR_LEFT_OUTER_DRIVE' 
  | 'REAR_LEFT_INNER_DRIVE' 
  | 'REAR_RIGHT_INNER_DRIVE' 
  | 'REAR_RIGHT_OUTER_DRIVE' 
  | 'TAG_LEFT_AXLE' 
  | 'TAG_RIGHT_AXLE' 
  | 'SPARE_STEPNEY' 
  | 'DEPOT_YARD_UNASSIGNED';

export type RetreadStage = 
  | 'ORIGINAL_FACTORY_NEW' 
  | 'RETREAD_STAGE_1_COLD_PROCURED' 
  | 'RETREAD_STAGE_2_COLD_PROCURED' 
  | 'SCRAP_STRUCTURAL_FAILURE' 
  | 'SCRAP_MAX_TREAD_REACHED';

export interface TyreAsset {
  id: string;
  serialNumber: string; // e.g. MICH-XMULTI-98124
  brand: 'Michelin' | 'Bridgestone' | 'Apollo' | 'MRF' | 'JK Tyre';
  modelPattern: string;
  sizeSpecification: '295/80 R22.5' | '315/80 R22.5';
  mountedBusId?: string;
  mountedBusNumber?: string;
  currentWheelPosition: WheelPosition;
  currentTreadDepthMm: number; // Original: 16.0mm, Scrap threshold: 2.0mm
  initialTreadDepthMm: number;
  currentPressurePsi: number; // Target: 120 PSI
  recommendedPressurePsi: number;
  totalKmRun: number;
  currentCycleKmRun: number;
  retreadStage: RetreadStage;
  purchaseCostInr: number;
  retreadingCumulativeCostInr: number;
  costPerKmInr: number; // Total cost / total km run
  isWearCritical: boolean;
  isPressureAbnormal: boolean;
  mountedDate?: string;
}

export interface TyreInspectionLog {
  id: string;
  tyreSerialNumber: string;
  busNumber: string;
  wheelPosition: WheelPosition;
  inspectionDate: string;
  inspectingTechnician: string;
  measuredOuterRibMm: number;
  measuredCenterRibMm: number;
  measuredInnerRibMm: number;
  averageTreadMm: number;
  measuredPressurePsi: number;
  wearPattern: 
    | 'UNIFORM_NORMAL' 
    | 'ONE_SIDED_CAMBER_WEAR' 
    | 'SHOULDER_UNDERINFLATION' 
    | 'CENTER_OVERINFLATION' 
    | 'FEATHER_EDGE_TOE_IN' 
    | 'HEEL_AND_TOE_DRIVE';
  actionTaken: 
    | 'CLEARED_FOR_HIGHWAY' 
    | 'PRESSURE_TOPUP' 
    | 'AXLE_ROTATION_RECOMMENDED' 
    | 'DEMOUNT_FOR_RETREADING' 
    | 'CONDEMNED_TO_SCRAP';
  remarks?: string;
}
