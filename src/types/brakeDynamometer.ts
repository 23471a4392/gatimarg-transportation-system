export type BrakeTestVerdict = 'ROADWORTHY_PASS' | 'RECALIBRATE_IMBALANCE' | 'GROUND_CRITICAL_BRAKE_FAIL';

export interface BrakeDynamometerTest {
  testId: string;
  busVehicleNumber: string;
  axleLabel: string;
  leftBrakeForceKn: number;
  rightBrakeForceKn: number;
  imbalancePercent: number;
  airPressureBar: number;
  absSensorHealthy: boolean;
  slackAdjusterClearanceMm: number;
  verdict: BrakeTestVerdict;
  inspectorName: string;
  testedAt: string;
}
