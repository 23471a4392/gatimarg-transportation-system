export type WheelPositionCode = 
  | 'FRONT_AXLE_LEFT_STEER'
  | 'FRONT_AXLE_RIGHT_STEER'
  | 'DRIVE_AXLE_LEFT_DUAL_OUTER'
  | 'DRIVE_AXLE_LEFT_DUAL_INNER'
  | 'DRIVE_AXLE_RIGHT_DUAL_OUTER'
  | 'DRIVE_AXLE_RIGHT_DUAL_INNER'
  | 'TAG_AXLE_LEFT'
  | 'TAG_AXLE_RIGHT';

export type WheelAuditComplianceStatus = 'FULLY_CALIBRATED_SAFE' | 'RETORQUE_REQUIRED' | 'NDT_CRACK_QUARANTINE';

export interface WheelTorqueMeasurement {
  position: WheelPositionCode;
  measuredTorqueNm: number; // Target: 620 Nm (Tolerance 600 - 650 Nm)
  studsCount: number; // 10 studs
  looseIndicatorsAligned: boolean;
  hubTemperatureCelsius: number;
}

export interface WheelSafetyAuditSheet {
  auditSheetId: string; // e.g. WHL-AUD-2026-901
  busVehicleNumber: string;
  odometerReadingKm: number;
  torqueWrenchCalibrationId: string; // e.g. TORQ-CAL-WRENCH-04 (Valid until 2027)
  wheelPositionsAudited: WheelTorqueMeasurement[];
  averageTorqueNm: number;
  ultrasonicHubNdtStatus: 'PASSED_NO_FLAWS' | 'SURFACE_MICRO_CRACK_DETECTED';
  axleLaserThrustAngleDegrees: number; // Max permissible <= 0.15 deg
  overallStatus: WheelAuditComplianceStatus;
  masterTyreMechanicName: string;
  auditTimestamp: string;
}
