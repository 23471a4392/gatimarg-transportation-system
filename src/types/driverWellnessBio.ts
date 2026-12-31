export type DriverCircadianFitnessStatus = 
  | 'FIT_FOR_HIGHWAY_DISPATCH'
  | 'BORDERLINE_HRV_CAUTION'
  | 'HIGH_FATIGUE_DUTY_DISQUALIFIED';

export interface DriverBiometricVitals {
  restingHeartRateBpm: number;
  heartRateVariabilityHrvMs: number; // SDNN ms (> 50 ms ideal)
  sleepDurationHoursLast24h: number; // >= 7.0 hours
  systolicBp: number;
  diastolicBp: number;
  spo2OxygenPercent: number;
  bodyTemperatureCelsius: number;
}

export interface DriverBiometricKioskSession {
  sessionId: string; // e.g. BIO-KSK-2026-0810
  driverId: string;
  driverName: string;
  employeeBadgeNumber: string;
  assignedTripCode: string;
  depotKioskLocation: string; // Hyderabad MGBS Crew Wellness Kiosk
  vitals: DriverBiometricVitals;
  fitnessStatus: DriverCircadianFitnessStatus;
  medicalOfficerNotes: string;
  reliefCaptainAssigned?: string;
  gatePassAuthorizationHash: string;
  sessionTimestamp: string;
}
