import {
  DriverEcoTripTelemetry,
  DepotFleetCarbonSummary,
  EcoDriveRating,
} from '../types/ecoDriving';

export const INITIAL_ECO_TELEMETRY: DriverEcoTripTelemetry[] = [
  {
    driverId: 'drv-01',
    driverName: 'R. Keshava Rao (Lead Captain)',
    tripCode: 'HYD-VJA-EXP-01',
    busVehicleNumber: 'TS 09 UA 7788',
    totalDistanceKm: 274,
    fuelConsumedLitres: 56.5,
    averageFuelEconomyKmpl: 4.85, // 0.65 km/L above 4.2 baseline!
    greenRpmBandPercentage: 86.4,
    harshBrakingIncidents: 0,
    harshAccelerationIncidents: 1,
    excessiveIdlingDurationMinutes: 3.2,
    retarderBrakeUsagePercentage: 72.0,
    co2AbatedKg: 23.4,
    carbonCreditsGenerated: 0.023,
    driverGreenBonusInr: 650, // ₹100 per 0.1 km/L improvement
    ecoScoreIndex: 94,
    rating: 'PLATINUM_ECO_MASTER',
    evaluationTimestamp: '2026-09-03 14:40 IST',
  },
  {
    driverId: 'drv-02',
    driverName: 'S. Narsing Rao',
    tripCode: 'VJA-HYD-DLX-02',
    busVehicleNumber: 'TS 08 UB 9900',
    totalDistanceKm: 274,
    fuelConsumedLitres: 64.0,
    averageFuelEconomyKmpl: 4.28,
    greenRpmBandPercentage: 68.0,
    harshBrakingIncidents: 3,
    harshAccelerationIncidents: 4,
    excessiveIdlingDurationMinutes: 14.5,
    retarderBrakeUsagePercentage: 45.0,
    co2AbatedKg: 3.2,
    carbonCreditsGenerated: 0.003,
    driverGreenBonusInr: 100,
    ecoScoreIndex: 71,
    rating: 'SILVER_AVERAGE',
    evaluationTimestamp: '2026-09-03 14:15 IST',
  },
  {
    driverId: 'drv-03',
    driverName: 'P. Somalingam',
    tripCode: 'HYD-VJA-EXP-03',
    busVehicleNumber: 'AP 16 TE 5503',
    totalDistanceKm: 274,
    fuelConsumedLitres: 58.2,
    averageFuelEconomyKmpl: 4.71,
    greenRpmBandPercentage: 81.5,
    harshBrakingIncidents: 1,
    harshAccelerationIncidents: 1,
    excessiveIdlingDurationMinutes: 6.0,
    retarderBrakeUsagePercentage: 65.0,
    co2AbatedKg: 18.2,
    carbonCreditsGenerated: 0.018,
    driverGreenBonusInr: 510,
    ecoScoreIndex: 88,
    rating: 'GOLD_EFFICIENT',
    evaluationTimestamp: '2026-09-03 14:25 IST',
  },
];

export const INITIAL_DEPOT_CARBON_SUMMARY: DepotFleetCarbonSummary = {
  reportingPeriod: 'September 2026 Monthly ESG & Carbon Audit',
  totalFleetDistanceKm: 184500,
  totalDieselSavedLitres: 4820,
  totalCo2AvoidedTonnes: 12.92,
  totalCarbonCreditsIssued: 12.9,
  monetaryCarbonCreditValueInr: 96750, // ₹7,500/tonne carbon credit
  topEcoDriverName: 'R. Keshava Rao (Lead Captain)',
};

export class EcoDrivingService {
  /**
   * Computes driver eco score index and rating tier
   */
  public static computeEcoScore(
    greenRpmPercent: number,
    retarderPercent: number,
    kmpl: number,
    harshEvents: number,
    idlingMinutes: number
  ): {
    score: number;
    rating: EcoDriveRating;
    bonusInr: number;
    co2SavedKg: number;
  } {
    const kmplImprovement = Math.max(0, kmpl - 4.2);
    const scoreRaw =
      greenRpmPercent * 0.45 +
      retarderPercent * 0.25 +
      (kmpl / 4.2) * 35 -
      harshEvents * 3 -
      idlingMinutes * 0.4;

    const score = Math.min(100, Math.max(0, Math.round(scoreRaw)));
    const bonusInr = Math.round(kmplImprovement * 1000);
    const co2SavedKg = Math.round(kmplImprovement * 50 * 2.68 * 10) / 10;

    let rating: EcoDriveRating = 'NEEDS_COACHING';
    if (score >= 90) rating = 'PLATINUM_ECO_MASTER';
    else if (score >= 80) rating = 'GOLD_EFFICIENT';
    else if (score >= 65) rating = 'SILVER_AVERAGE';

    return { score, rating, bonusInr, co2SavedKg };
  }
}
