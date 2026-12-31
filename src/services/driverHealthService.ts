import { BacTestRecord, DriverVitalsRecord, DriverDutyClock } from '../types/driverHealth';

export const INITIAL_BAC_TESTS: BacTestRecord[] = [
  {
    id: 'bac-1',
    testCode: 'BAC-2026-0810',
    driverId: 'usr-drv-1',
    driverName: 'R. K. Verma',
    busVehicleNumber: 'TS 09 UA 7788',
    tripCode: 'GM-HYD-VJA-01',
    bacReadingPercent: 0.0,
    testStatus: 'ZERO_TOLERANCE_PASSED',
    deviceSerialNumber: 'DRAGER-ALCO-7510-HYD',
    biometricPhotoVerified: true,
    gatePassIssued: true,
    timestamp: '2026-09-03 14:10 IST',
  },
  {
    id: 'bac-2',
    testCode: 'BAC-2026-0811',
    driverId: 'usr-drv-2',
    driverName: 'S. N. Reddy',
    busVehicleNumber: 'TS 08 UB 9900',
    tripCode: 'GM-HYD-VJA-02',
    bacReadingPercent: 0.0,
    testStatus: 'ZERO_TOLERANCE_PASSED',
    deviceSerialNumber: 'DRAGER-ALCO-7510-HYD',
    biometricPhotoVerified: true,
    gatePassIssued: true,
    timestamp: '2026-09-03 14:35 IST',
  },
];

export const INITIAL_VITALS_LOG: DriverVitalsRecord[] = [
  {
    id: 'vit-1',
    driverId: 'usr-drv-1',
    driverName: 'R. K. Verma',
    systolicBp: 122,
    diastolicBp: 82,
    pulseBpm: 72,
    bloodSugarRandomMgDl: 110,
    visualAcuityRight: '6/6',
    visualAcuityLeft: '6/6',
    fitnessStatus: 'FIT_FOR_DUTY',
    medicOfficerName: 'Dr. P. V. Ramana (Depot Medical Officer)',
    testedTimestamp: '2026-09-03 14:00 IST',
  },
];

export const INITIAL_DUTY_CLOCKS: DriverDutyClock[] = [
  {
    driverId: 'usr-drv-1',
    driverName: 'R. K. Verma',
    assignedTripCode: 'GM-HYD-VJA-01',
    shiftStartTimestamp: '2026-09-03 14:00 IST',
    continuousDrivingHours: 2.5,
    maxPermissibleShiftHours: 8.0,
    restBreaksTakenMinutes: 30,
    requiresCoDriverRelief: false,
  },
];

export class DriverHealthService {
  /**
   * Evaluates BAC reading with Zero-Tolerance mandate
   */
  public static evaluateBac(reading: number): {
    passed: boolean;
    status: BacTestRecord['testStatus'];
    message: string;
  } {
    if (reading === 0.0) {
      return {
        passed: true,
        status: 'ZERO_TOLERANCE_PASSED',
        message: 'BAC 0.000% - Clean reading. Departure Gate Pass Authorized.',
      };
    }
    return {
      passed: false,
      status: 'ALCOHOL_DETECTED_LOCKED_OUT',
      message: `Alcohol detected (${reading}% BAC). Vehicle ignition locked. Driver immediately removed from duty.`,
    };
  }

  /**
   * Assesses blood pressure cardiovascular fitness
   */
  public static evaluateBloodPressure(sys: number, dia: number): {
    fitness: DriverVitalsRecord['fitnessStatus'];
    notes: string;
  } {
    if (sys > 155 || dia > 95) {
      return {
        fitness: 'GROUNDED_MEDICAL_EXAM',
        notes: `Hypertension reading (${sys}/${dia} mmHg). Driver grounded for medical rest and physician review.`,
      };
    }
    if (sys > 138 || dia > 88) {
      return {
        fitness: 'REST_RECOMMENDED',
        notes: `Pre-hypertension reading (${sys}/${dia} mmHg). Hydration and 15-min rest advised before departure.`,
      };
    }
    return {
      fitness: 'FIT_FOR_DUTY',
      notes: `Vitals within optimal range (${sys}/${dia} mmHg). Cleared for interstate highway operations.`,
    };
  }
}
