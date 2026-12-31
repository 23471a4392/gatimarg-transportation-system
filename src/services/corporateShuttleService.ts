import type { CorporateShuttleContract } from '../types/corporateShuttle';

export const INITIAL_SHUTTLE_CONTRACTS: CorporateShuttleContract[] = [
  {
    contractId: 'CSH-2026-01',
    enterpriseClient: 'Microsoft India (Gachibowli Campus)',
    pickupZone: 'Kukatpally / Miyapur Corridor',
    officeCampus: 'Gachibowli Financial District',
    coachesDeployed: 6,
    dailyTrips: 24,
    monthlyRetainerInr: 1480000,
    slaOnTimePercent: 98.4,
    status: 'ACTIVE_SLA_GREEN',
  },
  {
    contractId: 'CSH-2026-02',
    enterpriseClient: 'TCS Synergy Park (Adibatla)',
    pickupZone: 'LB Nagar / Dilsukhnagar',
    officeCampus: 'Adibatla Aerospace SEZ',
    coachesDeployed: 4,
    dailyTrips: 16,
    monthlyRetainerInr: 920000,
    slaOnTimePercent: 93.8,
    status: 'SLA_PENALTY_REVIEW',
  },
];

export class CorporateShuttleService {
  public static computeSlaAdjustedBilling(monthlyRetainerInr: number, onTimePercent: number): {
    penaltyInr: number;
    netPayableInr: number;
  } {
    const safeRetainer = Math.max(0, monthlyRetainerInr);
    const shortfall = Math.max(0, 95 - onTimePercent);
    const penaltyRate = Math.min(0.15, shortfall * 0.015);
    const penaltyInr = Math.round(safeRetainer * penaltyRate);
    return { penaltyInr, netPayableInr: safeRetainer - penaltyInr };
  }
}
