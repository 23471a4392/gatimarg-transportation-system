export type PropertyCategory = 
  | 'ELECTRONICS_MOBILE_LAPTOP' 
  | 'LEGAL_DOCUMENTS_WALLET' 
  | 'JEWELLERY_VALUABLE_CASH' 
  | 'BAGGAGE_CLOTHING' 
  | 'MEDICINE_MEDICAL_DEVICES' 
  | 'OTHER_PERSONAL_EFFECTS';

export type CustodyStatus = 
  | 'LOGGED_AT_DEPOT_STORE' 
  | 'SECURED_IN_SAFE_VAULT' 
  | 'CLAIM_VERIFICATION_PENDING' 
  | 'HANDED_OVER_TO_OWNER' 
  | 'AUCTION_OR_POLICE_ESCHEAT';

export interface LostPropertyItem {
  id: string;
  vaultTagNumber: string; // e.g. LNF-HYD-2026-0814
  busVehicleNumber: string;
  tripId: string;
  seatOrBerthLocation: string; // e.g. Lower Berth L-12
  foundTimestamp: string;
  foundByStaffName: string;
  foundByStaffRole: 'CONDUCTOR' | 'CLEANING_CREW' | 'DEPOT_SECURITY';
  category: PropertyCategory;
  itemDescription: string;
  estimatedValueInr: number;
  custodyStatus: CustodyStatus;
  vaultLockerLocation: string; // e.g. Steel Vault Safe A-02
  claimantName?: string;
  claimantPhone?: string;
  claimantPnr?: string;
  claimantGovtId?: string;
  handoverTimestamp?: string;
  handoverStaffName?: string;
  remarks?: string;
}
