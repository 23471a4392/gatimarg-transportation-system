export interface DepotFacilityProfile {
  depotCode: string;
  depotName: string;
  city: string;
  state: string;
  parkingBays: number;
  workshopLiftBays: number;
  evFastChargers240Kw: number;
  undergroundDieselLitres: number;
  solarCapacityKwp: number;
  etpPlantActive: boolean;
}

export const REGIONAL_DEPOT_DIRECTORY: DepotFacilityProfile[] = [
  { depotCode: 'HYD-MGBS-01', depotName: 'Hyderabad Central Maintenance Depot', city: 'Hyderabad', state: 'Telangana', parkingBays: 68, workshopLiftBays: 8, evFastChargers240Kw: 10, undergroundDieselLitres: 45000, solarCapacityKwp: 500, etpPlantActive: true },
  { depotCode: 'VJA-AUTO-02', depotName: 'Vijayawada Autonagar Regional Depot', city: 'Vijayawada', state: 'Andhra Pradesh', parkingBays: 44, workshopLiftBays: 5, evFastChargers240Kw: 6, undergroundDieselLitres: 32000, solarCapacityKwp: 350, etpPlantActive: true },
  { depotCode: 'SYPT-HWY-03', depotName: 'Suryapet NH-65 Midpoint Relay Station', city: 'Suryapet', state: 'Telangana', parkingBays: 18, workshopLiftBays: 2, evFastChargers240Kw: 4, undergroundDieselLitres: 15000, solarCapacityKwp: 120, etpPlantActive: false },
  { depotCode: 'BLR-SHNT-04', depotName: 'Bengaluru Shantinagar Hub Depot', city: 'Bengaluru', state: 'Karnataka', parkingBays: 52, workshopLiftBays: 6, evFastChargers240Kw: 8, undergroundDieselLitres: 38000, solarCapacityKwp: 420, etpPlantActive: true },
];

export function summarizeDepotCapacity(depots: DepotFacilityProfile[]) {
  return depots.reduce(
    (acc, d) => ({
      totalBays: acc.totalBays + d.parkingBays,
      totalChargers: acc.totalChargers + d.evFastChargers240Kw,
      totalSolarKwp: acc.totalSolarKwp + d.solarCapacityKwp,
      etpCount: acc.etpCount + (d.etpPlantActive ? 1 : 0),
    }),
    { totalBays: 0, totalChargers: 0, totalSolarKwp: 0, etpCount: 0 }
  );
}
