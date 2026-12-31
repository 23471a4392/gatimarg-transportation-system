export interface DieselEfficiencyResult {
  kmpl: number;
  costPerKmInr: number;
  co2KgEmitted: number;
  rating: 'EXCELLENT' | 'ACCEPTABLE' | 'INEFFICIENT';
}

export function evaluateDieselEfficiency(
  distanceKm: number,
  litresConsumed: number,
  dieselPriceInr = 98
): DieselEfficiencyResult {
  const safeDist = Math.max(0, distanceKm);
  const safeLitres = Math.max(0.01, litresConsumed);
  const kmpl = Math.round((safeDist / safeLitres) * 100) / 100;
  const costPerKmInr = Math.round(((safeLitres * dieselPriceInr) / Math.max(1, safeDist)) * 100) / 100;
  const co2KgEmitted = Math.round(safeLitres * 2.68 * 10) / 10;

  let rating: DieselEfficiencyResult['rating'] = 'ACCEPTABLE';
  if (kmpl >= 4.6) rating = 'EXCELLENT';
  else if (kmpl < 3.6) rating = 'INEFFICIENT';

  return { kmpl, costPerKmInr, co2KgEmitted, rating };
}

export function evaluateEvEfficiency(distanceKm: number, kwhUsed: number, tariffPerKwhInr = 8.5) {
  const safeDist = Math.max(0, distanceKm);
  const safeKwh = Math.max(0.01, kwhUsed);
  return {
    kwhPerKm: Math.round((safeKwh / Math.max(1, safeDist)) * 100) / 100,
    energyCostPerKmInr: Math.round(((safeKwh * tariffPerKwhInr) / Math.max(1, safeDist)) * 100) / 100,
    co2SavedVsDieselKg: Math.round(((safeDist / 4.2) * 2.68 - safeKwh * 0.82) * 10) / 10,
  };
}
