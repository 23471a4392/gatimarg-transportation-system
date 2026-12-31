export type FranchiseTier = 'REGIONAL_MASTER_HUB' | 'CITY_BOOKING_OFFICE' | 'HIGHWAY_FEEDER_AGENT';

export type SettlementCycleStatus = 'SETTLED_NEFT' | 'PENDING_RECONCILIATION' | 'DISPUTED_SHORTAGE';

export interface ParcelFranchiseAgent {
  franchiseId: string;
  agencyName: string;
  city: string;
  state: string;
  tier: FranchiseTier;
  gstinNumber: string;
  contactPerson: string;
  phone: string;
  commissionRatePercent: number;
  monthlyVolumeParcels: number;
  grossFreightBookedInr: number;
  commissionPayableInr: number;
  tdsDeductedInr: number;
  netPayoutInr: number;
  securityDepositInr: number;
  activeSinceDate: string;
  settlementStatus: SettlementCycleStatus;
}

export interface HubParcelTransferManifest {
  manifestId: string;
  originHubId: string;
  destinationHubId: string;
  busVehicleNumber: string;
  parcelCount: number;
  totalChargeableWeightKg: number;
  freightValueInr: number;
  dispatchTimestamp: string;
  status: 'LOADED_IN_BELLY_HOLD' | 'IN_TRANSIT_NH65' | 'RECEIVED_AT_HUB';
}
