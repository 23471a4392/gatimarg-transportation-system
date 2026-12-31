import { WashPlantTelemetry, WashSanitizationRecord, WashPackageType } from '../types/washSanitization';

export const INITIAL_WASH_TELEMETRY: WashPlantTelemetry = {
  waterTankLevelLiters: 18500,
  pumpPressureBar: 125,
  detergentLevelPercent: 78,
  etpGreywaterRecycledPercent: 86.5,
  coachesWashedToday: 14,
  plantOperatingStatus: 'READY_ONLINE',
};

export const INITIAL_WASH_RECORDS: WashSanitizationRecord[] = [
  {
    id: 'wsh-1',
    washCode: 'WSH-2026-0810',
    busVehicleNumber: 'TS 09 UA 7788',
    packageType: 'COMPLETE_MASTER_DETAIL',
    technicianName: 'B. Mallaiah (Wash Plant Head)',
    waterUsedLiters: 280,
    recycledWaterLiters: 240,
    antimicrobialChemical: 'Hospital-Grade Silver H2O2 + QAC Mist',
    bioToiletEvacuated: true,
    cleanlinessScore: 5,
    certificateNumber: 'HYG-CERT-2026-0891',
    timestamp: '2026-09-03 10:30 IST',
  },
  {
    id: 'wsh-2',
    washCode: 'WSH-2026-0811',
    busVehicleNumber: 'TS 08 UB 9900',
    packageType: 'EXPRESS_EXTERIOR_BRUSH',
    technicianName: 'S. Narsing Rao',
    waterUsedLiters: 150,
    recycledWaterLiters: 130,
    antimicrobialChemical: 'Citrus Scented AC Duct Spray',
    bioToiletEvacuated: false,
    cleanlinessScore: 4,
    certificateNumber: 'HYG-CERT-2026-0892',
    timestamp: '2026-09-03 11:45 IST',
  },
];

export class WashSanitizationService {
  /**
   * Estimates water and chemical consumption for a wash package
   */
  public static estimateConsumption(pkg: WashPackageType): {
    freshWaterLiters: number;
    recycledWaterLiters: number;
    cycleDurationMinutes: number;
  } {
    switch (pkg) {
      case 'EXPRESS_EXTERIOR_BRUSH':
        return { freshWaterLiters: 30, recycledWaterLiters: 120, cycleDurationMinutes: 8 };
      case 'CHASSIS_UNDERBODY_FOAM':
        return { freshWaterLiters: 40, recycledWaterLiters: 160, cycleDurationMinutes: 12 };
      case 'CABIN_ANTIMICROBIAL_FOG':
        return { freshWaterLiters: 10, recycledWaterLiters: 0, cycleDurationMinutes: 20 };
      case 'BIO_TOILET_DUMP_FLUSH':
        return { freshWaterLiters: 50, recycledWaterLiters: 50, cycleDurationMinutes: 15 };
      case 'COMPLETE_MASTER_DETAIL':
      default:
        return { freshWaterLiters: 60, recycledWaterLiters: 220, cycleDurationMinutes: 30 };
    }
  }
}
