export type SafetyIncidentType = 
  | 'harsh_braking'
  | 'rapid_acceleration'
  | 'overspeeding_governor_breach'
  | 'cornering_g_force_excess'
  | 'distracted_mobile_use'
  | 'fatigue_microsleep';

export interface PreTripBreathalyzerLog {
  id: string;
  testTimestamp: string;
  driverId: string;
  driverName: string;
  busNumber: string;
  deviceSerialNumber: string;
  bacReadingMgPer100Ml: number; // Must be 0.00 for commercial stage carriage
  faceVerificationMatchPercent: number;
  testResult: 'passed' | 'failed_alcohol_detected' | 'refusal' | 'device_tamper';
  gatePassAuthorized: boolean;
  supervisorName: string;
  deviceCalibrationExpiry: string;
}

export interface DrivingBehaviorIncident {
  id: string;
  timestamp: string;
  driverId: string;
  driverName: string;
  busNumber: string;
  tripCode: string;
  incidentType: SafetyIncidentType;
  speedKmph: number;
  speedLimitKmph: number;
  gForceRecorded: number;
  landmark: string;
  severity: 'minor' | 'moderate' | 'critical';
  reviewedBySafetyOfficer: boolean;
}

export interface DriverSafetyScorecard {
  driverId: string;
  driverName: string;
  badgeNumber: string;
  totalInterstateKm: number;
  overallSafetyScore: number; // 0 to 100
  harshBrakingCount: number;
  rapidAccelerationCount: number;
  speedBreachCount: number;
  corneringExcessCount: number;
  fuelEfficiencyKmpl: number;
  zeroDefectTripsCount: number;
  monthlySafetyBonusEligible: boolean;
  bonusAmountInr: number;
}
