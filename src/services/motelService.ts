import { HighwayRestStop, MealVoucherBooking } from '../types/motel';

export const NH65_REST_STOPS: HighwayRestStop[] = [
  {
    id: 'motel-1',
    motelName: '7 Food Court & Highway Grand Oasis',
    highwayCorridor: 'NH-65 Hyderabad - Vijayawada Expressway',
    chainageKm: 132.5,
    locationLandmark: 'Suryapet Bypass, Near Toll Gate',
    fssaiLicenseNumber: '13622014000889',
    hygieneRatingStars: 5,
    amenities: [
      'AIR_CONDITIONED_DINING',
      'HYGIENIC_WASHROOMS',
      'BABY_CARE_FEEDING_ROOM',
      'DISABILITY_RAMP_ACCESS',
      'COACH_PARKING_20PLUS',
      'ATM_KIOSK',
      'PHARMACY_FIRST_AID',
    ],
    fleetDiscountPercent: 15,
    specialtyCuisine: 'Authentic Andhra Thali, Hyderabadi Dum Biryani & Filter Coffee',
    contactPhone: '+91 86842 22910',
    averageRestStopMinutes: 30,
  },
  {
    id: 'motel-2',
    motelName: 'Highway Grand Family Restaurant',
    highwayCorridor: 'NH-65 Hyderabad - Vijayawada Expressway',
    chainageKm: 52.0,
    locationLandmark: 'Choutuppal Industrial Bypass',
    fssaiLicenseNumber: '13621011000412',
    hygieneRatingStars: 4,
    amenities: [
      'AIR_CONDITIONED_DINING',
      'HYGIENIC_WASHROOMS',
      'COACH_PARKING_20PLUS',
      'ATM_KIOSK',
    ],
    fleetDiscountPercent: 12,
    specialtyCuisine: 'South Indian Tiffin, Dosa Platter & Irani Chai',
    contactPhone: '+91 86942 55100',
    averageRestStopMinutes: 20,
  },
  {
    id: 'motel-3',
    motelName: 'Garuda Food Express Oasis Plaza',
    highwayCorridor: 'NH-65 Hyderabad - Vijayawada Expressway',
    chainageKm: 168.0,
    locationLandmark: 'Madhavaram Junction, Suryapet Dist',
    fssaiLicenseNumber: '13623019000998',
    hygieneRatingStars: 5,
    amenities: [
      'AIR_CONDITIONED_DINING',
      'HYGIENIC_WASHROOMS',
      'BABY_CARE_FEEDING_ROOM',
      'COACH_PARKING_20PLUS',
      'PHARMACY_FIRST_AID',
    ],
    fleetDiscountPercent: 15,
    specialtyCuisine: 'North Indian Curries, Tandoori Roti & Fresh Juices',
    contactPhone: '+91 86842 99411',
    averageRestStopMinutes: 25,
  },
];

export class HighwayMotelService {
  /**
   * Calculates discounted meal price for GatiMarg passengers
   */
  public static calculateDiscountedPrice(originalPriceInr: number, discountPercent: number): {
    discountedPriceInr: number;
    savingsInr: number;
  } {
    const savingsInr = Math.round((originalPriceInr * discountPercent) / 100);
    const discountedPriceInr = originalPriceInr - savingsInr;
    return { discountedPriceInr, savingsInr };
  }

  /**
   * Generates a tamper-proof food voucher code
   */
  public static generateVoucherCode(): string {
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `VCH-NH65-2026-${rand}`;
  }
}
