export type KarolinskaSleepinessScore = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type FatigueRiskTier = 
  | 'LOW_RISK_ALERT'
  | 'MODERATE_MONITOR_REQUIRED'
  | 'HIGH_FATIGUE_IMMINENT'
  | 'CRITICAL_STAND_DOWN_MANDATORY';

export interface DriverBioTelemetry {
  driverId: string;
  driverName: string;
  employeeCode: string;
  currentTripId?: string;
  busVehicleNumber?: string;
  dutyHoursToday: number;
  continuousDrivingHours: number;
  hoursSinceLastContinuousRest: number;
  recordedSleepLast24h: number; // in hours
  sleepDebtHours: number;
  kssScore: KarolinskaSleepinessScore;
  perclosPercent: number; // percentage of eye closure, e.g. 8.4%
  microsleepEventsDetectedToday: number;
  isInWoclWindow: boolean; // Window of Circadian Low (02:00 - 06:00)
  heartRateBpm: number;
  fatigueRiskLevel: FatigueRiskTier;
  lastAssessedTime: string;
}

export interface ReliefDriverStandbyPool {
  reliefId: string;
  driverName: string;
  employeeCode: string;
  stationHub: 'SURYAPET_MIDWAY_HUB' | 'KODAD_BORDER_DEPOT' | 'HYDERABAD_MGBS' | 'VIJAYAWADA_PNBS';
  restHoursCompleted: number;
  isFitForDuty: boolean;
  mobileNumber: string;
  standbyStatus: 'READY_IMMEDIATE_DISPATCH' | 'ASSIGNED_TO_RELIEF' | 'ON_MANDATORY_REST';
}

export interface FatigueReliefDispatchOrder {
  id: string;
  dispatchOrderNumber: string;
  originalDriverName: string;
  reliefDriverName: string;
  busVehicleNumber: string;
  interchangeLocation: string;
  reasonForRelief: string;
  originalDriverKss: KarolinskaSleepinessScore;
  orderTimestamp: string;
  status: 'DISPATCH_TRANSMITTED' | 'CREW_SWAP_COMPLETED' | 'CANCELLED';
}
