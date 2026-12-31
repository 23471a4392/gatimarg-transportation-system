export interface CorporateShuttleContract {
  contractId: string;
  enterpriseClient: string;
  pickupZone: string;
  officeCampus: string;
  coachesDeployed: number;
  dailyTrips: number;
  monthlyRetainerInr: number;
  slaOnTimePercent: number;
  status: 'ACTIVE_SLA_GREEN' | 'SLA_PENALTY_REVIEW';
}
