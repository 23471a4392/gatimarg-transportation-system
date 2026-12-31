import type { DepotFireHydrantZone } from '../types/depotFireSafety';

export const INITIAL_FIRE_ZONES: DepotFireHydrantZone[] = [
  {
    zoneId: 'FIRE-HYD-01',
    depotArea: 'EV Battery Charging & High-Voltage Bay',
    hydrantPressureBar: 7.4,
    foamTankPercent: 92,
    lastMockDrillDate: '2026-08-18',
    extinguishersValid: 16,
    extinguishersTotal: 16,
    compliant: true,
  },
  {
    zoneId: 'FIRE-HYD-02',
    depotArea: 'Diesel Pump House & Underground Tank Yard',
    hydrantPressureBar: 5.8,
    foamTankPercent: 68,
    lastMockDrillDate: '2026-05-12',
    extinguishersValid: 11,
    extinguishersTotal: 12,
    compliant: false,
  },
];

export class DepotFireSafetyService {
  public static isZoneCompliant(
    pressureBar: number,
    foamPct: number,
    validExt: number,
    totalExt: number
  ): boolean {
    return pressureBar >= 6.5 && foamPct >= 75 && totalExt > 0 && validExt === totalExt;
  }
}
