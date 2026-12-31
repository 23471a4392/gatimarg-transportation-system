import type { BrakeDynamometerTest, BrakeTestVerdict } from '../types/brakeDynamometer';

export const INITIAL_BRAKE_TESTS: BrakeDynamometerTest[] = [
  {
    testId: 'BRK-DYN-2026-01',
    busVehicleNumber: 'TS 09 UA 7788',
    axleLabel: 'Front Steer Axle',
    leftBrakeForceKn: 24.8,
    rightBrakeForceKn: 23.9,
    imbalancePercent: 3.6,
    airPressureBar: 8.6,
    absSensorHealthy: true,
    slackAdjusterClearanceMm: 1.4,
    verdict: 'ROADWORTHY_PASS',
    inspectorName: 'K. Balakrishna',
    testedAt: '2026-09-04 07:15 IST',
  },
  {
    testId: 'BRK-DYN-2026-02',
    busVehicleNumber: 'TS 08 UB 9900',
    axleLabel: 'Rear Drive Axle',
    leftBrakeForceKn: 29.5,
    rightBrakeForceKn: 21.8,
    imbalancePercent: 26.1,
    airPressureBar: 7.2,
    absSensorHealthy: true,
    slackAdjusterClearanceMm: 2.9,
    verdict: 'RECALIBRATE_IMBALANCE',
    inspectorName: 'K. Balakrishna',
    testedAt: '2026-09-04 08:00 IST',
  },
];

export class BrakeDynamometerService {
  public static computeImbalancePercent(leftKn: number, rightKn: number): number {
    const maxForce = Math.max(leftKn, rightKn);
    if (maxForce <= 0) return 0;
    return Math.round((Math.abs(leftKn - rightKn) / maxForce) * 1000) / 10;
  }

  public static evaluateVerdict(
    imbalancePct: number,
    airPressureBar: number,
    absHealthy: boolean
  ): BrakeTestVerdict {
    if (!absHealthy || airPressureBar < 6.5 || imbalancePct > 30) {
      return 'GROUND_CRITICAL_BRAKE_FAIL';
    }
    if (imbalancePct > 20 || airPressureBar < 7.8) {
      return 'RECALIBRATE_IMBALANCE';
    }
    return 'ROADWORTHY_PASS';
  }
}
