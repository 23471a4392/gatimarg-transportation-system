export type WashPackageType = 
  | 'EXPRESS_EXTERIOR_BRUSH' 
  | 'CHASSIS_UNDERBODY_FOAM' 
  | 'CABIN_ANTIMICROBIAL_FOG' 
  | 'BIO_TOILET_DUMP_FLUSH' 
  | 'COMPLETE_MASTER_DETAIL';

export interface WashPlantTelemetry {
  waterTankLevelLiters: number;
  pumpPressureBar: number; // 100 to 140 Bar
  detergentLevelPercent: number;
  etpGreywaterRecycledPercent: number; // e.g. 85%
  coachesWashedToday: number;
  plantOperatingStatus: 'READY_ONLINE' | 'WASH_CYCLE_ACTIVE' | 'MAINTENANCE_REQUIRED';
}

export interface WashSanitizationRecord {
  id: string;
  washCode: string; // e.g. WSH-2026-9901
  busVehicleNumber: string;
  packageType: WashPackageType;
  technicianName: string;
  waterUsedLiters: number;
  recycledWaterLiters: number;
  antimicrobialChemical: string;
  bioToiletEvacuated: boolean;
  cleanlinessScore: number; // 1 to 5 stars
  certificateNumber: string;
  timestamp: string;
}
