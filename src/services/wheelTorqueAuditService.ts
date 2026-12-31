import {
  WheelSafetyAuditSheet,
  WheelTorqueMeasurement,
  WheelAuditComplianceStatus,
} from '../types/wheelTorqueAudit';

export const INITIAL_WHEEL_AUDITS: WheelSafetyAuditSheet[] = [
  {
    auditSheetId: 'WHL-AUD-2026-0810',
    busVehicleNumber: 'TS 09 UA 7788',
    odometerReadingKm: 142800,
    torqueWrenchCalibrationId: 'TORQ-SNAPON-650-CAL03',
    wheelPositionsAudited: [
      {
        position: 'FRONT_AXLE_LEFT_STEER',
        measuredTorqueNm: 625,
        studsCount: 10,
        looseIndicatorsAligned: true,
        hubTemperatureCelsius: 44,
      },
      {
        position: 'FRONT_AXLE_RIGHT_STEER',
        measuredTorqueNm: 618,
        studsCount: 10,
        looseIndicatorsAligned: true,
        hubTemperatureCelsius: 43,
      },
      {
        position: 'DRIVE_AXLE_LEFT_DUAL_OUTER',
        measuredTorqueNm: 630,
        studsCount: 10,
        looseIndicatorsAligned: true,
        hubTemperatureCelsius: 48,
      },
      {
        position: 'DRIVE_AXLE_RIGHT_DUAL_OUTER',
        measuredTorqueNm: 622,
        studsCount: 10,
        looseIndicatorsAligned: true,
        hubTemperatureCelsius: 47,
      },
    ],
    averageTorqueNm: 623.75,
    ultrasonicHubNdtStatus: 'PASSED_NO_FLAWS',
    axleLaserThrustAngleDegrees: 0.04,
    overallStatus: 'FULLY_CALIBRATED_SAFE',
    masterTyreMechanicName: 'G. Yadaiah (Senior Wheel Specialist)',
    auditTimestamp: '2026-09-03 08:30 IST',
  },
  {
    auditSheetId: 'WHL-AUD-2026-0811',
    busVehicleNumber: 'TS 08 UB 9900',
    odometerReadingKm: 198400,
    torqueWrenchCalibrationId: 'TORQ-SNAPON-650-CAL03',
    wheelPositionsAudited: [
      {
        position: 'FRONT_AXLE_LEFT_STEER',
        measuredTorqueNm: 565, // Under-torqued
        studsCount: 10,
        looseIndicatorsAligned: false,
        hubTemperatureCelsius: 52,
      },
      {
        position: 'FRONT_AXLE_RIGHT_STEER',
        measuredTorqueNm: 610,
        studsCount: 10,
        looseIndicatorsAligned: true,
        hubTemperatureCelsius: 45,
      },
    ],
    averageTorqueNm: 587.5,
    ultrasonicHubNdtStatus: 'PASSED_NO_FLAWS',
    axleLaserThrustAngleDegrees: 0.12,
    overallStatus: 'RETORQUE_REQUIRED',
    masterTyreMechanicName: 'G. Yadaiah (Senior Wheel Specialist)',
    auditTimestamp: '2026-09-02 16:15 IST',
  },
];

export class WheelTorqueAuditService {
  /**
   * Evaluates compliance of torque readings
   */
  public static evaluateTorque(measuredNm: number, ndtFlaw: boolean): WheelAuditComplianceStatus {
    if (ndtFlaw) return 'NDT_CRACK_QUARANTINE';
    if (measuredNm < 600 || measuredNm > 650) return 'RETORQUE_REQUIRED';
    return 'FULLY_CALIBRATED_SAFE';
  }
}
