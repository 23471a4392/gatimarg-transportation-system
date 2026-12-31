import React, { useState } from 'react';
import {
  ConductorCashDropRecord,
  ArmoredCashTransitPickup,
  CurrencyNoteBreakdown,
  CashDropVerificationStatus,
} from '../../types/cashDropVault';
import {
  INITIAL_CASH_DROPS,
  INITIAL_CIT_PICKUPS,
  CashDropVaultService,
} from '../../services/cashDropVaultService';
import {
  Lock,
  DollarSign,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Truck,
  Plus,
  Search,
  FileText,
  Banknote,
  Receipt,
  UserCheck,
} from 'lucide-react';

export const CashDropVaultManager: React.FC = () => {
  const [drops, setDrops] = useState<ConductorCashDropRecord[]>(INITIAL_CASH_DROPS);
  const [pickups, setPickups] = useState<ArmoredCashTransitPickup[]>(INITIAL_CIT_PICKUPS);
  const [activeTab, setActiveTab] = useState<'drops' | 'new_drop' | 'cit_pickups'>('drops');
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [tripCode, setTripCode] = useState('HYD-VJA-EXP-03');
  const [conductorBadge, setConductorBadge] = useState('CND-7718');
  const [conductorName, setConductorName] = useState('P. Ramesh');
  const [depotVault, setDepotVault] = useState('Hyderabad MGBS Central Vault Room');
  const [etmCash, setEtmCash] = useState(31200);
  const [notes500, setNotes500] = useState(52); // ₹26,000
  const [notes200, setNotes200] = useState(15); // ₹3,000
  const [notes100, setNotes100] = useState(20); // ₹2,000
  const [notes50, setNotes50] = useState(4);    // ₹200
  const [notes20, setNotes20] = useState(0);
  const [notes10, setNotes10] = useState(0);
  const [coins, setCoins] = useState(0);
  const [createdDrop, setCreatedDrop] = useState<ConductorCashDropRecord | null>(null);

  const physicalTotal = CashDropVaultService.calculateDenominationTotal({
    notes500: Number(notes500),
    notes200: Number(notes200),
    notes100: Number(notes100),
    notes50: Number(notes50),
    notes20: Number(notes20),
    notes10: Number(notes10),
    coinsTotal: Number(coins),
  });

  const variance = physicalTotal - Number(etmCash);
  let status: CashDropVerificationStatus = 'MATCHED_AND_VAULTED';
  if (variance < 0) status = 'CASH_SHORTAGE_DETECTED';
  else if (variance > 0) status = 'CASH_EXCESS_SURPLUS';

  const handleCreateDrop = (e: React.FormEvent) => {
    e.preventDefault();
    const dropNum = `CDR-2026-08${Math.floor(25 + Math.random() * 75)}`;
    const slipNum = `SAFE-SLIP-MGBS-${Math.floor(10000 + Math.random() * 90000)}`;

    const newDrop: ConductorCashDropRecord = {
      dropReceiptNumber: dropNum,
      tripCode,
      conductorBadgeNumber: conductorBadge,
      conductorName,
      depotVaultLocation: depotVault,
      etmReportedCashInr: Number(etmCash),
      actualVaultPhysicalCashInr: physicalTotal,
      varianceInr: variance,
      denominations: {
        notes500: Number(notes500),
        notes200: Number(notes200),
        notes100: Number(notes100),
        notes50: Number(notes50),
        notes20: Number(notes20),
        notes10: Number(notes10),
        coinsTotal: Number(coins),
      },
      counterfeitNotesCount: 0,
      smartSafePneumaticSlipNumber: slipNum,
      verificationStatus: status,
      cashierOfficerName: 'R. Somasekhar (Chief Cashier)',
      dropTimestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
    };

    setDrops([newDrop, ...drops]);
    setCreatedDrop(newDrop);
  };

  const filteredDrops = drops.filter((d) => {
    const q = searchQuery.toLowerCase();
    return (
      d.dropReceiptNumber.toLowerCase().includes(q) ||
      d.tripCode.toLowerCase().includes(q) ||
      d.conductorName.toLowerCase().includes(q) ||
      d.conductorBadgeNumber.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Lock className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Conductor ETM Fare Box Cash Drop Vault & Smart Safe Armored Transit
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Smart safe pneumatic envelope drop, UV counterfeit detection, currency denomination audit & CMS/SIS CIT pickup
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('drops'); setCreatedDrop(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'drops'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Vault Drop Receipts ({drops.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_drop'); setCreatedDrop(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_drop'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Process Smart Safe Drop</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('cit_pickups'); setCreatedDrop(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'cit_pickups'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Truck className="w-3.5 h-3.5" />
            <span>Armored CIT Logistics ({pickups.length})</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Vault Drops Ledger */}
      {activeTab === 'drops' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Drop Receipt #, Trip Code, Conductor..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            {filteredDrops.map((d) => (
              <div
                key={d.dropReceiptNumber}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{d.dropReceiptNumber}</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">{d.conductorName} ({d.conductorBadgeNumber})</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      Trip: <strong className="text-ivory-200">{d.tripCode}</strong> &bull; Safe Slip: {d.smartSafePneumaticSlipNumber}
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    d.verificationStatus === 'MATCHED_AND_VAULTED'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : d.verificationStatus === 'CASH_SHORTAGE_DETECTED'
                      ? 'bg-red-950 text-red-400 border border-red-800 animate-pulse'
                      : 'bg-amber-950 text-amber-400 border border-amber-800'
                  }`}>
                    {d.verificationStatus.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1.5 text-[11px]">
                  <div className="flex justify-between text-charcoal-400">
                    <span>ETM System Revenue:</span>
                    <span className="text-ivory-100">₹{d.etmReportedCashInr.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Physical Vaulted Cash:</span>
                    <strong className="text-emerald-400">₹{d.actualVaultPhysicalCashInr.toLocaleString()}</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Reconciliation Variance:</span>
                    <strong className={d.varianceInr === 0 ? 'text-emerald-400' : 'text-red-400 font-bold'}>
                      {d.varianceInr === 0 ? '₹0.00 (Balanced)' : `${d.varianceInr > 0 ? '+' : ''}₹${d.varianceInr.toLocaleString()}`}
                    </strong>
                  </div>
                  <div className="pt-1 border-t border-charcoal-850 text-[10px] text-charcoal-400">
                    <span>Denominations: </span>
                    <span className="text-ivory-200">
                      ₹500x{d.denominations.notes500} &bull; ₹200x{d.denominations.notes200} &bull; ₹100x{d.denominations.notes100} &bull; ₹50x{d.denominations.notes50}
                    </span>
                  </div>
                  <div className="flex justify-between text-charcoal-400 pt-1">
                    <span>Vault Facility:</span>
                    <span className="text-ivory-300">{d.depotVaultLocation}</span>
                  </div>
                </div>

                <div className="text-[10px] text-charcoal-500 pt-1 flex justify-between">
                  <span>Verified by {d.cashierOfficerName}</span>
                  <span>{d.dropTimestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Process Smart Safe Drop Form */}
      {activeTab === 'new_drop' && (
        <form onSubmit={handleCreateDrop} className="space-y-6">
          {createdDrop && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>CASH ENVELOPE VAULTED: {createdDrop.dropReceiptNumber}</span>
              </div>
              <p>
                Receipt issued to {createdDrop.conductorName}. Total Physical Cash: ₹{createdDrop.actualVaultPhysicalCashInr.toLocaleString()}. Variance: ₹{createdDrop.varianceInr}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Conductor ETM Session Details
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Trip Code</label>
                  <input
                    type="text"
                    value={tripCode}
                    onChange={(e) => setTripCode(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Conductor Badge #</label>
                  <input
                    type="text"
                    value={conductorBadge}
                    onChange={(e) => setConductorBadge(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Conductor Name</label>
                <input
                  type="text"
                  value={conductorName}
                  onChange={(e) => setConductorName(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Vault Room Location</label>
                <select
                  value={depotVault}
                  onChange={(e) => setDepotVault(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="Hyderabad MGBS Central Vault Room">Hyderabad MGBS Central Vault Room</option>
                  <option value="Vijayawada PNBS Platform Vault">Vijayawada PNBS Platform Vault</option>
                  <option value="Suryapet Highway Fuel Station Safe">Suryapet Highway Fuel Station Safe</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">ETM Ticket Machine Reported Cash (INR)</label>
                <input
                  type="number"
                  value={etmCash}
                  onChange={(e) => setEtmCash(Number(e.target.value))}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-bold"
                />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Currency Note Denomination Counter
              </h3>

              <div className="grid grid-cols-4 gap-2">
                <div>
                  <label className="block text-[10px] text-charcoal-400 mb-1">₹500 Notes</label>
                  <input
                    type="number"
                    value={notes500}
                    onChange={(e) => setNotes500(Number(e.target.value))}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded p-1.5 text-xs text-ivory-100"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-charcoal-400 mb-1">₹200 Notes</label>
                  <input
                    type="number"
                    value={notes200}
                    onChange={(e) => setNotes200(Number(e.target.value))}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded p-1.5 text-xs text-ivory-100"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-charcoal-400 mb-1">₹100 Notes</label>
                  <input
                    type="number"
                    value={notes100}
                    onChange={(e) => setNotes100(Number(e.target.value))}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded p-1.5 text-xs text-ivory-100"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-charcoal-400 mb-1">₹50 Notes</label>
                  <input
                    type="number"
                    value={notes50}
                    onChange={(e) => setNotes50(Number(e.target.value))}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded p-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-2">
                <div className="flex justify-between text-charcoal-400">
                  <span>Physical Counted Total:</span>
                  <strong className="text-emerald-400 text-sm">₹{physicalTotal.toLocaleString()}</strong>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>ETM Target:</span>
                  <span className="text-ivory-100">₹{Number(etmCash).toLocaleString()}</span>
                </div>
                <div className="pt-2 border-t border-charcoal-800 flex justify-between text-xs font-bold">
                  <span>Variance:</span>
                  <span className={variance === 0 ? 'text-emerald-400' : 'text-red-400'}>
                    {variance === 0 ? 'Balanced (₹0.00)' : `${variance > 0 ? '+' : ''}₹${variance.toLocaleString()}`}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
              >
                <Lock className="w-4 h-4 text-gold-400" />
                <span>Pneumatic Smart Safe Vault Deposit & Issue Slip</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* VIEW 3: Armored CIT Pickups */}
      {activeTab === 'cit_pickups' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          {pickups.map((p) => (
            <div
              key={p.manifestId}
              className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
            >
              <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                <div>
                  <span className="text-xs font-bold text-gold-400">{p.manifestId}</span>
                  <h4 className="text-base font-bold text-ivory-100 mt-0.5">{p.armoredAgency.replace(/_/g, ' ')}</h4>
                  <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">{p.depotLocation}</div>
                </div>

                <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-emerald-950 text-emerald-400 border border-emerald-800">
                  {p.status.replace(/_/g, ' ')}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-[11px] space-y-1">
                <div className="flex justify-between text-charcoal-400">
                  <span>Cash Consignment:</span>
                  <strong className="text-emerald-400 text-sm">₹{p.totalCashConsignmentInr.toLocaleString()}</strong>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Armored B6 Van:</span>
                  <span className="text-ivory-100">{p.armoredVanRegistration}</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Armed Guard ID:</span>
                  <span className="text-ivory-200">{p.gunmanGuardId} (Custodian: {p.custodianName})</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Sealed Security Bags:</span>
                  <span className="text-gold-400">{p.numberOfTamperBags} Barcoded Bags</span>
                </div>
                <div className="text-charcoal-400 pt-1 border-t border-charcoal-850">
                  <span>Destination: </span>
                  <span className="text-ivory-200 font-sans">{p.bankDepositDestination}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
