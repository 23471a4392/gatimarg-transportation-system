export type TollExemptionCategory = 
  | 'MORTH_RULE_11_STATUTORY_EXEMPT'
  | 'STATE_DISASTER_RELIEF_CONVOY'
  | 'DEFENSE_PARAMILITARY_ESCORT'
  | 'ELECTION_COMMISSION_OFFICIAL_DUTY';

export interface TollExemptionOrder {
  exemptionOrderId: string; // e.g. TOL-EXM-2026-0810
  busVehicleNumber: string;
  convoyLeaderVehicleNumber?: string;
  exemptionCategory: TollExemptionCategory;
  governmentAuthorityOrderRef: string; // e.g. G.O. Ms. No. 42 Transport Dept
  sanctioningOfficer: string;
  highwayCorridor: string; // NH-65 Hyderabad - Vijayawada
  exemptPlazasList: string[];
  fastagZeroRateWhitelistToken: string;
  authorizedFromDate: string;
  authorizedUntilDate: string;
  policeEscortWirelessChannel?: string;
  status: 'ACTIVE_EXEMPTION_WHITELISTED' | 'EXPIRED_CONVOY_COMPLETED';
}
