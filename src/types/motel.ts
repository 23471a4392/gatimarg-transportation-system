@
export type RestStopAmenity = 
  | 'AIR_CONDITIONED_DINING' 
  | 'HYGIENIC_WASHROOMS' 
  | 'BABY_CARE_FEEDING_ROOM' 
  | 'DISABILITY_RAMP_ACCESS' 
  | 'COACH_PARKING_20PLUS' 
  | 'ATM_KIOSK' 
  | 'PHARMACY_FIRST_AID';

export interface HighwayRestStop {
  id: string;
  motelName: string;
  highwayCorridor: string;
  chainageKm: number;
  locationLandmark: string;
  fssaiLicenseNumber: string;
  hygieneRatingStars: number;
  amenities: RestStopAmenity[];
  fleetDiscountPercent: number;
  specialtyCuisine: string;
  contactPhone: string;
  averageRestStopMinutes: number;
}

export interface MealVoucherBooking {
  id: string;
  voucherNumber: string; // e.g. VCH-NH65-9812
  pnr: string;
  passengerName: string;
  seatNumber: string;
  motelId: string;
  motelName: string;
  mealItemName: string;
  originalPriceInr: number;
  discountedPriceInr: number;
  redemptionStatus: 'ISSUED_ACTIVE' | 'REDEEMED_AT_COUNTER' | 'EXPIRED';
  qrAuthCode: string;
  issuedTimestamp: string;
}

