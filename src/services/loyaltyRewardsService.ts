import {
  GatiMilesAccount,
  MileLedgerEntry,
  CorporateBillingAccount,
  LoyaltyTier,
  MileTransactionType,
} from '../types/loyaltyRewards';

export const INITIAL_LOYALTY_ACCOUNTS: GatiMilesAccount[] = [
  {
    membershipNumber: 'GM-2026-8812',
    passengerId: 'usr-cust-1',
    passengerName: 'K. Sitaram (Frequent Business Traveler)',
    registeredPhone: '+91 98480 55667',
    tier: 'DIAMOND',
    availableMiles: 4850,
    lifetimeMilesEarned: 11200,
    nextTierProgressPercent: 74,
    milesExpiringIn30Days: 0,
    freeBerthUpgradeVouchers: 2,
    vipLoungeAccessTokens: 4,
  },
  {
    membershipNumber: 'GM-2026-9041',
    passengerId: 'usr-cust-2',
    passengerName: 'Ananya Sharma',
    registeredPhone: '+91 98480 66778',
    tier: 'GOLD',
    availableMiles: 2150,
    lifetimeMilesEarned: 4600,
    nextTierProgressPercent: 61,
    milesExpiringIn30Days: 150,
    freeBerthUpgradeVouchers: 1,
    vipLoungeAccessTokens: 1,
  },
];

export const INITIAL_MILE_LEDGER: MileLedgerEntry[] = [
  {
    id: 'mle-01',
    membershipNumber: 'GM-2026-8812',
    transactionType: 'TRIP_BOOKING_EARNED',
    milesDelta: 165, // ₹2,200 booking * 1.5x Diamond tier
    relatedBookingPnr: 'GM-PNR-88123',
    description: 'Hyderabad MGBS to Vijayawada PNBS Volvo 9600 Multi-Axle Sleeper',
    timestamp: '2026-09-02 18:30 IST',
  },
  {
    id: 'mle-02',
    membershipNumber: 'GM-2026-8812',
    transactionType: 'EV_ECO_TRAVEL_BONUS',
    milesDelta: 50,
    relatedBookingPnr: 'GM-PNR-88123',
    description: 'Green Mobility Bonus: Clean electric/hybrid bus selection',
    timestamp: '2026-09-02 18:31 IST',
  },
  {
    id: 'mle-03',
    membershipNumber: 'GM-2026-8812',
    transactionType: 'REDEEMED_FOOD_COURT_VOUCHER',
    milesDelta: -800,
    description: 'Highway Food Court voucher at Suryapet Rest Stop (Free Deluxe Thali)',
    timestamp: '2026-08-25 12:15 IST',
  },
];

export const INITIAL_CORPORATE_ACCOUNTS: CorporateBillingAccount[] = [
  {
    corporateId: 'corp-01',
    companyName: 'Infosys Limited (Hyderabad SEZ Campus)',
    corporateGstin: '36AAACI4150G1ZV',
    authorizedDepartment: 'Corporate Travel & Facilities Desk',
    creditLimitInr: 500000,
    currentOutstandingInr: 142500,
    contractDiscountPercent: 12,
    billingCycle: 'MONTHLY_NET_30',
    contactPersonEmail: 'travel.hyderabad@infosys.com',
  },
  {
    corporateId: 'corp-02',
    companyName: 'Tata Consultancy Services (TCS Synergy Park)',
    corporateGstin: '36AAACT2828Q1ZU',
    authorizedDepartment: 'Employee Transport & Inter-Office Transit',
    creditLimitInr: 750000,
    currentOutstandingInr: 289000,
    contractDiscountPercent: 15,
    billingCycle: 'MONTHLY_NET_30',
    contactPersonEmail: 'transit.desk@tcs.com',
  },
];

export class LoyaltyRewardsService {
  /**
   * Calculates miles to earn from booking amount and tier multiplier
   */
  public static calculateMilesEarned(
    fareAmountInr: number,
    tier: LoyaltyTier,
    isEvCoach: boolean = false
  ): number {
    const baseMiles = Math.round((fareAmountInr / 100) * 5);
    let multiplier = 1.0;
    if (tier === 'GOLD') multiplier = 1.25;
    if (tier === 'DIAMOND') multiplier = 1.5;
    if (tier === 'KOHINOOR_VIP') multiplier = 2.0;

    let total = Math.round(baseMiles * multiplier);
    if (isEvCoach) total += 50; // Eco travel bonus

    return total;
  }

  /**
   * Evaluates loyalty tier progression based on lifetime miles
   */
  public static evaluateTier(lifetimeMiles: number): {
    tier: LoyaltyTier;
    milesToNextTier: number;
    progressPercent: number;
    badgeStyle: string;
  } {
    if (lifetimeMiles >= 15000) {
      return {
        tier: 'KOHINOOR_VIP',
        milesToNextTier: 0,
        progressPercent: 100,
        badgeStyle: 'bg-gold-950 text-gold-300 border-gold-600',
      };
    } else if (lifetimeMiles >= 7500) {
      const progress = Math.round(((lifetimeMiles - 7500) / 7500) * 100);
      return {
        tier: 'DIAMOND',
        milesToNextTier: 15000 - lifetimeMiles,
        progressPercent: progress,
        badgeStyle: 'bg-blue-950 text-blue-300 border-blue-600',
      };
    } else if (lifetimeMiles >= 2500) {
      const progress = Math.round(((lifetimeMiles - 2500) / 5000) * 100);
      return {
        tier: 'GOLD',
        milesToNextTier: 7500 - lifetimeMiles,
        progressPercent: progress,
        badgeStyle: 'bg-amber-950 text-amber-300 border-amber-600',
      };
    } else {
      const progress = Math.round((lifetimeMiles / 2500) * 100);
      return {
        tier: 'SILVER',
        milesToNextTier: 2500 - lifetimeMiles,
        progressPercent: progress,
        badgeStyle: 'bg-charcoal-800 text-charcoal-300 border-charcoal-600',
      };
    }
  }
}
