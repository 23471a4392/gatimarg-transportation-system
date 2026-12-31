export type InsurancePolicyType = 
  | 'COMPREHENSIVE_PACKAGE' 
  | 'STANDALONE_THIRD_PARTY' 
  | 'PASSENGER_LEGAL_LIABILITY';

export type PolicyStatus = 'ACTIVE_VALID' | 'EXPIRING_SOON' | 'EXPIRED_LAPSED';

export interface BusInsurancePolicy {
  id: string;
  policyNumber: string; // e.g. POL-NIA-2026-88192
  busVehicleNumber: string;
  underwriterName: string;
  policyType: InsurancePolicyType;
  idvAmountInr: number;
  basicOdPremiumInr: number;
  tpLiabilityPremiumInr: number;
  passengerPaCoverInr: number;
  ncbPercent: number; // 0, 20, 25, 35, 45, 50
  netPremiumInr: number;
  gst18Inr: number;
  totalPayableInr: number;
  startDate: string;
  expiryDate: string;
  daysRemaining: number;
  status: PolicyStatus;
  financierHypothecation?: string;
}

export interface PucCertificate {
  id: string;
  certificateNumber: string; // e.g. PUC-TS-2026-9901
  busVehicleNumber: string;
  emissionNorm: 'BHARAT_STAGE_VI' | 'BHARAT_STAGE_IV';
  smokeDensityHsu: number; // Hartridge Smoke Units, max 50 for BS6
  testedDate: string;
  validUntil: string;
  testingStationCode: string;
  status: 'VALID' | 'EXPIRING_SOON' | 'EXPIRED';
}
