import { InsuranceClaimRecord, HighwayEmergencyHospital, PassengerInsurancePolicy } from '../types/claims';

export const MASTER_INSURANCE_POLICY: PassengerInsurancePolicy = {
  policyNumber: 'POL-COMM-PA-2026-GATIMARG-8921',
  underwriterName: 'United India Insurance Co. Ltd (Govt. of India Undertaking)',
  sumInsuredAccidentalDeathInr: 1000000,
  sumInsuredHospitalizationInr: 500000,
  sumInsuredBaggageInr: 15000,
  premiumPerPassengerInr: 15,
  tpaHelpdeskNumber: '1800-425-3333 / 040-23456789',
  irdaRegistrationNumber: 'IRDAI/NL-02/UIIC/2026',
};

export const NH65_TRAUMA_HOSPITALS: HighwayEmergencyHospital[] = [
  {
    id: 'hosp-1',
    hospitalName: 'KIMS Hospitals Trauma & Critical Care Center',
    corridorCode: 'NH-65',
    locationHighwayKm: 'Km 18 (LB Nagar Outer Ring Road Exit)',
    nearestCity: 'Hyderabad',
    has24x7TraumaCenter: true,
    hasBloodBank: true,
    icuBedsCount: 35,
    emergencyHelpline: '+91 40 4488 5000',
    ambulanceContact: '108 / 102',
    cashlessTieUpActive: true,
  },
  {
    id: 'hosp-2',
    hospitalName: 'Government General Hospital Trauma Care Center',
    corridorCode: 'NH-65',
    locationHighwayKm: 'Km 134 (Suryapet Bypass Junction)',
    nearestCity: 'Suryapet',
    has24x7TraumaCenter: true,
    hasBloodBank: true,
    icuBedsCount: 20,
    emergencyHelpline: '+91 8684 220108',
    ambulanceContact: '108 / 1033',
    cashlessTieUpActive: true,
  },
  {
    id: 'hosp-3',
    hospitalName: 'Apex Multi-Specialty & Neuro-Trauma Hospital',
    corridorCode: 'NH-65',
    locationHighwayKm: 'Km 178 (Kodad Highway Bypass)',
    nearestCity: 'Kodad',
    has24x7TraumaCenter: true,
    hasBloodBank: false,
    icuBedsCount: 12,
    emergencyHelpline: '+91 8654 252999',
    ambulanceContact: '108',
    cashlessTieUpActive: true,
  },
  {
    id: 'hosp-4',
    hospitalName: 'Manipal Hospitals Super Specialty Trauma Wing',
    corridorCode: 'NH-65',
    locationHighwayKm: 'Km 270 (Tadepalli Guntur Highway Flyover)',
    nearestCity: 'Vijayawada',
    has24x7TraumaCenter: true,
    hasBloodBank: true,
    icuBedsCount: 45,
    emergencyHelpline: '+91 866 249 9999',
    ambulanceContact: '108 / 112',
    cashlessTieUpActive: true,
  },
];

export class ClaimsManagementService {
  /**
   * Evaluates claim eligibility against policy terms
   */
  public static evaluateClaimEligibility(
    claimType: string,
    claimedAmountInr: number
  ): { maxEligibleAmountInr: number; documentsRequired: string[] } {
    let maxEligible = 500000;
    const docs = ['Original Boarding Pass or E-Ticket PNR printout', 'Government Photo ID Proof of Passenger / Nominee'];

    if (claimType === 'medical_hospitalization') {
      maxEligible = MASTER_INSURANCE_POLICY.sumInsuredHospitalizationInr;
      docs.push('Hospital Indoor Case Papers & Discharge Summary');
      docs.push('Itemized Medical Pharmacy Invoices with Doctor Prescriptions');
      docs.push('Police GD Entry / FIR Copy (in case of highway collision)');
    } else if (claimType === 'death_compensation') {
      maxEligible = MASTER_INSURANCE_POLICY.sumInsuredAccidentalDeathInr;
      docs.push('Certified Police FIR Copy and Panchanama');
      docs.push('Post Mortem Autopsy Report');
      docs.push('Death Certificate & Legal Heir / Nominee Certificate');
    } else if (claimType === 'baggage_loss_damage') {
      maxEligible = MASTER_INSURANCE_POLICY.sumInsuredBaggageInr;
      docs.push('Bus Conductor / Depot Cargo In-charge Certificate of Non-Delivery');
      docs.push('Purchase bills of items declared in luggage');
    }

    return {
      maxEligibleAmountInr: Math.min(claimedAmountInr, maxEligible),
      documentsRequired: docs,
    };
  }
}
