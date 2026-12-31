import React, { useState } from 'react';
import type { FranchiseTier, ParcelFranchiseAgent } from '../../types/parcelFranchise';
import {
  INITIAL_FRANCHISE_AGENTS,
  INITIAL_HUB_MANIFESTS,
  ParcelFranchiseService,
} from '../../services/parcelFranchiseService';
import { Building2, CheckCircle2, Package, Plus, Search, Truck } from 'lucide-react';

export const ParcelFranchiseNetworkManager: React.FC = () => {
  const [agents, setAgents] = useState<ParcelFranchiseAgent[]>(INITIAL_FRANCHISE_AGENTS);
  const [manifests] = useState(INITIAL_HUB_MANIFESTS);
  const [activeTab, setActiveTab] = useState<'agents' | 'new_agent' | 'manifests'>('agents');
  const [searchQuery, setSearchQuery] = useState('');

  const [agencyName, setAgencyName] = useState('Kodad Express Parcel Counter');
  const [city, setCity] = useState('Kodad');
  const [stateName, setStateName] = useState('Telangana');
  const [tier, setTier] = useState<FranchiseTier>('HIGHWAY_FEEDER_AGENT');
  const [gstin, setGstin] = useState('36AAECK4490P1Z3');
  const [contact, setContact] = useState('S. Venkata Reddy');
  const [phone, setPhone] = useState('+91 98481 55110');
  const [grossFreight, setGrossFreight] = useState(145000);
  const [parcels, setParcels] = useState(510);
  const [createdAgent, setCreatedAgent] = useState<ParcelFranchiseAgent | null>(null);

  const commRate = ParcelFranchiseService.getDefaultCommissionRate(tier);
  const settlement = ParcelFranchiseService.calculateSettlement(grossFreight, commRate);
  const summary = ParcelFranchiseService.summarizeNetwork(agents);

  const handleSettle = (franchiseId: string) => {
    setAgents((prev) =>
      prev.map((a) => (a.franchiseId === franchiseId ? { ...a, settlementStatus: 'SETTLED_NEFT' } : a))
    );
  };

  const handleOnboard = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `FRN-${city.slice(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 899)}`;
    const entry: ParcelFranchiseAgent = {
      franchiseId: id,
      agencyName,
      city,
      state: stateName,
      tier,
      gstinNumber: gstin,
      contactPerson: contact,
      phone,
      commissionRatePercent: commRate,
      monthlyVolumeParcels: Number(parcels),
      grossFreightBookedInr: Number(grossFreight),
      commissionPayableInr: settlement.commission,
      tdsDeductedInr: settlement.tds,
      netPayoutInr: settlement.netPayout,
      securityDepositInr: tier === 'REGIONAL_MASTER_HUB' ? 250000 : tier === 'CITY_BOOKING_OFFICE' ? 120000 : 50000,
      activeSinceDate: new Date().toISOString().substring(0, 10),
      settlementStatus: 'PENDING_RECONCILIATION',
    };
    setAgents([entry, ...agents]);
    setCreatedAgent(entry);
  };

  const filtered = agents.filter((a) => {
    const q = searchQuery.toLowerCase();
    return (
      a.franchiseId.toLowerCase().includes(q) ||
      a.agencyName.toLowerCase().includes(q) ||
      a.city.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Building2 className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Multi-City Parcel Franchise Network &amp; Hub-and-Spoke Freight ERP
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Agent commission ledger, Sec 194H TDS deduction, security deposits &amp; inter-hub belly-hold manifests
          </p>
        </div>

        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button type="button" onClick={() => setActiveTab('agents')} className={`px-3 py-1.5 font-bold rounded-lg transition ${activeTab === 'agents' ? 'bg-burgundy-800 text-ivory-100' : 'text-charcoal-400 hover:text-ivory-100'}`}>
            Agents ({agents.length})
          </button>
          <button type="button" onClick={() => { setActiveTab('new_agent'); setCreatedAgent(null); }} className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center gap-1 ${activeTab === 'new_agent' ? 'bg-burgundy-800 text-ivory-100' : 'text-charcoal-400 hover:text-ivory-100'}`}>
            <Plus className="w-3.5 h-3.5" /> Onboard
          </button>
          <button type="button" onClick={() => setActiveTab('manifests')} className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center gap-1 ${activeTab === 'manifests' ? 'bg-burgundy-800 text-ivory-100' : 'text-charcoal-400 hover:text-ivory-100'}`}>
            <Truck className="w-3.5 h-3.5" /> Manifests ({manifests.length})
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono text-xs">
        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800">
          <span className="text-[10px] text-charcoal-400 uppercase block">Gross Freight</span>
          <strong className="text-lg text-emerald-400">₹{summary.totalGrossFreight.toLocaleString()}</strong>
        </div>
        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800">
          <span className="text-[10px] text-charcoal-400 uppercase block">Monthly Parcels</span>
          <strong className="text-lg text-ivory-100">{summary.totalParcels.toLocaleString()}</strong>
        </div>
        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800">
          <span className="text-[10px] text-charcoal-400 uppercase block">Net Commission Due</span>
          <strong className="text-lg text-gold-400">₹{summary.totalNetPayout.toLocaleString()}</strong>
        </div>
        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800">
          <span className="text-[10px] text-charcoal-400 uppercase block">Pending NEFT</span>
          <strong className="text-lg text-amber-400">{summary.pendingSettlements}</strong>
        </div>
      </div>

      {activeTab === 'agents' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search franchise ID, agency, or city..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 font-mono text-xs">
            {filtered.map((a) => (
              <div key={a.franchiseId} className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
                <div className="flex items-start justify-between border-b border-charcoal-800 pb-2">
                  <div>
                    <span className="text-gold-400 font-bold">{a.franchiseId}</span>
                    <h4 className="text-sm font-bold text-ivory-100 mt-0.5">{a.agencyName}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans">{a.city}, {a.state}</div>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${a.settlementStatus === 'SETTLED_NEFT' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-amber-950 text-amber-400 border border-amber-800'}`}>
                    {a.settlementStatus.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1 text-[11px]">
                  <div className="flex justify-between"><span className="text-charcoal-400">Tier:</span><span className="text-ivory-100">{a.tier.replace(/_/g, ' ')}</span></div>
                  <div className="flex justify-between"><span className="text-charcoal-400">Commission ({a.commissionRatePercent}%):</span><span className="text-ivory-200">₹{a.commissionPayableInr.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-charcoal-400">TDS (5%):</span><span className="text-red-400">-₹{a.tdsDeductedInr.toLocaleString()}</span></div>
                  <div className="flex justify-between pt-1 border-t border-charcoal-800 font-bold text-emerald-400"><span>Net Payout:</span><span>₹{a.netPayoutInr.toLocaleString()}</span></div>
                </div>

                {a.settlementStatus !== 'SETTLED_NEFT' && (
                  <button type="button" onClick={() => handleSettle(a.franchiseId)} className="w-full py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-ivory-100 font-bold text-xs flex items-center justify-center gap-1 transition">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Approve NEFT Payout
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'new_agent' && (
        <form onSubmit={handleOnboard} className="grid grid-cols-1 lg:grid-cols-2 gap-6 font-mono text-xs">
          <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
            {createdAgent && (
              <div className="p-3 rounded-xl bg-emerald-950 border border-emerald-700 text-emerald-300">
                Onboarded {createdAgent.franchiseId} ({createdAgent.agencyName}).
              </div>
            )}
            <input value={agencyName} onChange={(e) => setAgencyName(e.target.value)} required placeholder="Agency Name" className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-2 text-ivory-100" />
            <div className="grid grid-cols-2 gap-3">
              <input value={city} onChange={(e) => setCity(e.target.value)} required placeholder="City" className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-2 text-ivory-100" />
              <input value={stateName} onChange={(e) => setStateName(e.target.value)} required placeholder="State" className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-2 text-ivory-100" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <select value={tier} onChange={(e) => setTier(e.target.value as FranchiseTier)} className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-2 text-ivory-100">
                <option value="REGIONAL_MASTER_HUB">Regional Master Hub (14%)</option>
                <option value="CITY_BOOKING_OFFICE">City Booking Office (11%)</option>
                <option value="HIGHWAY_FEEDER_AGENT">Highway Feeder Agent (8%)</option>
              </select>
              <input value={gstin} onChange={(e) => setGstin(e.target.value)} required placeholder="GSTIN" className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-2 text-ivory-100" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input value={contact} onChange={(e) => setContact(e.target.value)} required placeholder="Contact Person" className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-2 text-ivory-100" />
              <input value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="Phone" className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-2 text-ivory-100" />
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] text-charcoal-400 mb-1">Gross Monthly Freight (INR)</label>
                <input type="number" value={grossFreight} onChange={(e) => setGrossFreight(Number(e.target.value))} className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-2 text-gold-400 font-bold" />
              </div>
              <div>
                <label className="block text-[10px] text-charcoal-400 mb-1">Monthly Parcels</label>
                <input type="number" value={parcels} onChange={(e) => setParcels(Number(e.target.value))} className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-2 text-ivory-100" />
              </div>
            </div>
            <div className="p-4 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1.5">
              <div className="flex justify-between"><span className="text-charcoal-400">Commission ({commRate}%):</span><span>₹{settlement.commission.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-charcoal-400">TDS (5%):</span><span className="text-red-400">-₹{settlement.tds.toLocaleString()}</span></div>
              <div className="flex justify-between pt-2 border-t border-charcoal-800 font-bold text-emerald-400 text-sm"><span>Net Payable:</span><span>₹{settlement.netPayout.toLocaleString()}</span></div>
            </div>
            <button type="submit" className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold flex items-center justify-center gap-2">
              <Package className="w-4 h-4 text-gold-400" /> Register Franchise Agent
            </button>
          </div>
        </form>
      )}

      {activeTab === 'manifests' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          {manifests.map((m) => (
            <div key={m.manifestId} className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-2">
              <div className="flex justify-between">
                <span className="text-gold-400 font-bold">{m.manifestId}</span>
                <span className="px-2 py-0.5 rounded bg-blue-950 text-blue-400 border border-blue-800 text-[9px] font-bold">{m.status.replace(/_/g, ' ')}</span>
              </div>
              <div className="text-ivory-100 font-bold">{m.originHubId} &rarr; {m.destinationHubId}</div>
              <div className="text-charcoal-400">Coach: {m.busVehicleNumber} &bull; {m.parcelCount} parcels &bull; {m.totalChargeableWeightKg} kg</div>
              <div className="text-emerald-400 font-bold">Freight Value: ₹{m.freightValueInr.toLocaleString()}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
