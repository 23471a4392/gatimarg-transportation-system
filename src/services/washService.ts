import { WashBayTask, LinenLaundryExchange, WashCategory } from '../types/wash';

export class DepotWashService {
  /**
   * Computes eco-friendly water recovery ratio
   */
  public static calculateWaterRecoveryEfficiency(recycledLitres: number, freshLitres: number): {
    totalWaterUsedLitres: number;
    recyclingPercentage: number;
    groundwaterSavedLitres: number;
  } {
    const total = recycledLitres + freshLitres;
    if (total <= 0) return { totalWaterUsedLitres: 0, recyclingPercentage: 100, groundwaterSavedLitres: 0 };
    const recyclingPercentage = Math.round((recycledLitres / total) * 100);

    return {
      totalWaterUsedLitres: total,
      recyclingPercentage,
      groundwaterSavedLitres: recycledLitres,
    };
  }

  /**
   * Validates if coach meets highway hygiene standards
   */
  public static isHygieneClearedForBoarding(task: WashBayTask): { cleared: boolean; reason?: string } {
    if (task.qualityRatingStars < 4) {
      return { cleared: false, reason: 'Quality rating below mandatory 4-star fleet standard. Re-wash required.' };
    }
    if (task.washCategory === 'INTERIOR_VACUUM_OZONE_STERILIZATION' && !task.ozoneDisinfectionDone) {
      return { cleared: false, reason: 'Ozone generator sterilization cycle not completed.' };
    }
    return { cleared: true };
  }

  /**
   * Friendly label for wash categories
   */
  public static getCategoryLabel(cat: WashCategory): string {
    switch (cat) {
      case 'FULL_EXTERIOR_GANTRY_WASH': return 'Automated Gantry Wash (Exterior)';
      case 'UNDERBODY_CHASSIS_DEGREASING': return 'High-Pressure Chassis Underbody Wash';
      case 'INTERIOR_VACUUM_OZONE_STERILIZATION': return 'Interior Deep Vacuum & Ozone Sanitization';
      case 'SLEEPER_LINEN_CHANGE_STEAM_DETAIL': return 'Fresh Linen Change & Berth Steam Detailing';
      default: return 'General Fleet Detailing';
    }
  }
}
