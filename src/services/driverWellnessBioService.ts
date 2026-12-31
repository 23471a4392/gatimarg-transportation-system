import {
  DriverBiometricKioskSession,
  DriverBiometricVitals,
  DriverCircadianFitnessStatus,
} from '../types/driverWellnessBio';

export const INITIAL_KIOSK_SESSIONS: DriverBiometricKioskSession[] = [
  {
    sessionId: 'BIO-KSK-2026-0810',
    driverId: 'drv-01',
    driverName: 'R. Anjaneyulu',
    employeeBadgeNumber: 'EMP-CAP-402',
    assignedTripCode: 'HYD-VJA-EXP-01',
    depotKioskLocation: 'Hyderabad MGBS Crew Wellness Kiosk 1',
    vitals: {
      restingHeartRateBpm: 68,
      heartRateVariabilityHrvMs: 62, // Excellent parasympathetic tone
      sleepDurationHoursLast24h: 7.8,
      systolicBp: 122,
      diastolicBp: 78,
      spo2OxygenPercent: 99,
      bodyTemperatureCelsius: 36.6,
    },
    fitnessStatus: 'FIT_FOR_HIGHWAY_DISPATCH',
    medicalOfficerNotes: 'Driver vitals, deep sleep metrics and autonomic nervous tone are optimal. Cleared for long-haul night sector.',
    gatePassAuthorizationHash: 'SHA256-AUTH-99120488-PASS',
    sessionTimestamp: '2026-09-03 21:10 IST',
  },
  {
    sessionId: 'BIO-KSK-2026-0811',
    driverId: 'drv-02',
    driverName: 'S. Narsing Rao',
    employeeBadgeNumber: 'EMP-CAP-511',
    assignedTripCode: 'HYD-VJA-EXP-03',
    depotKioskLocation: 'Hyderabad MGBS Crew Wellness Kiosk 2',
    vitals: {
      restingHeartRateBpm: 94, // Tachycardia
      heartRateVariabilityHrvMs: 31, // Depleted HRV
      sleepDurationHoursLast24h: 5.2, // Sleep deficit
      systolicBp: 148,
      diastolicBp: 92,
      spo2OxygenPercent: 97,
      bodyTemperatureCelsius: 36.8,
    },
    fitnessStatus: 'HIGH_FATIGUE_DUTY_DISQUALIFIED',
    medicalOfficerNotes: 'Severe circadian sleep deficit (<6h) with depressed HRV (31 ms). High risk of micro-sleep. Relieved from duty and sent to crew air-conditioned rest dorm.',
    reliefCaptainAssigned: 'K. Venkataiah (EMP-CAP-9918)',
    gatePassAuthorizationHash: 'SHA256-DENY-33109211-FLAG',
    sessionTimestamp: '2026-09-03 21:40 IST',
  },
];

export class DriverWellnessBioService {
  /**
   * Evaluates driver circadian fitness
   */
  public static evaluateFitness(
    sleepHours: number,
    hrvMs: number,
    heartRate: number,
    systolic: number
  ): DriverCircadianFitnessStatus {
    if (sleepHours < 6.0 || hrvMs < 35 || heartRate > 95 || systolic > 155) {
      return 'HIGH_FATIGUE_DUTY_DISQUALIFIED';
    }
    if (sleepHours < 7.0 || hrvMs < 48 || heartRate > 85) {
      return 'BORDERLINE_HRV_CAUTION';
    }
    return 'FIT_FOR_HIGHWAY_DISPATCH';
  }
}
