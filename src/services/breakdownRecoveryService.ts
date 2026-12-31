import type { BreakdownRecoveryDispatch } from '../types/breakdownRecovery';

export const INITIAL_RECOVERY_DISPATCHES: BreakdownRecoveryDispatch[] = [
  {
    dispatchId: 'RCV-2026-01',
    strandedBusNumber: 'TS 08 UB 9900',
    highwayMilestoneKm: 132,
    corridor: 'NH-65 Suryapet Bypass',
    towVehicleType: 'MOBILE_MECHANIC_VAN',
    etaMinutes: 18,
    passengersStranded: 32,
    towingCostEstimateInr: 4500,
    status: 'DISPATCHED',
  },
];

export class BreakdownRecoveryService {
  public static estimateTowCost(distanceKm: number, heavyCrane: boolean): number {
    const base = heavyCrane ? 8500 : 2500;
    const perKm = heavyCrane ? 160 : 45;
    return Math.round(base + Math.max(0, distanceKm) * perKm);
  }
}
