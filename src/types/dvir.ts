export type DvirCategory = 
  | 'TYRES_WHEELS' 
  | 'ENGINE_FLUIDS_DEF' 
  | 'LIGHTS_SIGNALS' 
  | 'CABIN_EMERGENCY_SAFETY' 
  | 'BRAKES_STEERING';

export type DefectSeverity = 'NO_DEFECT' | 'MINOR_MONITOR' | 'CRITICAL_GROUND_BUS';

export interface DvirInspectionCheck {
  id: string;
  category: DvirCategory;
  name: string;
  passed: boolean;
  severity: DefectSeverity;
  notes?: string;
}

export interface DvirReport {
  id: string;
  reportNumber: string; // e.g. DVIR-2026-9812
  busVehicleNumber: string;
  driverId: string;
  driverName: string;
  inspectionType: 'PRE_TRIP_DISPATCH' | 'POST_TRIP_RETURN';
  odometerKm: number;
  fuelGaugePercent: number;
  defGaugePercent: number;
  airPressureBar: number;
  overallStatus: 'SAFE_FOR_OPERATION' | 'DEFECT_PENDING_MECHANIC' | 'MECHANIC_CLEARED';
  criticalDefectsCount: number;
  checks: DvirInspectionCheck[];
  timestamp: string;
  mechanicSignoffName?: string;
  mechanicNotes?: string;
}

export interface ShiftHandoverLog {
  id: string;
  handoverCode: string; // SHIFT-2026-0814
  busVehicleNumber: string;
  outgoingDriverName: string;
  incomingDriverName: string;
  startOdometerKm: number;
  endOdometerKm: number;
  distanceCoveredKm: number;
  fuelConsumedLitres: number;
  tollPassageCount: number;
  cashEnrouteInr: number;
  handoverRemarks: string;
  timestamp: string;
}
