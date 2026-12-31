import React, { useState } from 'react';
import {
  TollExemptionOrder,
  TollExemptionCategory,
} from '../../types/tollExemption';
import {
  INITIAL_TOLL_EXEMPTIONS,
  TollExemptionService,
} from '../../services/tollExemptionService';
import {
  ShieldAlert,
  Landmark,
  Radio,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Search,
  FileText,
  Calendar,
  Layers,
  Key,
} from 'lucide-react';

export const TollExemptionManifestConsole: React.FC = () => {
  const [orders, setOrders] = useState<TollExemptionOrder[]>(INITIAL_TOLL_EXEMPTIONS);
  const [activeTab, setActiveTab] = useState<'orders' | 'new_order'>('orders');
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [busVehicle, setBusVehicle] = useState('TS 08 UB 9900');
  const [category, setCategory] = useState<TollExemptionCategory>('STATE_DISASTER_RELIEF_CONVOY');
  const [orderRef, setOrderRef] = useState('G.O. Ms. No. 56 / Transport / 2026');
  const [sanctioning, setSanctioning] = useState('Transport Commissioner, Telangana');
  const [corridor, setCorridor] = useState('NH-65 (Hyderabad - Vijayawada)');
  const [convoyLeader, setConvoyLeader] = useState('TS 09 P 102 (Highway Patrol)');
  const [fromDate, setFromDate] = useState('2026-09-04');
  const [untilDate, setUntilDate] = useState('2026-09-08');
  const [createdOrder, setCreatedOrder] = useState<TollExemptionOrder | null>(null);

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = `TOL-EXM-2026-08${Math.floor(20 + Math.random() * 80)}`;
    const token = `NHAI-NETC-ZERO-RATE-${Math.floor(100000 + Math.random() * 900000)}`;

    const newOrd: TollExemptionOrder = {
      exemptionOrderId: orderId,
      busVehicleNumber: busVehicle,
      convoyLeaderVehicleNumber: convoyLeader,
      exemptionCategory: category,
      governmentAuthorityOrderRef: orderRef,
      sanctioningOfficer: sanctioning,
      highwayCorridor: corridor,
      exemptPlazasList: ['Panthangi Toll Plaza', 'Korlapahad Toll Plaza', 'Chillakallu Toll Plaza'],
      fastagZeroRateWhitelistToken: token,
      authorizedFromDate: fromDate,
      authorizedUntilDate: untilDate,
      policeEscortWirelessChannel: 'VHF Ch 14 (Highway Command)',
      status: 'ACTIVE_EXEMPTION_WHITELISTED',
    };

    setOrders([newOrd, ...orders]);
    setCreatedOrder(newOrd);
  };

  const filteredOrders = orders.filter((o) => {
    const q = searchQuery.toLowerCase();
    return (
      o.exemptionOrderId.toLowerCase().includes(q) ||
      o.busVehicleNumber.toLowerCase().includes(q) ||
      o.governmentAuthorityOrderRef.toLowerCase().includes(q) ||
      o.fastagZeroRateWhitelistToken.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Landmark className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              NHAI FASTag Toll Plaza VIP Exemption & Escort Convoy Manifest
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            National Highways Fee Rules 2008 Rule 11 statutory exemptions, zero-rate whitelist tokens & highway police VHF escort sync
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('orders'); setCreatedOrder(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'orders'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Exemption Orders ({orders.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_order'); setCreatedOrder(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_order'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Generate Exemption Order</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Exemption Orders Registry */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Exemption Order #, Bus Number, G.O. Ref, Whitelist Token..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            {filteredOrders.map((ord) => (
              <div
                key={ord.exemptionOrderId}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{ord.exemptionOrderId}</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">{ord.busVehicleNumber}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      Category: <strong className="text-ivory-200">{ord.exemptionCategory.replace(/_/g, ' ')}</strong>
                    </div>
                  </div>

                  <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-emerald-950 text-emerald-400 border border-emerald-800">
                    {ord.status.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1.5 text-[11px]">
                  <div className="flex justify-between text-charcoal-400">
                    <span>Govt Sanction Ref:</span>
                    <strong className="text-ivory-100">{ord.governmentAuthorityOrderRef}</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Sanctioning Officer:</span>
                    <span className="text-ivory-200">{ord.sanctioningOfficer}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400 pt-1 border-t border-charcoal-850">
                    <span>FASTag Zero-Rate Token:</span>
                    <strong className="text-gold-400">{ord.fastagZeroRateWhitelistToken}</strong>
                  </div>
                  <div className="text-charcoal-400">
                    <span>Exempted NHAI Toll Plazas:</span>
                    <div className="text-emerald-400 font-sans mt-0.5 font-bold">
                      {ord.exemptPlazasList.join(', ')}
                    </div>
                  </div>
                  {ord.policeEscortWirelessChannel && (
                    <div className="flex items-center space-x-1.5 text-blue-400 pt-1 border-t border-charcoal-850 font-bold">
                      <Radio className="w-3.5 h-3.5" />
                      <span>Escort Pilot: {ord.convoyLeaderVehicleNumber} &bull; {ord.policeEscortWirelessChannel}</span>
                    </div>
                  )}
                </div>

                <div className="text-[10px] text-charcoal-500 pt-1 flex justify-between">
                  <span>Authorized Corridor: {ord.highwayCorridor}</span>
                  <span>Valid: {ord.authorizedFromDate} to {ord.authorizedUntilDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Generate Exemption Order Form */}
      {activeTab === 'new_order' && (
        <form onSubmit={handleCreateOrder} className="space-y-6">
          {createdOrder && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>EXEMPTION TOKEN ISSUED: {createdOrder.exemptionOrderId}</span>
              </div>
              <p>
                Zero-rate toll whitelist issued for {createdOrder.busVehicleNumber}. Token: {createdOrder.fastagZeroRateWhitelistToken}. Authorized through {createdOrder.authorizedUntilDate}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Statutory Exemption Authority
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Coach Number</label>
                  <input
                    type="text"
                    value={busVehicle}
                    onChange={(e) => setBusVehicle(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Convoy Escort Leader</label>
                  <input
                    type="text"
                    value={convoyLeader}
                    onChange={(e) => setConvoyLeader(e.target.value)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Exemption Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-bold"
                >
                  <option value="STATE_DISASTER_RELIEF_CONVOY">State Disaster Management Relief Convoy</option>
                  <option value="MORTH_RULE_11_STATUTORY_EXEMPT">MoRTH Fee Rules 2008 Rule 11 Statutory Exempt</option>
                  <option value="DEFENSE_PARAMILITARY_ESCORT">Defense / Paramilitary Troop Movement</option>
                  <option value="ELECTION_COMMISSION_OFFICIAL_DUTY">Election Commission Official Duty</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Government Order Reference</label>
                <input
                  type="text"
                  value={orderRef}
                  onChange={(e) => setOrderRef(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Sanctioning Officer</label>
                <input
                  type="text"
                  value={sanctioning}
                  onChange={(e) => setSanctioning(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Corridor & Date Validity
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Highway Corridor</label>
                <input
                  type="text"
                  value={corridor}
                  onChange={(e) => setCorridor(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Valid From</label>
                  <input
                    type="date"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Valid Until</label>
                  <input
                    type="date"
                    value={untilDate}
                    onChange={(e) => setUntilDate(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-bold text-emerald-400"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800">
                <span className="text-charcoal-400 text-[11px] block mb-1">Automated Whitelist Plazas:</span>
                <span className="text-ivory-200 text-[10px]">
                  Panthangi Toll (KM 55), Korlapahad Toll (KM 118), Chillakallu Toll (KM 202), Keesara Toll (KM 240)
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
              >
                <Key className="w-4 h-4 text-gold-400" />
                <span>Issue NETC Zero-Rate Whitelist Token</span>
              </button>
            </div>
          </div>
        </form>
      )}

    </div>
  );
};
