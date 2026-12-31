import {
  DriverBioTelemetry,
  ReliefDriverStandbyPool,
  FatigueReliefDispatchOrder,
  KarolinskaSleepinessScore,
  FatigueRiskTier,
} from '../types/fatigueRisk';

export const INITIAL_DRIVER_BIO_TELEMETRY: DriverBioTelemetry[] = [
  {
    driverId: 'drv-01',
    driverName: 'R. Keshava Rao (Lead Captain)',
    employeeCode: 'EMP-DRV-901',
    currentTripId: 'trp-hyd-vja-01',
    busVehicleNumber: 'TS 09 UA 7788',
    dutyHoursToday: 6.5,
    continuousDrivingHours: 3.8,
    hoursSinceLastContinuousRest: 6.5,
    recordedSleepLast24h: 7.0,
    sleepDebtHours: 1.0,
    kssScore: 4,
    perclosPercent: 7.2,
    microsleepEventsDetectedToday: 0,
    isInWoclWindow: false,
    heartRateBpm: 74,
    fatigueRiskLevel: 'LOW_RISK_ALERT',
    lastAssessedTime: '2026-09-03 14:15 IST',
  },
  {
    driverId: 'drv-02',
    driverName: 'S. Narsing Rao (Night Shift Captain)',
    employeeCode: 'EMP-DRV-842',
    currentTripId: 'trp-vja-hyd-02',
    busVehicleNumber: 'TS 08 UB 9900',
    dutyHoursToday: 8.2,
    continuousDrivingHours: 5.1, // Exceeded 4.5h threshold!
    hoursSinceLastContinuousRest: 8.2,
    recordedSleepLast24h: 5.2,
    sleepDebtHours: 2.8,
    kssScore: 8, // Sleepy, some effort to keep alert
    perclosPercent: 18.5, // High PERCLOS eye closure!
    microsleepEventsDetectedToday: 2,
    isInWoclWindow: true,
    heartRateBpm: 88,
    fatigueRiskLevel: 'CRITICAL_STAND_DOWN_MANDATORY',
    lastAssessedTime: '2026-09-03 14:28 IST',
  },
  {
    driverId: 'drv-03',
    driverName: 'P. Somalingam',
    employeeCode: 'EMP-DRV-719',
    currentTripId: 'trp-hyd-vja-03',
    busVehicleNumber: 'AP 16 TE 5503',
    dutyHoursToday: 4.0,
    continuousDrivingHours: 2.2,
    hoursSinceLastContinuousRest: 4.0,
    recordedSleepLast24h: 6.5,
    sleepDebtHours: 1.5,
    kssScore: 5,
    perclosPercent: 11.0,
    microsleepEventsDetectedToday: 0,
    isInWoclWindow: false,
    heartRateBpm: 78,
    fatigueRiskLevel: 'MODERATE_MONITOR_REQUIRED',
    lastAssessedTime: '2026-09-03 14:20 IST',
  },
];

export const INITIAL_RELIEF_DRIVERS: ReliefDriverStandbyPool[] = [
  {
    reliefId: 'rel-01',
    driverName: 'B. Chandrashekar',
    employeeCode: 'EMP-REL-101',
    stationHub: 'SURYAPET_MIDWAY_HUB',
    restHoursCompleted: 14,
    isFitForDuty: true,
    mobileNumber: '+91 98480 11223',
    standbyStatus: 'READY_IMMEDIATE_DISPATCH',
  },
  {
    reliefId: 'rel-02',
    driverName: 'M. Anand Kumar',
    employeeCode: 'EMP-REL-102',
    stationHub: 'KODAD_BORDER_DEPOT',
    restHoursCompleted: 12,
    isFitForDuty: true,
    mobileNumber: '+91 98480 22334',
    standbyStatus: 'READY_IMMEDIATE_DISPATCH',
  },
];

export const INITIAL_FATIGUE_DISPATCH_ORDERS: FatigueReliefDispatchOrder[] = [
  {
    id: 'fdo-01',
    dispatchOrderNumber: 'FRMS-DISPATCH-2026-004',
    originalDriverName: 'S. Narsing Rao',
    reliefDriverName: 'B. Chandrashekar',
    busVehicleNumber: 'TS 08 UB 9900',
    interchangeLocation: 'Suryapet Highway Rest Stop & Crew Dormitory',
    reasonForRelief: 'Continuous driving 5.1h and 2 microsleep triggers detected by DMS camera (KSS 8).',
    originalDriverKss: 8,
    orderTimestamp: '2026-09-03 14:30 IST',
    status: 'DISPATCH_TRANSMITTED',
  },
];

export class FatigueRiskService {
  /**
   * Biomathematical fatigue score calculator based on sleep debt, continuous driving, and PERCLOS
   */
  public static evaluateDriverFatigue(
    recordedSleepHours: number,
    continuousDrivingHours: number,
    perclosPercent: number,
    isInWocl: boolean
  ): {
    kssScore: KarolinskaSleepinessScore;
    fatigueTier: FatigueRiskTier;
    recommendation: string;
  } {
    let score = 3;

    // Sleep debt penalty
    if (recordedSleepHours < 6) score += 2;
    if (recordedSleepHours < 5) score += 2;

    // Continuous driving penalty
    if (continuousDrivingHours > 3) score += 1;
    if (continuousDrivingHours > 4.5) score += 2;

    // Eye blink PERCLOS penalty
    if (perclosPercent > 12) score += 1;
    if (perclosPercent > 16) score += 2;

    // Window of Circadian Low (02:00 - 06:00) penalty
    if (isInWocl) score += 2;

    const clampedKss = Math.min(9, Math.max(1, score)) as KarolinskaSleepinessScore;

    if (clampedKss >= 8) {
      return {
        kssScore: clampedKss,
        fatigueTier: 'CRITICAL_STAND_DOWN_MANDATORY',
        recommendation: 'Immediate mandatory crew interchange required at next designated motel or depot.',
      };
    } else if (clampedKss >= 6) {
      return {
        kssScore: clampedKss,
        fatigueTier: 'HIGH_FATIGUE_IMMINENT',
        recommendation: 'Driver approaching fatigue limit. Alert in-cabin telematics speaker and schedule relief.',
      };
    } else if (clampedKss >= 5) {
      return {
        kssScore: clampedKss,
        fatigueTier: 'MODERATE_MONITOR_REQUIRED',
        recommendation: 'Moderate alertness. Recommend 15-minute coffee halt at next verified rest area.',
      };
    } else {
      return {
        kssScore: clampedKss,
        fatigueTier: 'LOW_RISK_ALERT',
        recommendation: 'Driver is fit, alert, and fully compliant with CMVR driving hour limits.',
      };
    }
  }
}
