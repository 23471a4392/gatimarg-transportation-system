export type LoyaltyTier = 'SILVER' | 'GOLD' | 'DIAMOND' | 'KOHINOOR_VIP';

export type MileTransactionType = 
  | 'TRIP_BOOKING_EARNED' 
  | 'EV_ECO_TRAVEL_BONUS' 
  | 'REDEEMED_TICKET_DISCOUNT' 
  | 'REDEEMED_BERTH_UPGRADE' 
  | 'REDEEMED_FOOD_COURT_VOUCHER';

export interface GatiMilesAccount {
  membershipNumber: string; // e.g. GM-2026-8812
  passengerId: string;
  passengerName: string;
  registeredPhone: string;
  tier: LoyaltyTier;
  availableMiles: number;
  lifetimeMilesEarned: number;
  nextTierProgressPercent: number;
  milesExpiringIn30Days: number;
  freeBerthUpgradeVouchers: number;
  vipLoungeAccessTokens: number;
}

export interface MileLedgerEntry {
  id: string;
  membershipNumber: string;
  transactionType: MileTransactionType;
  milesDelta: number; // e.g. +125 or -500
  relatedBookingPnr?: string;
  description: string;
  timestamp: string;
}

export interface CorporateBillingAccount {
  corporateId: string;
  companyName: string;
  corporateGstin: string;
  authorizedDepartment: string;
  creditLimitInr: number;
  currentOutstandingInr: number;
  contractDiscountPercent: number;
  billingCycle: 'MONTHLY_NET_30';
  contactPersonEmail: string;
}
