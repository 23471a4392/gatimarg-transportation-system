import type { FuelPilferageAlert } from '../types/fuelPilferage';

export const INITIAL_PILFERAGE_ALERTS: FuelPilferageAlert[] = [
  {
    alertId: 'FLP-2026-01',
    busVehicleNumber: 'TS 08 UB 9900',
    expectedLitresRemaining: 185,
    ultrasonicSensorLitres: 158,
    unexplainedDropLitres: 27,
    estimatedLossInr: 2646,
    gpsLocationNote: 'Suryapet Bypass Parking Layby',
    severity: 'CRITICAL_PILFERAGE_LOCK',
    detectedAt: '2026-09-04 02:40 IST',
  },
];

export class FuelPilferageService {
  public static analyzeTankDrop(
    expectedLitres: number,
    sensorLitres: number,
    dieselRatePerLitreInr = 98
  ): { dropLitres: number; lossInr: number; severity: FuelPilferageAlert['severity'] } {
    const dropLitres = Math.max(0, Math.round((expectedLitres - sensorLitres) * 10) / 10);
    const lossInr = Math.round(dropLitres * dieselRatePerLitreInr);
    let severity: FuelPilferageAlert['severity'] = 'NORMAL_VARIANCE';
    if (dropLitres >= 15) severity = 'CRITICAL_PILFERAGE_LOCK';
    else if (dropLitres >= 6) severity = 'SUSPECT_SIPHON';
    return { dropLitres, lossInr, severity };
  }
}
