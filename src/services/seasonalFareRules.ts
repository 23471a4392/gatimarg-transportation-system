export type PricingSeason = 'STANDARD' | 'WEEKEND' | 'FESTIVAL_PEAK' | 'MONSOON_OFFPEAK';

export function computeSeasonalMultiplier(season: PricingSeason, occupancyPct: number): number {
  let base = 1.0;
  if (season === 'WEEKEND') base = 1.15;
  else if (season === 'FESTIVAL_PEAK') base = 1.45;
  else if (season === 'MONSOON_OFFPEAK') base = 0.88;

  const occAdj = occupancyPct >= 85 ? 0.15 : occupancyPct >= 70 ? 0.07 : occupancyPct <= 35 ? -0.1 : 0;
  return Math.round(Math.max(0.75, Math.min(1.85, base + occAdj)) * 100) / 100;
}

export function quoteDynamicSeatFare(baseFareInr: number, season: PricingSeason, occupancyPct: number): {
  multiplier: number;
  baseFareInr: number;
  finalFareBeforeGstInr: number;
  gst5PctInr: number;
  payableTotalInr: number;
} {
  const multiplier = computeSeasonalMultiplier(season, occupancyPct);
  const finalFareBeforeGstInr = Math.round(Math.max(100, baseFareInr) * multiplier);
  const gst5PctInr = Math.round(finalFareBeforeGstInr * 0.05 * 100) / 100;
  return {
    multiplier,
    baseFareInr,
    finalFareBeforeGstInr,
    gst5PctInr,
    payableTotalInr: Math.round((finalFareBeforeGstInr + gst5PctInr) * 100) / 100,
  };
}
