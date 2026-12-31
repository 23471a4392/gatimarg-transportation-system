import React, { useState } from 'react';
import {
  GatiMilesAccount,
  MileLedgerEntry,
  CorporateBillingAccount,
  LoyaltyTier,
} from '../../types/loyaltyRewards';
import {
  INITIAL_LOYALTY_ACCOUNTS,
  INITIAL_MILE_LEDGER,
  INITIAL_CORPORATE_ACCOUNTS,
  LoyaltyRewardsService,
} from '../../services/loyaltyRewardsService';
import {
  Award,
  Crown,
  Sparkles,
  Gift,
  CheckCircle2,
  Building,
  CreditCard,
  History,
  TrendingUp,
  Tag,
  Coffee,
  Ticket,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';

export const GatiMilesLoyaltyPortal: React.FC = () => {
  const [account, setAccount] = useState<GatiMilesAccount>(INITIAL_LOYALTY_ACCOUNTS[0]);
  const [ledger, setLedger] = useState<MileLedgerEntry[]>(INITIAL_MILE_LEDGER);
  const [corporateAccounts, setCorporateAccounts] = useState<CorporateBillingAccount[]>(INITIAL_CORPORATE_ACCOUNTS);
  const [activeTab, setActiveTab] = useState<'rewards' | 'ledger' | 'corporate'>('rewards');
  const [redemptionFeedback, setRedemptionFeedback] = useState<string | null>(null);

  const tierMeta = LoyaltyRewardsService.evaluateTier(account.lifetimeMilesEarned);

  const handleRedeemReward = (rewardTitle: string, milesCost: number) => {
    if (account.availableMiles < milesCost) {
      alert(`Insufficient GatiMiles! You need ${milesCost} miles, but have ${account.availableMiles} miles.`);
      return;
    }

    const newLedgerEntry: MileLedgerEntry = {
      id: `mle-${Date.now()}`,
      membershipNumber: account.membershipNumber,
      transactionType: rewardTitle.includes('Food') ? 'REDEEMED_FOOD_COURT_VOUCHER' : 'REDEEMED_BERTH_UPGRADE',
      milesDelta: -milesCost,
      description: `Redeemed: ${rewardTitle}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
    };

    setAccount({
      ...account,
      availableMiles: account.availableMiles - milesCost,
      freeBerthUpgradeVouchers: rewardTitle.includes('Berth') ? account.freeBerthUpgradeVouchers + 1 : account.freeBerthUpgradeVouchers,
    });

    setLedger([newLedgerEntry, ...ledger]);
    setRedemptionFeedback(`Successfully redeemed ${rewardTitle}! ${milesCost} GatiMiles debited. Voucher code sent to registered mobile.`);
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Crown className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              GatiMiles™ Frequent Rider Loyalty Program & Corporate Travel Desk
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Tier progression, free berth upgrades, eco-mile bonuses & corporate GST tax invoicing
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('rewards'); setRedemptionFeedback(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'rewards'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            My GatiMiles & Rewards
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('ledger'); setRedemptionFeedback(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'ledger'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Miles Ledger ({ledger.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('corporate'); setRedemptionFeedback(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'corporate'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Building className="w-3.5 h-3.5" />
            <span>Corporate Travel Desk</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Member Card & Rewards Catalog */}
      {activeTab === 'rewards' && (
        <div className="space-y-6">
          {redemptionFeedback && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-1 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>REWARD REDEEMED</span>
              </div>
              <p>{redemptionFeedback}</p>
            </div>
          )}

          {/* Member Card */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-charcoal-950 via-burgundy-950/40 to-charcoal-950 border border-gold-500/40 shadow-2xl relative overflow-hidden font-mono">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center space-x-2">
                  <Crown className="w-5 h-5 text-gold-400" />
                  <span className="text-xs font-bold text-gold-400 uppercase tracking-widest">GatiMiles Privilege Pass</span>
                </div>
                <h3 className="text-xl font-bold text-ivory-100 mt-1">{account.passengerName}</h3>
                <div className="text-xs text-charcoal-400 mt-0.5">Membership: <strong className="text-ivory-200">{account.membershipNumber}</strong></div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <span className="text-[10px] text-charcoal-400 uppercase block">Available Balance</span>
                  <div className="text-2xl font-bold text-gold-400">{account.availableMiles.toLocaleString()} <span className="text-xs font-sans text-ivory-200">Miles</span></div>
                </div>

                <span className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase border ${tierMeta.badgeStyle}`}>
                  {account.tier} TIER
                </span>
              </div>
            </div>

            {/* Tier Progress */}
            <div className="mt-5 pt-4 border-t border-charcoal-800 space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-charcoal-400 font-sans">Progress to Next Tier ({tierMeta.tier === 'KOHINOOR_VIP' ? 'Max Tier' : 'Diamond $\rightarrow$ Kohinoor'}):</span>
                <strong className="text-gold-400">{tierMeta.progressPercent}%</strong>
              </div>
              <div className="w-full bg-charcoal-900 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gold-500 h-full rounded-full transition-all"
                  style={{ width: `${tierMeta.progressPercent}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-charcoal-500">
                <span>Lifetime Earned: {account.lifetimeMilesEarned.toLocaleString()} Miles</span>
                {tierMeta.milesToNextTier > 0 && <span>{tierMeta.milesToNextTier.toLocaleString()} miles to next milestone</span>}
              </div>
            </div>

            {/* Privilege Vouchers in Wallet */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-3 border-t border-charcoal-800 text-xs">
              <div className="p-2.5 rounded-xl bg-charcoal-900/80 border border-charcoal-800">
                <span className="text-[10px] text-charcoal-400 block">Upgrade Vouchers</span>
                <strong className="text-emerald-400 text-sm">{account.freeBerthUpgradeVouchers} Free</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-charcoal-900/80 border border-charcoal-800">
                <span className="text-[10px] text-charcoal-400 block">Lounge Passes</span>
                <strong className="text-gold-400 text-sm">{account.vipLoungeAccessTokens} Visits</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-charcoal-900/80 border border-charcoal-800">
                <span className="text-[10px] text-charcoal-400 block">Multiplier</span>
                <strong className="text-ivory-100 text-sm">1.5x Earn Rate</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-charcoal-900/80 border border-charcoal-800">
                <span className="text-[10px] text-charcoal-400 block">Expiring in 30d</span>
                <strong className="text-charcoal-300 text-sm">{account.milesExpiringIn30Days} Miles</strong>
              </div>
            </div>
          </div>

          {/* Redemption Catalog */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
              Exclusive GatiMiles Rewards Redemption Catalog
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Reward 1 */}
              <div className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3 flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded-xl bg-gold-950/60 border border-gold-600/40 flex items-center justify-center text-gold-400 mb-2">
                    <Tag className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm font-bold text-ivory-100">₹250 Instant Fare Discount</h4>
                  <p className="text-xs text-charcoal-400 mt-1 font-sans">
                    Apply against any AC sleeper or semi-sleeper booking across Telangana and AP.
                  </p>
                </div>
                <div className="pt-3 border-t border-charcoal-850 flex items-center justify-between">
                  <span className="text-xs font-bold text-gold-400 font-mono">500 Miles</span>
                  <button
                    type="button"
                    onClick={() => handleRedeemReward('₹250 Instant Fare Discount', 500)}
                    className="px-3 py-1.5 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 text-xs font-bold transition"
                  >
                    Redeem
                  </button>
                </div>
              </div>

              {/* Reward 2 */}
              <div className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3 flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded-xl bg-amber-950/60 border border-amber-600/40 flex items-center justify-center text-amber-400 mb-2">
                    <Coffee className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm font-bold text-ivory-100">Highway Deluxe Thali Meal</h4>
                  <p className="text-xs text-charcoal-400 mt-1 font-sans">
                    Complimentary hot South/North Indian Thali at verified Suryapet Motel partner halt.
                  </p>
                </div>
                <div className="pt-3 border-t border-charcoal-850 flex items-center justify-between">
                  <span className="text-xs font-bold text-gold-400 font-mono">800 Miles</span>
                  <button
                    type="button"
                    onClick={() => handleRedeemReward('Highway Deluxe Thali Meal', 800)}
                    className="px-3 py-1.5 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 text-xs font-bold transition"
                  >
                    Redeem
                  </button>
                </div>
              </div>

              {/* Reward 3 */}
              <div className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3 flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded-xl bg-blue-950/60 border border-blue-600/40 flex items-center justify-center text-blue-400 mb-2">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm font-bold text-ivory-100">Guaranteed Sleeper Upgrade</h4>
                  <p className="text-xs text-charcoal-400 mt-1 font-sans">
                    Upgrade from upper berth to premium lower single berth on Volvo 9600 Multi-Axle.
                  </p>
                </div>
                <div className="pt-3 border-t border-charcoal-850 flex items-center justify-between">
                  <span className="text-xs font-bold text-gold-400 font-mono">1,200 Miles</span>
                  <button
                    type="button"
                    onClick={() => handleRedeemReward('Guaranteed Sleeper Upgrade', 1200)}
                    className="px-3 py-1.5 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 text-xs font-bold transition"
                  >
                    Redeem
                  </button>
                </div>
              </div>

              {/* Reward 4 */}
              <div className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3 flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded-xl bg-emerald-950/60 border border-emerald-600/40 flex items-center justify-center text-emerald-400 mb-2">
                    <Ticket className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm font-bold text-ivory-100">100% Free Intercity Ticket</h4>
                  <p className="text-xs text-charcoal-400 mt-1 font-sans">
                    Full zero-rupee ticket voucher on Hyderabad $\leftrightarrow$ Vijayawada corridor.
                  </p>
                </div>
                <div className="pt-3 border-t border-charcoal-850 flex items-center justify-between">
                  <span className="text-xs font-bold text-gold-400 font-mono">2,000 Miles</span>
                  <button
                    type="button"
                    onClick={() => handleRedeemReward('100% Free Intercity Ticket', 2000)}
                    className="px-3 py-1.5 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 text-xs font-bold transition"
                  >
                    Redeem
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: Miles Ledger */}
      {activeTab === 'ledger' && (
        <div className="space-y-3 font-mono text-xs">
          <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
            <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
              Recent GatiMiles Earn & Burn Audit Ledger
            </h3>

            <div className="space-y-2">
              {ledger.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-charcoal-900 border border-charcoal-800 flex items-center justify-between"
                >
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-ivory-100">{item.description}</span>
                      {item.relatedBookingPnr && (
                        <span className="text-[10px] text-charcoal-400">PNR: {item.relatedBookingPnr}</span>
                      )}
                    </div>
                    <div className="text-[10px] text-charcoal-500 mt-0.5">{item.timestamp}</div>
                  </div>

                  <div className="text-right">
                    <span className={`text-sm font-bold ${item.milesDelta > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {item.milesDelta > 0 ? `+${item.milesDelta}` : item.milesDelta} Miles
                    </span>
                    <div className="text-[9px] text-charcoal-400 uppercase">{item.transactionType.replace(/_/g, ' ')}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: Corporate Travel Desk */}
      {activeTab === 'corporate' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {corporateAccounts.map((corp) => (
              <div
                key={corp.corporateId}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{corp.companyName}</span>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">GSTIN: {corp.corporateGstin}</div>
                  </div>

                  <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-blue-950 text-blue-400 border border-blue-800">
                    {corp.contractDiscountPercent}% CORPORATE REBATE
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-[11px] space-y-1">
                  <div className="flex justify-between text-charcoal-400">
                    <span>Authorized Department:</span>
                    <span className="text-ivory-100">{corp.authorizedDepartment}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Credit Limit:</span>
                    <span className="text-ivory-100">₹{corp.creditLimitInr.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Current Outstanding:</span>
                    <strong className="text-amber-400">₹{corp.currentOutstandingInr.toLocaleString()}</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Terms:</span>
                    <span className="text-emerald-400">{corp.billingCycle}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Travel Desk Email:</span>
                    <span className="text-gold-400">{corp.contactPersonEmail}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
