import { TyreAsset, WheelPosition, RetreadStage } from '../types/tyres';

export class TyreManagementService {
  /**
   * Calculates projected remaining safe kilometers before statutory 2.0mm pull-point
   */
  public static calculateRemainingKm(currentTreadMm: number): number {
    const usableTreadMm = Math.max(0, currentTreadMm - 2.0);
    // Heavy commercial coaches achieve ~12,500 km per 1mm of radial tread
    return Math.round(usableTreadMm * 12500);
  }

  /**
   * Calculates lifetime Cost Per Kilometer (CPKM) in INR
   */
  public static calculateCpkm(tyre: TyreAsset): number {
    const totalInvested = tyre.purchaseCostInr + tyre.retreadingCumulativeCostInr;
    if (tyre.totalKmRun <= 0) return 0;
    return Math.round((totalInvested / tyre.totalKmRun) * 100) / 100;
  }

  /**
   * Human-readable label for chassis wheel positions
   */
  public static getPositionLabel(pos: WheelPosition): string {
    switch (pos) {
      case 'FRONT_LEFT_STEER': return 'Front Left (Steer)';
      case 'FRONT_RIGHT_STEER': return 'Front Right (Steer)';
      case 'REAR_LEFT_OUTER_DRIVE': return 'Rear Left Outer (Drive)';
      case 'REAR_LEFT_INNER_DRIVE': return 'Rear Left Inner (Drive)';
      case 'REAR_RIGHT_INNER_DRIVE': return 'Rear Right Inner (Drive)';
      case 'REAR_RIGHT_OUTER_DRIVE': return 'Rear Right Outer (Drive)';
      case 'TAG_LEFT_AXLE': return 'Tag Axle Left (Trailing)';
      case 'TAG_RIGHT_AXLE': return 'Tag Axle Right (Trailing)';
      case 'SPARE_STEPNEY': return 'Chassis Carrier Spare (Stepney)';
      default: return 'Depot Yard Inventory';
    }
  }

  /**
   * Evaluates tyre safety threshold
   */
  public static evaluateTyreStatus(treadMm: number, pressurePsi: number, targetPressurePsi = 120): {
    wearStatus: 'EXCELLENT' | 'GOOD' | 'NEARING_RETREAD' | 'CRITICAL_LEGAL_LIMIT';
    pressureStatus: 'OPTIMAL' | 'UNDER_INFLATED' | 'OVER_INFLATED';
    pullForRetreadNow: boolean;
  } {
    let wearStatus: 'EXCELLENT' | 'GOOD' | 'NEARING_RETREAD' | 'CRITICAL_LEGAL_LIMIT' = 'GOOD';
    let pullForRetreadNow = false;

    if (treadMm <= 2.5) {
      wearStatus = 'CRITICAL_LEGAL_LIMIT';
      pullForRetreadNow = true;
    } else if (treadMm <= 4.0) {
      wearStatus = 'NEARING_RETREAD';
      pullForRetreadNow = true;
    } else if (treadMm >= 10.0) {
      wearStatus = 'EXCELLENT';
    }

    let pressureStatus: 'OPTIMAL' | 'UNDER_INFLATED' | 'OVER_INFLATED' = 'OPTIMAL';
    if (pressurePsi < targetPressurePsi - 15) {
      pressureStatus = 'UNDER_INFLATED';
    } else if (pressurePsi > targetPressurePsi + 15) {
      pressureStatus = 'OVER_INFLATED';
    }

    return { wearStatus, pressureStatus, pullForRetreadNow };
  }
}
