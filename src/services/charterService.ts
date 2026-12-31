import { CharterContractBooking, CharterTourType } from '../types/charter';

export const INITIAL_CHARTER_CONTRACTS: CharterContractBooking[] = [
  {
    id: 'cht-1',
    contractCode: 'CHT-2026-0819',
    clientName: 'Suresh Chandran (VP Operations)',
    organizationName: 'Tata Consultancy Services Ltd. (Gachibowli)',
    clientPhone: '+91 98490 22119',
    clientEmail: 'suresh.c@tcs.com',
    tourType: 'CORPORATE_SHUTTLE_CONTRACT',
    startDate: '2026-09-10',
    endDate: '2026-09-12',
    totalTourDays: 3,
    pickupCity: 'Hyderabad (Hitec City)',
    destinationRoute: 'Hyderabad - Suryapet - Vijayawada Tech Summit & Return',
    estimatedKm: 650,
    billableKm: 900, // 3 days * 300 km min = 900 km
    busType: 'Volvo 9600 Multi-Axle AC Sleeper (36 Berths)',
    busVehicleNumber: 'TS 09 UA 7788',
    ratePerKmInr: 68,
    crewBattaInr: 4800, // 3 days * 800 * 2 crew
    tollPermitEstInr: 4500,
    subtotalInr: 70500,
    gst5Inr: 3525,
    totalContractValueInr: 74025,
    advanceDepositInr: 25000,
    balanceDueInr: 49025,
    status: 'ADVANCE_CONFIRMED',
    itinerarySummary: 'Executive delegation transit for leadership annual conference. VIP onboard Wi-Fi and meal catering requested.',
    timestamp: '2026-09-02 11:30 IST',
  },
  {
    id: 'cht-2',
    contractCode: 'CHT-2026-0820',
    clientName: 'N. Venkatasubbaiah',
    organizationName: 'Sri Venkateswara Bhakta Samajam',
    clientPhone: '+91 94401 55620',
    clientEmail: 'venkat.samajam@gmail.com',
    tourType: 'PILGRIMAGE_TEMPLE_CIRCUIT',
    startDate: '2026-09-15',
    endDate: '2026-09-18',
    totalTourDays: 4,
    pickupCity: 'Hyderabad (Dilsukhnagar)',
    destinationRoute: 'Hyderabad - Srisailam - Tirupati - Kanaka Durga Vijayawada - Hyderabad',
    estimatedKm: 1350,
    billableKm: 1350, // 1350 km > 1200 km min
    busType: 'Scania Metrolink High-Deck 49-Seater Luxury',
    busVehicleNumber: 'TS 08 UB 9900',
    ratePerKmInr: 62,
    crewBattaInr: 6400,
    tollPermitEstInr: 6800,
    subtotalInr: 96900,
    gst5Inr: 4845,
    totalContractValueInr: 101745,
    advanceDepositInr: 35000,
    balanceDueInr: 66745,
    status: 'COACH_ASSIGNED',
    itinerarySummary: 'Devotee senior citizen temple tour. Special halts at highway motel food courts and pre-booked darshan slots.',
    timestamp: '2026-09-03 09:15 IST',
  },
];

export class CharterContractService {
  /**
   * Computes standardized charter contract quotation
   */
  public static calculateCharterQuote(
    totalDays: number,
    estimatedKm: number,
    ratePerKmInr: number,
    tollPermitEstimateInr: number
  ): {
    billableKm: number;
    baseKmCostInr: number;
    crewBattaInr: number;
    subtotalInr: number;
    gst5Inr: number;
    totalContractValueInr: number;
    recommendedAdvanceInr: number;
  } {
    const minBillableKm = totalDays * 300; // Standard 300 km/day minimum
    const billableKm = Math.max(estimatedKm, minBillableKm);
    const baseKmCostInr = billableKm * ratePerKmInr;
    const crewBattaInr = totalDays * 800 * 2; // ₹800/day * 2 crew (Driver + Conductor)
    const subtotalInr = baseKmCostInr + crewBattaInr + tollPermitEstimateInr;
    const gst5Inr = Math.round(subtotalInr * 0.05); // 5% GST for passenger transport without ITC
    const totalContractValueInr = subtotalInr + gst5Inr;
    const recommendedAdvanceInr = Math.round(totalContractValueInr * 0.25); // 25% Advance

    return {
      billableKm,
      baseKmCostInr,
      crewBattaInr,
      subtotalInr,
      gst5Inr,
      totalContractValueInr,
      recommendedAdvanceInr,
    };
  }
}
