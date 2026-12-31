export type RepositioningReason = 
  | 'PEAK_WEEKEND_OUTFLOW_BALANCING'
  | 'DEPOT_MAJOR_WORKSHOP_OVERHAUL'
  | 'SURPRISE_FESTIVAL_SPECIAL_STANDBY'
  | 'POST_CHARTER_RETURN_FERRY';

export type DeadheadMitigationAction = 
  | 'PUBLISH_SPLIT_FARE_DISCOUNT_SEATS'
  | 'LOAD_COMMERCIAL_FREIGHT_PARCELS'
  | 'COACH_CONVOY_PLATOONING_FUEL_SAVE';

export interface DeadheadMovementOrder {
  orderId: string; // e.g. DHO-2026-0812
  busVehicleNumber: string;
  sourceDepot: string;
  targetDepot: string;
  corridorDistanceKm: number;
  reason: RepositioningReason;
  assignedFerryDriver: string;
  fuelEstimatedLitres: number;
  fuelCostInr: number;
  tollChargesEstimatedInr: number;
  grossDeadheadCostInr: number;
  mitigationStrategy: DeadheadMitigationAction;
  recoveredRevenueInr: number; // through discount seats or cargo parcels
  netOperationalLossInr: number;
  departureScheduledTime: string;
  status: 'SCHEDULED_DISPATCH' | 'EN_ROUTE_FERRY' | 'REPOSITIONED_DOCKED';
}
