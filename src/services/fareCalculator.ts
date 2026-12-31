import { SeatCategory, DeckType, FareCalculation } from '../types';

export interface DynamicFareRequest {
  baseFare: number;
  seatCategory: SeatCategory;
  deck: DeckType;
  travelDate: string; // YYYY-MM-DD
  departureTime: string; // e.g. "10:30 PM"
  isWeekend?: boolean;
  loyaltyPointsToRedeem?: number;
  isSeniorCitizen?: boolean;
  isChild?: boolean;
}

export interface DynamicFareResult {
  baseRate: number;
  deckPremium: number;
  categoryPremium: number;
  nightExpressSurcharge: number;
  weekendSurge: number;
  grossFarePerSeat: number;
  seniorConcession: number;
  childDiscount: number;
  loyaltyDiscountInr: number;
  netFareBeforeTax: number;
  gstRatePercent: number; // 5%
  gstAmount: number;
  totalPayableFare: number;
}

export class FareCalculatorEngine {
  // GST SAC 9964: Passenger transportation by road
  private static readonly GST_RATE = 0.05;
  private static readonly LOYALTY_POINT_INR_VALUE = 0.5; // 1 Point = ₹0.50

  public static calculateSeatFare(request: DynamicFareRequest): DynamicFareResult {
    const { baseFare, seatCategory, deck, travelDate, departureTime } = request;

    // 1. Deck Premiums
    let deckPremium = 0;
    if (deck === 'lower') {
      // Lower berths are preferred in Indian sleeper buses for lower lateral vibration
      deckPremium = 80;
    } else {
      deckPremium = 0;
    }

    // 2. Category Premiums
    let categoryPremium = 0;
    if (seatCategory === 'sleeper_single') {
      // Single berth (window + privacy without sharing) carries premium
      categoryPremium = 150;
    } else if (seatCategory === 'sleeper_double') {
      categoryPremium = 50;
    } else {
      // Seater
      categoryPremium = 0;
    }

    // 3. Night Express Surcharge (Departures between 9 PM and 4 AM)
    let nightExpressSurcharge = 0;
    const isNight = departureTime.toLowerCase().includes('pm') || 
      departureTime.startsWith('10') || 
      departureTime.startsWith('11') || 
      departureTime.startsWith('12') ||
      departureTime.startsWith('01') ||
      departureTime.startsWith('02') ||
      departureTime.startsWith('03');
    if (isNight) {
      nightExpressSurcharge = 40;
    }

    // 4. Weekend / High-Demand Day Surge (Friday, Saturday, Sunday)
    let weekendSurge = 0;
    const dateObj = new Date(travelDate);
    const dayOfWeek = isNaN(dateObj.getTime()) ? 5 : dateObj.getDay();
    const isFriSatSun = dayOfWeek === 0 || dayOfWeek === 5 || dayOfWeek === 6;
    if (isFriSatSun || request.isWeekend) {
      weekendSurge = Math.round(baseFare * 0.10); // 10% peak weekend adjustment
    }

    // Gross fare per seat
    const grossFarePerSeat = baseFare + deckPremium + categoryPremium + nightExpressSurcharge + weekendSurge;

    // 5. Concessions
    let seniorConcession = 0;
    if (request.isSeniorCitizen) {
      seniorConcession = Math.round(grossFarePerSeat * 0.15); // 15% senior citizen concession
    }

    let childDiscount = 0;
    if (request.isChild) {
      childDiscount = Math.round(grossFarePerSeat * 0.25); // 25% child discount
    }

    // 6. Loyalty Points Redemption
    let loyaltyDiscountInr = 0;
    if (request.loyaltyPointsToRedeem && request.loyaltyPointsToRedeem > 0) {
      const maxRedeemablePoints = 600; // Cap at ₹300 max deduction per seat
      const points = Math.min(request.loyaltyPointsToRedeem, maxRedeemablePoints);
      loyaltyDiscountInr = Math.round(points * this.LOYALTY_POINT_INR_VALUE);
    }

    const totalDeductions = seniorConcession + childDiscount + loyaltyDiscountInr;
    const netFareBeforeTax = Math.max(300, grossFarePerSeat - totalDeductions);

    // 7. Statutory 5% GST
    const gstAmount = Math.round(netFareBeforeTax * this.GST_RATE);
    const totalPayableFare = netFareBeforeTax + gstAmount;

    return {
      baseRate: baseFare,
      deckPremium,
      categoryPremium,
      nightExpressSurcharge,
      weekendSurge,
      grossFarePerSeat,
      seniorConcession,
      childDiscount,
      loyaltyDiscountInr,
      netFareBeforeTax,
      gstRatePercent: 5,
      gstAmount,
      totalPayableFare,
    };
  }

  public static calculateMultiSeatFare(
    seats: Array<{ seatNumber: string; category: SeatCategory; deck: DeckType }>,
    baseFare: number,
    travelDate: string,
    departureTime: string,
    loyaltyPointsToRedeem: number = 0
  ): FareCalculation {
    let subtotal = 0;
    let totalGst = 0;
    let totalDiscount = 0;

    // Evenly distribute loyalty points across selected seats
    const pointsPerSeat = seats.length > 0 ? Math.floor(loyaltyPointsToRedeem / seats.length) : 0;

    for (const seat of seats) {
      const result = this.calculateSeatFare({
        baseFare,
        seatCategory: seat.category,
        deck: seat.deck,
        travelDate,
        departureTime,
        loyaltyPointsToRedeem: pointsPerSeat,
      });

      subtotal += result.netFareBeforeTax;
      totalGst += result.gstAmount;
      totalDiscount += result.loyaltyDiscountInr;
    }

    const totalAmount = subtotal + totalGst;

    return {
      baseFare,
      seatCount: seats.length,
      subtotal,
      gstAmount: totalGst,
      discount: totalDiscount,
      totalAmount,
    };
  }

  public static calculateRescheduleAdjustment(
    originalFareTotal: number,
    newFareTotal: number,
    departureDateTimeIso: string
  ): {
    canReschedule: boolean;
    policyReason?: string;
    rescheduleFee: number;
    differenceAmount: number;
    additionalPaymentRequired: number;
    refundVoucherCredit: number;
    netAdjustment: number;
  } {
    const departureTime = new Date(departureDateTimeIso).getTime();
    const now = Date.now();
    const hoursRemaining = (departureTime - now) / (1000 * 60 * 60);

    if (hoursRemaining < 2) {
      return {
        canReschedule: false,
        policyReason: 'Rescheduling window closed: Trips departing within 2 hours cannot be rescheduled.',
        rescheduleFee: 0,
        differenceAmount: 0,
        additionalPaymentRequired: 0,
        refundVoucherCredit: 0,
        netAdjustment: 0,
      };
    }

    // Standard rescheduling administrative fee
    let rescheduleFee = 50; // Nominal ₹50 convenience fee
    if (hoursRemaining < 12) {
      rescheduleFee = Math.round(originalFareTotal * 0.10); // 10% fee for within 12 hours
    }

    // Difference between new journey fare and old journey fare
    const differenceAmount = newFareTotal - originalFareTotal;
    const netAdjustment = differenceAmount + rescheduleFee;

    let additionalPaymentRequired = 0;
    let refundVoucherCredit = 0;

    if (netAdjustment > 0) {
      additionalPaymentRequired = netAdjustment;
    } else {
      refundVoucherCredit = Math.abs(netAdjustment);
    }

    return {
      canReschedule: true,
      rescheduleFee,
      differenceAmount,
      additionalPaymentRequired,
      refundVoucherCredit,
      netAdjustment,
    };
  }
}
