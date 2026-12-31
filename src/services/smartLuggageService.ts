import {
  SmartRfidBaggageTag,
  CourierRedeliveryDispatch,
  LuggageSecurityStatus,
  BagHoldBaySection,
} from '../types/smartLuggage';

export const INITIAL_SMART_BAG_TAGS: SmartRfidBaggageTag[] = [
  {
    bagTagBarcode: 'GM-BAG-2026-88101',
    rfidChipUid: 'EPC-96-GEN2-E200-4410',
    pnrNumber: 'GM-PNR-88123',
    passengerName: 'K. Sitaram',
    passengerPhone: '+91 98480 55667',
    seatBerthNumber: 'L-04 (Lower Sleeper)',
    weightKg: 22.5, // 7.5 kg excess over 15kg
    excessWeightSurchargeInr: 375, // ₹50/kg
    allocatedHoldSection: 'LOWER_FRONT_LEFT',
    tamperSealNumber: 'SEAL-RED-99012',
    isFragileCargo: true,
    securityStatus: 'LOADED_IN_BELLY_HOLD',
    scannedAtBoardingTerminal: 'Hyderabad MGBS Bay-04',
    registeredTimestamp: '2026-09-03 12:45 IST',
  },
  {
    bagTagBarcode: 'GM-BAG-2026-88102',
    rfidChipUid: 'EPC-96-GEN2-E200-4411',
    pnrNumber: 'GM-PNR-88124',
    passengerName: 'P. Somalingam',
    passengerPhone: '+91 98480 77889',
    seatBerthNumber: 'U-07 (Upper Sleeper)',
    weightKg: 14.0,
    excessWeightSurchargeInr: 0,
    allocatedHoldSection: 'LOWER_REAR_BAY',
    tamperSealNumber: 'SEAL-BLUE-88210',
    isFragileCargo: false,
    securityStatus: 'UNLOADED_TERMINAL_BAGGAGE_CLAIM',
    scannedAtBoardingTerminal: 'Hyderabad MGBS Bay-04',
    claimedAtArrivalTerminal: 'Vijayawada PNBS Platform-02',
    registeredTimestamp: '2026-09-03 13:00 IST',
  },
  {
    bagTagBarcode: 'GM-BAG-2026-88103',
    rfidChipUid: 'EPC-96-GEN2-E200-4412',
    pnrNumber: 'GM-PNR-88125',
    passengerName: 'Ananya Sharma',
    passengerPhone: '+91 98480 66778',
    seatBerthNumber: 'L-02',
    weightKg: 18.0,
    excessWeightSurchargeInr: 150,
    allocatedHoldSection: 'LOWER_FRONT_RIGHT',
    tamperSealNumber: 'SEAL-RED-99055',
    isFragileCargo: true,
    securityStatus: 'TRANSFERRED_TO_COURIER_REDELIVERY',
    scannedAtBoardingTerminal: 'Hyderabad MGBS Bay-04',
    courierTrackingAirwayBill: 'AWB-BLUEDART-994102',
    registeredTimestamp: '2026-09-02 20:15 IST',
  },
];

export const INITIAL_COURIER_DISPATCHES: CourierRedeliveryDispatch[] = [
  {
    dispatchId: 'cd-01',
    bagTagBarcode: 'GM-BAG-2026-88103',
    passengerName: 'Ananya Sharma',
    deliveryStreetAddress: 'Flat 402, Sai Balaji Enclave, Benz Circle',
    destinationCity: 'Vijayawada',
    pinCode: '520010',
    courierPartner: 'BLUEDART_EXPRESS',
    airwayBillNumber: 'AWB-BLUEDART-994102',
    consignmentWeightKg: 18.0,
    deliveryFeeInr: 450,
    dispatchStatus: 'OUT_FOR_DELIVERY',
    estimatedDeliveryDate: '2026-09-03 (Today by 18:00)',
  },
];

export class SmartLuggageService {
  /**
   * Calculates excess baggage fee based on weight
   */
  public static calculateLuggageCost(weightKg: number): {
    excessWeightKg: number;
    excessSurchargeInr: number;
  } {
    const freeAllowanceKg = 15;
    const excessWeightKg = Math.max(0, Math.round((weightKg - freeAllowanceKg) * 10) / 10);
    const excessSurchargeInr = Math.round(excessWeightKg * 50); // ₹50/kg

    return { excessWeightKg, excessSurchargeInr };
  }
}
