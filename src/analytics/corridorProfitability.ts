export interface CorridorMetrics {
  corridorCode: string;
  name: string;
  distanceKm: number;
  averageFareInr: number;
  seatCapacity: number;
  variableCostPerKmInr: number;
  fixedCostPerTripInr: number;
  actualLoadFactorPct: number;
}

export interface CorridorProfitabilityResult {
  corridorCode: string;
  name: string;
  breakEvenOccupancyPct: number;
  revenuePerTripInr: number;
  costPerTripInr: number;
  profitPerTripInr: number;
  profitable: boolean;
}

export function analyzeCorridorProfitability(m: CorridorMetrics): CorridorProfitabilityResult {
  const maxRevenue = Math.max(1, m.seatCapacity * m.averageFareInr);
  const costPerTripInr = Math.round(m.distanceKm * m.variableCostPerKmInr + m.fixedCostPerTripInr);
  const breakEvenOccupancyPct = Math.min(100, Math.round((costPerTripInr / maxRevenue) * 1000) / 10);
  const revenuePerTripInr = Math.round(maxRevenue * (Math.max(0, Math.min(100, m.actualLoadFactorPct)) / 100));
  const profitPerTripInr = revenuePerTripInr - costPerTripInr;

  return {
    corridorCode: m.corridorCode,
    name: m.name,
    breakEvenOccupancyPct,
    revenuePerTripInr,
    costPerTripInr,
    profitPerTripInr,
    profitable: profitPerTripInr >= 0,
  };
}

export function rankCorridorsByProfit(list: CorridorMetrics[]): CorridorProfitabilityResult[] {
  return list.map(analyzeCorridorProfitability).sort((a, b) => b.profitPerTripInr - a.profitPerTripInr);
}
