export type PermitCategory = 
  | 'ALL_INDIA_TOURIST_PERMIT_AITP'
  | 'NATIONAL_PERMIT_FORM_47'
  | 'STAGE_CARRIAGE_INTERSTATE_BILATERAL'
  | 'SPECIAL_TEMPORARY_PERMIT_FESTIVAL';

export type CheckpostLocation = 
  | 'KODAD_BORDER_NH65_TG_AP'
  | 'GARIKAPADU_CHECKPOST_AP'
  | 'ZAHIRABAD_BORDER_TG_KA'
  | 'KALLUR_TOLL_RTO_HUB';

export type ChallanOffenseType = 
  | 'SPEED_GOVERNOR_TAMPERING_MV183'
  | 'LANE_DISCIPLINE_EXPRESSWAY_MV177'
  | 'AIS140_VLTD_OFFLINE_SIGNAL_LOSS'
  | 'OVER_DIMENSION_ROOFTOP_LUGGAGE'
  | 'POLLUTION_UNDER_CONTROL_LAPSE';

export interface InterstateRoadTaxReceipt {
  receiptNumber: string;
  busVehicleNumber: string;
  originState: 'TELANGANA' | 'ANDHRA_PRADESH' | 'KARNATAKA' | 'TAMIL_NADU';
  destinationState: 'ANDHRA_PRADESH' | 'TELANGANA' | 'KARNATAKA' | 'TAMIL_NADU';
  checkpost: CheckpostLocation;
  taxAmountInr: number;
  validityFrom: string;
  validityUntil: string;
  paymentMode: 'PARIVAHAN_NETBANKING' | 'FASTAG_WALLET_DEBIT' | 'CASH_BORDER_COUNTER';
  rtoSealDigitalSignature: string;
}

export interface StatutoryBusPermit {
  permitNumber: string; // e.g. AITP-TG-2026-9042
  busVehicleNumber: string;
  permitType: PermitCategory;
  issuingRtoAuthority: string;
  authorizedStates: string[];
  maxPassengerCapacity: number;
  issueDate: string;
  expiryDate: string;
  annualFeePaidInr: number;
  isNocIssued: boolean;
  status: 'ACTIVE_COMPLIANT' | 'EXPIRING_IN_30_DAYS' | 'SUSPENDED_RTO_NOTICE';
}

export interface ParivahanEChallan {
  challanNumber: string;
  busVehicleNumber: string;
  driverLicenseNumber: string;
  driverName: string;
  offenseType: ChallanOffenseType;
  offenseLocation: string;
  speedDetectedKmph?: number;
  speedLimitKmph?: number;
  penaltyAmountInr: number;
  challanTimestamp: string;
  status: 'PENDING_PAYMENT' | 'DISPUTED_IN_RTO_LOK_ADALAT' | 'PAID_DISCHARGED';
  paymentReceiptNumber?: string;
}
