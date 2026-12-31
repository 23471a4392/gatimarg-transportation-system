import {
  LostLuggageCourierDispatch,
  CourierPartnerAgency,
  LostCourierDeliveryStatus,
} from '../types/lostLuggageCourier';

export const INITIAL_COURIER_DISPATCHES: LostLuggageCourierDispatch[] = [
  {
    dispatchDocketNumber: 'LUG-DISP-2026-0810',
    foundItemVaultTagId: 'LF-2026-042',
    itemDescription: 'Lenovo ThinkPad X1 Carbon (Grey sleeve, recovered from Upper Berth U-02)',
    recoveredTripCode: 'HYD-VJA-EXP-01',
    ownerPassengerName: 'Suresh Nambiar',
    ownerContactPhone: '+91 98480 55102',
    recipientShippingAddress: 'Flat 402, Aditya Elite, Madhapur, Hyderabad - 500081',
    courierAgency: 'BLUE_DART_EXPRESS',
    courierAirwayBillAwb: 'BD-881204910-IN',
    weightKg: 2.4,
    courierShippingChargeInr: 450,
    transitInsuranceDeclaredValueInr: 75000,
    aadhaarOtpVerificationTimestamp: '2026-09-02 17:30 IST',
    status: 'SAFELY_DELIVERED_TO_OWNER',
    dispatchVaultOfficerName: 'P. Subba Rao (Vault In-Charge)',
    dispatchedDate: '2026-09-02',
    estimatedDeliveryDate: '2026-09-03',
  },
  {
    dispatchDocketNumber: 'LUG-DISP-2026-0811',
    foundItemVaultTagId: 'LF-2026-049',
    itemDescription: 'American Tourister Maroon Trolley Suitcase (Recovered from Belly Hold Bay 2)',
    recoveredTripCode: 'VJA-HYD-DLX-02',
    ownerPassengerName: 'M. Padmavathi',
    ownerContactPhone: '+91 98480 33819',
    recipientShippingAddress: 'H.No 12-4-88, Arundelpet 4th Line, Guntur - 522002',
    courierAgency: 'DTDC_AIR_CARGO',
    courierAirwayBillAwb: 'DTDC-VJA-991204',
    weightKg: 14.5,
    courierShippingChargeInr: 880,
    transitInsuranceDeclaredValueInr: 25000,
    aadhaarOtpVerificationTimestamp: '2026-09-03 10:15 IST',
    status: 'OUT_FOR_DOORSTEP_DELIVERY',
    dispatchVaultOfficerName: 'P. Subba Rao (Vault In-Charge)',
    dispatchedDate: '2026-09-03',
    estimatedDeliveryDate: '2026-09-04',
  },
];

export class LostLuggageCourierService {
  /**
   * Computes shipping and insurance charges
   */
  public static calculateShipping(weightKg: number, declaredValue: number): number {
    const base = 200;
    const weightFee = Math.round(weightKg * 45);
    const insurance = Math.round(declaredValue * 0.005);
    return base + weightFee + insurance;
  }
}
