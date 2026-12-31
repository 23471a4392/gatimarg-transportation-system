export type CourierPartnerAgency = 'BLUE_DART_EXPRESS' | 'DTDC_AIR_CARGO' | 'DELHIVERY_SURFACE' | 'SPEED_POST_INDIA';

export type LostCourierDeliveryStatus = 
  | 'VAULT_DISPATCH_PENDING'
  | 'PICKED_UP_BY_COURIER'
  | 'OUT_FOR_DOORSTEP_DELIVERY'
  | 'SAFELY_DELIVERED_TO_OWNER';

export interface LostLuggageCourierDispatch {
  dispatchDocketNumber: string; // e.g. LUG-DISP-2026-0810
  foundItemVaultTagId: string; // e.g. LF-2026-904
  itemDescription: string;
  recoveredTripCode: string;
  ownerPassengerName: string;
  ownerContactPhone: string;
  recipientShippingAddress: string;
  courierAgency: CourierPartnerAgency;
  courierAirwayBillAwb: string; // e.g. BD-881204910
  weightKg: number;
  courierShippingChargeInr: number;
  transitInsuranceDeclaredValueInr: number;
  aadhaarOtpVerificationTimestamp: string;
  status: LostCourierDeliveryStatus;
  dispatchVaultOfficerName: string;
  dispatchedDate: string;
  estimatedDeliveryDate: string;
}
