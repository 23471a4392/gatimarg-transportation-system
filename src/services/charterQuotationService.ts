import {
  CharterQuotationEstimate,
  CharterCoachType,
  RouteSurveyFeasibilityStatus,
  CharterContractStatus,
} from '../types/charterQuotation';

export const INITIAL_CHARTER_QUOTES: CharterQuotationEstimate[] = [
  {
    quotationId: 'CHQ-2026-0810',
    clientCompanyName: 'Deloitte India Hyderabad (Gachibowli Campus)',
    contactPersonName: 'Sanjay Mukherjee (VP Admin)',
    contactPhone: '+91 98480 88771',
    contactEmail: 'smukherjee@deloitte.com',
    gstinNumber: '36AAACD9910E1Z9',
    eventType: 'CORPORATE_ANNUAL_OFFSITE',
    coachType: 'VOLVO_9600_MULTI_AXLE_SLEEPER_15M',
    numberOfCoaches: 2,
    originLocation: 'Deloitte Towers Gachibowli, Hyderabad',
    destinationLocation: 'Novotel Varun Beach, Visakhapatnam (via Vijayawada)',
    totalCharterDays: 3,
    estimatedRoundTripKm: 1350,
    basePackageCostInr: 168000, // 2 coaches * 3 days * ₹28,000
    excessMileageCostInr: 49500, // (1350 - 900) * ₹55 * 2 coaches
    crewBataAllowanceInr: 9600, // 4 drivers * 3 nights * ₹800
    interstatePermitsEstimatedInr: 14000, // AP border AITP pass
    grossAmountBeforeGstInr: 241100,
    gst5PercentInr: 12055,
    grandTotalInr: 253155,
    advancePayableInr: 126577.5,
    routeFeasibility: 'FEASIBILITY_APPROVED',
    status: 'ADVANCE_50_PERCENT_PAID',
    createdDate: '2026-09-02',
    validUntilDate: '2026-09-12',
  },
  {
    quotationId: 'CHQ-2026-0811',
    clientCompanyName: 'Dr. Reddy’s Laboratories',
    contactPersonName: 'K. Radhakrishnan',
    contactPhone: '+91 98480 44321',
    contactEmail: 'k.radha@drreddys.com',
    gstinNumber: '36AAACD4412R1ZX',
    eventType: 'CORPORATE_ANNUAL_OFFSITE',
    coachType: 'BHARATBENZ_AC_SEATER_53',
    numberOfCoaches: 3,
    originLocation: 'Bollaram Industrial Area, Hyderabad',
    destinationLocation: 'Bhavani Island Resort, Vijayawada',
    totalCharterDays: 2,
    estimatedRoundTripKm: 620,
    basePackageCostInr: 132000, // 3 coaches * 2 days * ₹22,000
    excessMileageCostInr: 3300, // (620 - 600) * ₹55 * 3 coaches
    crewBataAllowanceInr: 7200,
    interstatePermitsEstimatedInr: 10500,
    grossAmountBeforeGstInr: 153000,
    gst5PercentInr: 7650,
    grandTotalInr: 160650,
    advancePayableInr: 80325,
    routeFeasibility: 'FEASIBILITY_APPROVED',
    status: 'QUOTATION_DRAFTED',
    createdDate: '2026-09-03',
    validUntilDate: '2026-09-15',
  },
];

export class CharterQuotationService {
  /**
   * Calculates comprehensive charter quotation breakdown
   */
  public static calculateQuotation(
    coachType: CharterCoachType,
    numberOfCoaches: number,
    days: number,
    roundTripKm: number
  ): {
    basePackage: number;
    excessMileageCost: number;
    crewBata: number;
    interstatePermits: number;
    grossBeforeGst: number;
    gst5: number;
    grandTotal: number;
    advancePayable: number;
  } {
    let dailyRate = 22000;
    let includedKmPerDay = 300;
    let excessPerKm = 50;

    if (coachType === 'VOLVO_9600_MULTI_AXLE_SLEEPER_15M') {
      dailyRate = 28000;
      excessPerKm = 55;
    } else if (coachType === 'OLECTRA_ELECTRIC_LUXURY_COACH') {
      dailyRate = 30000;
      excessPerKm = 60;
    } else if (coachType === 'FORCE_URBANIA_EXECUTIVE_17') {
      dailyRate = 15000;
      excessPerKm = 35;
    }

    const totalIncludedKm = includedKmPerDay * days;
    const excessKm = Math.max(0, roundTripKm - totalIncludedKm);
    const basePackage = dailyRate * days * numberOfCoaches;
    const excessMileageCost = excessKm * excessPerKm * numberOfCoaches;
    const crewBata = numberOfCoaches * 2 * days * 800; // 2 drivers per coach, ₹800/day
    const interstatePermits = numberOfCoaches * 3500; // Average AITP border pass

    const grossBeforeGst = basePackage + excessMileageCost + crewBata + interstatePermits;
    const gst5 = Math.round(grossBeforeGst * 0.05 * 10) / 10;
    const grandTotal = Math.round((grossBeforeGst + gst5) * 10) / 10;
    const advancePayable = Math.round((grandTotal * 0.5) * 10) / 10;

    return {
      basePackage,
      excessMileageCost,
      crewBata,
      interstatePermits,
      grossBeforeGst,
      gst5,
      grandTotal,
      advancePayable,
    };
  }
}
