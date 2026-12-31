export type BacTestStatus = 'ZERO_TOLERANCE_PASSED' | 'ALCOHOL_DETECTED_LOCKED_OUT';
export type VitalsFitness = 'FIT_FOR_DUTY' | 'REST_RECOMMENDED' | 'GROUNDED_MEDICAL_EXAM';

export interface BacTestRecord {
  id: string;
  testCode: string; // e.g. BAC-2026-9901
  driverId: string;
  driverName: string;
  busVehicleNumber: string;
  tripCode: string;
  bacReadingPercent: number; // 0.000
  testStatus: BacTestStatus;
  deviceSerialNumber: string;
  biometricPhotoVerified: boolean;
  gatePassIssued: boolean;
  timestamp: string;
}

export interface DriverVitalsRecord {
  id: string;
  driverId: string;
  driverName: string;
  systolicBp: number; // e.g. 122
  diastolicBp: number; // e.g. 82
  pulseBpm: number;
  bloodSugarRandomMgDl: number;
  visualAcuityRight: string; // e.g. 6/6
  visualAcuityLeft: string; // e.g. 6/6
  fitnessStatus: VitalsFitness;
  medicOfficerName: string;
  testedTimestamp: string;
}

export interface DriverDutyClock {
  driverId: string;
  driverName: string;
  assignedTripCode: string;
  shiftStartTimestamp: string;
  continuousDrivingHours: number;
  maxPermissibleShiftHours: number; // 8.0
  restBreaksTakenMinutes: number;
  requiresCoDriverRelief: boolean;
}
