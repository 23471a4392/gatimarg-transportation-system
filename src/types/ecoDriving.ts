export type EcoDriveRating = 'PLATINUM_ECO_MASTER' | 'GOLD_EFFICIENT' | 'SILVER_AVERAGE' | 'NEEDS_COACHING';

export interface DriverEcoTripTelemetry {
  driverId: string;
  driverName: string;
  tripCode: string;
  busVehicleNumber: string;
  totalDistanceKm: number;
  fuelConsumedLitres: number;
  averageFuelEconomyKmpl: number; // e.g. 4.85 km/L vs 4.20 baseline
  greenRpmBandPercentage: number; // percentage of driving in 1100-1500 RPM
  harshBrakingIncidents: number;
  harshAccelerationIncidents: number;
  excessiveIdlingDurationMinutes: number;
  retarderBrakeUsagePercentage: number;
  co2AbatedKg: number;
  carbonCreditsGenerated: number;
  driverGreenBonusInr: number;
  ecoScoreIndex: number; // 0 to 100
  rating: EcoDriveRating;
  evaluationTimestamp: string;
}

export interface DepotFleetCarbonSummary {
  reportingPeriod: string;
  totalFleetDistanceKm: number;
  totalDieselSavedLitres: number;
  totalCo2AvoidedTonnes: number;
  totalCarbonCreditsIssued: number;
  monetaryCarbonCreditValueInr: number;
  topEcoDriverName: string;
}
