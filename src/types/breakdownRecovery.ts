export interface BreakdownRecoveryDispatch {
  dispatchId: string;
  strandedBusNumber: string;
  highwayMilestoneKm: number;
  corridor: string;
  towVehicleType: 'HEAVY_UNDERLIFT_CRANE_40T' | 'MOBILE_MECHANIC_VAN' | 'RELIEF_COACH_TRANSFER';
  etaMinutes: number;
  passengersStranded: number;
  towingCostEstimateInr: number;
  status: 'DISPATCHED' | 'ON_SITE_RECOVERING' | 'CLEARED_DEPOT_REACHED';
}
