import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { 
  Award, 
  Sparkles, 
  TrendingUp, 
  Clock, 
  Gift, 
  ShieldCheck,
  ChevronRight,
  ArrowUpRight,
  ArrowDownLeft
} from 'lucide-react';

export const LoyaltyRewardsCard: React.FC = () => {
  const { loyaltyAccounts, currentUser } = useStore();
  const [showLedger, setShowLedger] = useState(false);

  const account = loyaltyAccounts.find((a) => !currentUser || a.customerId === currentUser.id) || {
    customerId: currentUser?.id || 'usr-cust-1',
    membershipNumber: 'GM-GOLD-84920',
    tier: 'Gold' as const,
    availablePoints: 1450,
    lifetimePointsEarned: 3200,
    qualifyingTripsCount: 14,
    tierExpiryDate: '2027-03-31',
    ledger: [
      { id: 'll-1', timestamp: '2026-08-20T10:30:00Z', type: 'accrual' as const, points: 250, bookingPnr: 'PNR-772102', description: 'Trip Hyderabad → Vijayawada Gold Tier Miles' },
      { id: 'll-2', timestamp: '2026-08-10T14:15:00Z', type: 'accrual' as const, points: 300, bookingPnr: 'PNR-651920', description: 'Trip Hyderabad → Bengaluru Express Miles' },
      { id: 'll-3', timestamp: '2026-07-28T09:00:00Z', type: 'bonus' as const, points: 500, description: 'Gold Tier Upgrade Celebration Bonus' },
      { id: 'll-4', timestamp: '2026-07-15T18:40:00Z', type: 'redemption' as const, points: -400, bookingPnr: 'PNR-554109', description: 'Redeemed ₹200 instant discount on PNR-554109' },
    ],
  };

  const rupeeValue = Math.round(account.availablePoints * 0.5); // 1 pt = ₹0.50

  // Tier progress calculation
  const nextTierTarget = 20; // 20 trips for Platinum
  const tripsRemaining = Math.max(0, nextTierTarget - account.qualifyingTripsCount);
  const progressPercent = Math.min(100, Math.round((account.qualifyingTripsCount / nextTierTarget) * 100));

  return (
    <div className="bg-gradient-to-br from-charcoal-900 via-charcoal-900 to-burgundy-950/40 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-5 text-ivory-100">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-charcoal-800 pb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-charcoal-950 shadow-lg font-black text-xl">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono text-gold-400 font-bold uppercase tracking-wider">
                GatiMarg Frequent Traveler Program
              </span>
              <span className="px-2 py-0.5 rounded-full bg-gold-950 text-gold-300 border border-gold-700 text-[10px] font-bold uppercase">
                {account.tier} Tier
              </span>
            </div>
            <h3 className="text-lg font-black text-ivory-100 tracking-tight">
              {account.membershipNumber}
            </h3>
          </div>
        </div>

        <div className="text-left sm:text-right">
          <div className="text-2xl font-black text-gold-400 font-mono">
            {account.availablePoints.toLocaleString('en-IN')}{' '}
            <span className="text-xs text-charcoal-400 font-sans font-normal">Miles</span>
          </div>
          <div className="text-xs text-emerald-400 font-mono">
            Worth ₹{rupeeValue.toLocaleString('en-IN')} instant fare discount
          </div>
        </div>
      </div>

      {/* Tier Progress Bar */}
      <div className="space-y-2 p-4 rounded-xl bg-charcoal-950/70 border border-charcoal-800">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-charcoal-300 flex items-center space-x-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-gold-400" />
            <span>Progress to Platinum Tier ({account.qualifyingTripsCount} / {nextTierTarget} Trips)</span>
          </span>
          <span className="font-mono text-gold-400 font-bold">{progressPercent}%</span>
        </div>

        <div className="w-full bg-charcoal-800 rounded-full h-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-gold-500 to-amber-400 h-full rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="text-[11px] text-charcoal-400 flex items-center justify-between pt-1">
          <span>Complete {tripsRemaining} more interstate journeys before {account.tierExpiryDate} to unlock Platinum.</span>
          <span className="text-gold-400 font-mono">1.5x Miles Multiplier</span>
        </div>
      </div>

      {/* Tier Privileges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-1">
          <div className="font-bold text-gold-400 flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Zero Rescheduling Fee</span>
          </div>
          <p className="text-[11px] text-charcoal-400">
            Gold tier members enjoy free date changes up to 6 hours before departure.
          </p>
        </div>

        <div className="p-3 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-1">
          <div className="font-bold text-gold-400 flex items-center space-x-1.5">
            <Gift className="w-3.5 h-3.5" />
            <span>Priority Single Berth</span>
          </div>
          <p className="text-[11px] text-charcoal-400">
            Exclusive early access to lower-deck single sleeper berths on Volvo 9600 buses.
          </p>
        </div>

        <div className="p-3 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-1">
          <div className="font-bold text-gold-400 flex items-center space-x-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Dedicated Highway Concierge</span>
          </div>
          <p className="text-[11px] text-charcoal-400">
            Direct priority support desk routing for any delays or luggage queries.
          </p>
        </div>
      </div>

      {/* Ledger Expand / Collapse */}
      <div className="pt-2">
        <button
          type="button"
          onClick={() => setShowLedger(!showLedger)}
          className="text-xs font-bold text-gold-400 hover:text-gold-300 flex items-center space-x-1 transition"
        >
          <span>{showLedger ? 'Hide Miles History' : 'View Miles Accrual & Redemption Ledger'}</span>
          <ChevronRight className={`w-3.5 h-3.5 transition-transform ${showLedger ? 'rotate-90' : ''}`} />
        </button>

        {showLedger && (
          <div className="mt-3 overflow-x-auto rounded-xl border border-charcoal-800 animate-in fade-in-50">
            <table className="min-w-full divide-y divide-charcoal-800 text-xs">
              <thead className="bg-charcoal-950 text-charcoal-400 uppercase font-mono text-[10px]">
                <tr>
                  <th className="py-2.5 px-3 text-left">Date</th>
                  <th className="py-2.5 px-3 text-left">Activity / Description</th>
                  <th className="py-2.5 px-3 text-left">Reference</th>
                  <th className="py-2.5 px-3 text-right">Miles Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-800/60 font-mono bg-charcoal-900/60">
                {account.ledger.map((entry) => (
                  <tr key={entry.id} className="hover:bg-charcoal-850/50">
                    <td className="py-2 px-3 text-charcoal-400 text-[11px]">
                      {new Date(entry.timestamp).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                    </td>
                    <td className="py-2 px-3 font-sans text-ivory-200">
                      {entry.description}
                    </td>
                    <td className="py-2 px-3 text-gold-400">
                      {entry.bookingPnr || 'PROMO'}
                    </td>
                    <td className={`py-2 px-3 text-right font-bold flex items-center justify-end space-x-1 ${
                      entry.points > 0 ? 'text-emerald-400' : 'text-burgundy-400'
                    }`}>
                      {entry.points > 0 ? (
                        <>
                          <ArrowDownLeft className="w-3 h-3 text-emerald-400" />
                          <span>+{entry.points}</span>
                        </>
                      ) : (
                        <>
                          <ArrowUpRight className="w-3 h-3 text-burgundy-400" />
                          <span>{entry.points}</span>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
