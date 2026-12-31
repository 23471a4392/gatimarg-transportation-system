export interface FuelPilferageAlert {
  alertId: string;
  busVehicleNumber: string;
  expectedLitresRemaining: number;
  ultrasonicSensorLitres: number;
  unexplainedDropLitres: number;
  estimatedLossInr: number;
  gpsLocationNote: string;
  severity: 'NORMAL_VARIANCE' | 'SUSPECT_SIPHON' | 'CRITICAL_PILFERAGE_LOCK';
  detectedAt: string;
}
