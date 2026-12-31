export type BagHoldBaySection = 'LOWER_FRONT_LEFT' | 'LOWER_FRONT_RIGHT' | 'LOWER_REAR_BAY' | 'CABIN_OVERHEAD_RACK';

export type LuggageSecurityStatus = 
  | 'SEAL_INTACT_VERIFIED'
  | 'WEIGHT_SURCHARGE_COLLECTED'
  | 'LOADED_IN_BELLY_HOLD'
  | 'UNLOADED_TERMINAL_BAGGAGE_CLAIM'
  | 'TRANSFERRED_TO_COURIER_REDELIVERY'
  | 'TAMPER_ALERT_INVESTIGATION';

export interface SmartRfidBaggageTag {
  bagTagBarcode: string; // e.g. GM-BAG-2026-90412
  rfidChipUid: string; // e.g. EPC-96-GEN2-E200
  pnrNumber: string;
  passengerName: string;
  passengerPhone: string;
  seatBerthNumber: string;
  weightKg: number;
  excessWeightSurchargeInr: number;
  allocatedHoldSection: BagHoldBaySection;
  tamperSealNumber: string; // e.g. SEAL-RED-88912
  isFragileCargo: boolean;
  securityStatus: LuggageSecurityStatus;
  scannedAtBoardingTerminal: string;
  claimedAtArrivalTerminal?: string;
  courierTrackingAirwayBill?: string;
  registeredTimestamp: string;
}

export interface CourierRedeliveryDispatch {
  dispatchId: string;
  bagTagBarcode: string;
  passengerName: string;
  deliveryStreetAddress: string;
  destinationCity: string;
  pinCode: string;
  courierPartner: 'BLUEDART_EXPRESS' | 'DTDC_AIR_CARGO' | 'DELHIVERY_LOGISTICS';
  airwayBillNumber: string; // AWB-99120488
  consignmentWeightKg: number;
  deliveryFeeInr: number;
  dispatchStatus: 'MANIFEST_PRINTED' | 'HANDED_OVER_TO_COURIER' | 'OUT_FOR_DELIVERY' | 'DELIVERED_PASSENGER_ACK';
  estimatedDeliveryDate: string;
}
