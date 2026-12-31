export type ClaimType = 
  | 'medical_hospitalization'
  | 'accidental_disability'
  | 'death_compensation'
  | 'baggage_loss_damage'
  | 'emergency_flight_ambulance';

export type ClaimStatus = 
  | 'intimated'
  | 'fir_and_medical_docs_received'
  | 'under_tpa_investigation'
  | 'approved_for_settlement'
  | 'disbursed_to_nominee'
  | 'repudiated';

export interface PassengerInsurancePolicy {
  policyNumber: string;
  underwriterName: string;
  sumInsuredAccidentalDeathInr: number; // e.g. 10,00,000
  sumInsuredHospitalizationInr: number; // e.g. 5,00,000
  sumInsuredBaggageInr: number; // e.g. 15,000
  premiumPerPassengerInr: number; // e.g. 15
  tpaHelpdeskNumber: string;
  irdaRegistrationNumber: string;
}

export interface InsuranceClaimRecord {
  id: string;
  claimNumber: string; // e.g. CLM-IRDA-2026-88192
  bookingPnr: string;
  passengerName: string;
  nomineeName: string;
  nomineeRelation: string;
  nomineePhone: string;
  incidentDate: string;
  claimType: ClaimType;
  claimedAmountInr: number;
  approvedSettlementAmountInr: number;
  firNumber?: string;
  policeStation?: string;
  hospitalName?: string;
  dischargeDate?: string;
  tpaSurveyorName: string;
  status: ClaimStatus;
  disbursedDate?: string;
  bankUtrNumber?: string;
}

export interface HighwayEmergencyHospital {
  id: string;
  hospitalName: string;
  corridorCode: string;
  locationHighwayKm: string;
  nearestCity: string;
  has24x7TraumaCenter: boolean;
  hasBloodBank: boolean;
  icuBedsCount: number;
  emergencyHelpline: string;
  ambulanceContact: string;
  cashlessTieUpActive: boolean;
}
