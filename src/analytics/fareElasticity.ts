export interface ElasticityInput {
  baseFareInr: number;
  baseDemandSeats: number;
  priceChangePct: number;
  priceElasticity?: number;
  seatCapacity: number;
}

export interface ElasticityOutput {
  adjustedFareInr: number;
  projectedSeatsSold: number;
  baseRevenueInr: number;
  projectedRevenueInr: number;
  revenueDeltaInr: number;
  occupancyPct: number;
}

export function simulateFareElasticity(input: ElasticityInput): ElasticityOutput {
  const elasticity = input.priceElasticity ?? -0.65;
  const adjustedFareInr = Math.max(100, Math.round(input.baseFareInr * (1 + input.priceChangePct / 100)));
  const demandShiftPct = (input.priceChangePct / 100) * elasticity;
  const rawSeats = Math.round(input.baseDemandSeats * (1 + demandShiftPct));
  const projectedSeatsSold = Math.max(0, Math.min(input.seatCapacity, rawSeats));
  const baseRevenueInr = Math.round(input.baseFareInr * Math.min(input.seatCapacity, input.baseDemandSeats));
  const projectedRevenueInr = Math.round(adjustedFareInr * projectedSeatsSold);

  return {
    adjustedFareInr,
    projectedSeatsSold,
    baseRevenueInr,
    projectedRevenueInr,
    revenueDeltaInr: projectedRevenueInr - baseRevenueInr,
    occupancyPct: input.seatCapacity > 0 ? Math.round((projectedSeatsSold / input.seatCapacity) * 1000) / 10 : 0,
  };
}
