export interface FleetKpiInput {
  totalSeatsOffered: number;
  seatsSold: number;
  totalRevenueInr: number;
  totalOperatingCostInr: number;
  totalKmOperated: number;
  totalFleetBuses: number;
  busesInService: number;
  tripsTotal: number;
  tripsOnTime: number;
}

export interface FleetKpiReport {
  loadFactorPct: number;
  epkmInr: number;
  cpkmInr: number;
  marginPerKmInr: number;
  fleetUtilizationPct: number;
  punctualityPct: number;
  operatingRatio: number;
}

export function computeFleetKpis(input: FleetKpiInput): FleetKpiReport {
  const safeKm = Math.max(1, input.totalKmOperated);
  const epkmInr = Math.round((input.totalRevenueInr / safeKm) * 100) / 100;
  const cpkmInr = Math.round((input.totalOperatingCostInr / safeKm) * 100) / 100;
  const loadFactorPct =
    input.totalSeatsOffered > 0 ? Math.round((input.seatsSold / input.totalSeatsOffered) * 1000) / 10 : 0;
  const fleetUtilizationPct =
    input.totalFleetBuses > 0 ? Math.round((input.busesInService / input.totalFleetBuses) * 1000) / 10 : 0;
  const punctualityPct =
    input.tripsTotal > 0 ? Math.round((input.tripsOnTime / input.tripsTotal) * 1000) / 10 : 0;
  const operatingRatio =
    input.totalRevenueInr > 0 ? Math.round((input.totalOperatingCostInr / input.totalRevenueInr) * 1000) / 10 : 0;

  return {
    loadFactorPct,
    epkmInr,
    cpkmInr,
    marginPerKmInr: Math.round((epkmInr - cpkmInr) * 100) / 100,
    fleetUtilizationPct,
    punctualityPct,
    operatingRatio,
  };
}
