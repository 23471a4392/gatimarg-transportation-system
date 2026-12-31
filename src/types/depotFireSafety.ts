export interface DepotFireHydrantZone {
  zoneId: string;
  depotArea: string;
  hydrantPressureBar: number;
  foamTankPercent: number;
  lastMockDrillDate: string;
  extinguishersValid: number;
  extinguishersTotal: number;
  compliant: boolean;
}
