import {
  DeadheadMovementOrder,
  RepositioningReason,
  DeadheadMitigationAction,
} from '../types/deadheadOptimization';

export const INITIAL_DEADHEAD_ORDERS: DeadheadMovementOrder[] = [
  {
    orderId: 'DHO-2026-0812',
    busVehicleNumber: 'AP 16 TE 5503',
    sourceDepot: 'Vijayawada Regional Depot 2 (Autonagar)',
    targetDepot: 'Hyderabad Central Maintenance Depot (MGBS)',
    corridorDistanceKm: 274,
    reason: 'PEAK_WEEKEND_OUTFLOW_BALANCING',
    assignedFerryDriver: 'K. Somalingam (Ferry Captain)',
    fuelEstimatedLitres: 65.2,
    fuelCostInr: 6390,
    tollChargesEstimatedInr: 885,
    grossDeadheadCostInr: 7275,
    mitigationStrategy: 'PUBLISH_SPLIT_FARE_DISCOUNT_SEATS',
    recoveredRevenueInr: 5400, // 18 seats sold @ ₹300 flash discount
    netOperationalLossInr: 1875,
    departureScheduledTime: '2026-09-03 16:30 IST',
    status: 'EN_ROUTE_FERRY',
  },
  {
    orderId: 'DHO-2026-0813',
    busVehicleNumber: 'TS 09 UA 7788',
    sourceDepot: 'Hyderabad Central Maintenance Depot',
    targetDepot: 'Suryapet Highway Service Station (KM 135)',
    corridorDistanceKm: 135,
    reason: 'SURPRISE_FESTIVAL_SPECIAL_STANDBY',
    assignedFerryDriver: 'M. Venkat Rao',
    fuelEstimatedLitres: 32.1,
    fuelCostInr: 3145,
    tollChargesEstimatedInr: 440,
    grossDeadheadCostInr: 3585,
    mitigationStrategy: 'LOAD_COMMERCIAL_FREIGHT_PARCELS',
    recoveredRevenueInr: 3800, // 12 medicine boxes belly-hold
    netOperationalLossInr: 0, // Profitably covered!
    departureScheduledTime: '2026-09-04 06:00 IST',
    status: 'SCHEDULED_DISPATCH',
  },
];

export class DeadheadOptimizationService {
  /**
   * Computes deadhead cost and net loss
   */
  public static computeDeadheadEconomics(
    distanceKm: number,
    recoveredRev: number
  ): {
    fuelLitres: number;
    fuelCost: number;
    tolls: number;
    grossCost: number;
    netLoss: number;
  } {
    const fuelLitres = Math.round((distanceKm / 4.2) * 10) / 10;
    const fuelCost = Math.round(fuelLitres * 98); // Diesel @ ₹98/L
    const tolls = Math.round(distanceKm * 3.25);
    const grossCost = fuelCost + tolls;
    const netLoss = Math.max(0, grossCost - recoveredRev);

    return { fuelLitres, fuelCost, tolls, grossCost, netLoss };
  }
}
