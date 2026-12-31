import { RouteStage, EtmIssuedTicket, PassengerConcessionType } from '../types/etm';

export const NH65_ROUTE_STAGES: RouteStage[] = [
  { stageIndex: 0, stageName: 'Hyderabad (MGBS Central)', distanceKm: 0, adultFareFromOriginInr: 0 },
  { stageIndex: 1, stageName: 'L.B. Nagar Ring Road', distanceKm: 15, adultFareFromOriginInr: 40 },
  { stageIndex: 2, stageName: 'Choutuppal Toll Gate', distanceKm: 55, adultFareFromOriginInr: 120 },
  { stageIndex: 3, stageName: 'Nakrekal Bypass', distanceKm: 105, adultFareFromOriginInr: 220 },
  { stageIndex: 4, stageName: 'Suryapet Highway Junction', distanceKm: 135, adultFareFromOriginInr: 290 },
  { stageIndex: 5, stageName: 'Kodad Town Terminal', distanceKm: 180, adultFareFromOriginInr: 380 },
  { stageIndex: 6, stageName: 'Nandigama Cross Road', distanceKm: 225, adultFareFromOriginInr: 470 },
  { stageIndex: 7, stageName: 'Gollapudi Interchange', distanceKm: 265, adultFareFromOriginInr: 540 },
  { stageIndex: 8, stageName: 'Vijayawada (PNBS Bus Station)', distanceKm: 275, adultFareFromOriginInr: 580 },
];

export const INITIAL_ETM_TICKETS: EtmIssuedTicket[] = [
  {
    id: 'etm-1',
    ticketNumber: 'ETM-2026-08101',
    machineSerial: 'VERIFONE-ETM-7701',
    tripCode: 'GM-HYD-VJA-01',
    busVehicleNumber: 'TS 09 UA 7788',
    conductorId: 'usr-cnd-1',
    conductorName: 'V. Krishna Murthy',
    fromStage: 'Hyderabad (MGBS Central)',
    toStage: 'Vijayawada (PNBS Bus Station)',
    distanceKm: 275,
    adultCount: 2,
    childCount: 0,
    concessionType: 'GENERAL_ADULT',
    luggageKg: 10,
    luggageFareInr: 0,
    ticketFareInr: 1105,
    gst5Inr: 55,
    totalFareInr: 1160,
    paymentMode: 'UPI_QR',
    timestamp: '2026-09-03 14:15 IST',
  },
  {
    id: 'etm-2',
    ticketNumber: 'ETM-2026-08102',
    machineSerial: 'VERIFONE-ETM-7701',
    tripCode: 'GM-HYD-VJA-01',
    busVehicleNumber: 'TS 09 UA 7788',
    conductorId: 'usr-cnd-1',
    conductorName: 'V. Krishna Murthy',
    fromStage: 'L.B. Nagar Ring Road',
    toStage: 'Suryapet Highway Junction',
    distanceKm: 120,
    adultCount: 1,
    childCount: 1,
    concessionType: 'CHILD_HALF_TICKET',
    luggageKg: 25,
    luggageFareInr: 15,
    ticketFareInr: 360,
    gst5Inr: 18,
    totalFareInr: 378,
    paymentMode: 'CASH',
    timestamp: '2026-09-03 14:40 IST',
  },
];

export class EtmService {
  /**
   * Calculates stage fare between two chosen stages
   */
  public static calculateStageFare(
    fromIndex: number,
    toIndex: number,
    adultCount: number,
    childCount: number,
    concession: PassengerConcessionType,
    excessLuggageKg: number
  ): {
    distanceKm: number;
    baseAdultTicketInr: number;
    concessionDiscountPercent: number;
    paxSubtotalInr: number;
    luggageFareInr: number;
    gst5Inr: number;
    totalPayableInr: number;
  } {
    const fromStage = NH65_ROUTE_STAGES[fromIndex] || NH65_ROUTE_STAGES[0];
    const toStage = NH65_ROUTE_STAGES[toIndex] || NH65_ROUTE_STAGES[NH65_ROUTE_STAGES.length - 1];

    const distanceKm = Math.abs(toStage.distanceKm - fromStage.distanceKm);
    // Standard fare rate: ~₹2.10 per km
    const baseAdultTicketInr = Math.max(30, Math.round(distanceKm * 2.1));

    let discountPercent = 0;
    if (concession === 'SENIOR_CITIZEN') discountPercent = 20;
    if (concession === 'STUDENT_PASS') discountPercent = 50;
    if (concession === 'DIFFERENTLY_ABLED') discountPercent = 50;

    const discountedAdultFare = Math.round(baseAdultTicketInr * (1 - discountPercent / 100));
    const childFare = Math.round(baseAdultTicketInr * 0.5);

    const paxSubtotalInr = (discountedAdultFare * adultCount) + (childFare * childCount);
    const luggageFareInr = excessLuggageKg > 0 ? excessLuggageKg * 3 : 0; // ₹3 per excess kg

    const subtotal = paxSubtotalInr + luggageFareInr;
    const gst5Inr = Math.round(subtotal * 0.05);
    const totalPayableInr = subtotal + gst5Inr;

    return {
      distanceKm,
      baseAdultTicketInr,
      concessionDiscountPercent: discountPercent,
      paxSubtotalInr,
      luggageFareInr,
      gst5Inr,
      totalPayableInr,
    };
  }
}
