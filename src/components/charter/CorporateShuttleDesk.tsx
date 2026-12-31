import React, { useState } from 'react';
import { CorporateShuttleService, INITIAL_SHUTTLE_CONTRACTS } from '../../services/corporateShuttleService';
import { Building2 } from 'lucide-react';

export const CorporateShuttleDesk: React.FC = () => {
  const [contracts] = useState(INITIAL_SHUTTLE_CONTRACTS);
  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-5 text-ivory-100">
      <div className="border-b border-charcoal-800 pb-4">
        <div className="flex items-center space-x-2"><Building2 className="w-5 h-5 text-gold-400" /><h2 className="text-base font-bold">Corporate Employee Shuttle Contracts &amp; SLA Billing</h2></div>
        <p className="text-xs text-charcoal-400 font-mono">IT campus dedicated electric/AC coaches with 95% on-time SLA penalty adjustments</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        {contracts.map((c) => {
          const billing = CorporateShuttleService.computeSlaAdjustedBilling(c.monthlyRetainerInr, c.slaOnTimePercent);
          return (
            <div key={c.contractId} className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-2">
              <div className="flex justify-between"><strong className="text-gold-400">{c.contractId}</strong><span className={c.status === 'ACTIVE_SLA_GREEN' ? 'text-emerald-400' : 'text-amber-400'}>{c.status}</span></div>
              <div className="text-sm font-bold">{c.enterpriseClient}</div>
              <div className="text-charcoal-400 text-[11px]">{c.pickupZone} &rarr; {c.officeCampus} ({c.coachesDeployed} coaches, {c.dailyTrips} trips/day)</div>
              <div className="flex justify-between pt-2 border-t border-charcoal-800 text-[11px]">
                <span>SLA: <strong>{c.slaOnTimePercent}%</strong></span>
                <span className="text-red-400">Penalty: ₹{billing.penaltyInr.toLocaleString()}</span>
                <strong className="text-emerald-400">Net: ₹{billing.netPayableInr.toLocaleString()}</strong>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
