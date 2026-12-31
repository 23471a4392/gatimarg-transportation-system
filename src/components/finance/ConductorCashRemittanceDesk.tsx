import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { CurrencyDenominations, ConductorRemittanceSlip } from '../../types/cashier';
import { CashRemittanceService } from '../../services/cashierService';
import { 
  Banknote, 
  Calculator, 
  CheckCircle2, 
  AlertTriangle, 
  Search, 
  Plus, 
  FileText, 
  ShieldCheck, 
  ArrowRight, 
  UserCheck, 
  Layers, 
  Coins, 
  Scale, 
  Lock,
  DollarSign
} from 'lucide-react';

const INITIAL_REMITTANCES: ConductorRemittanceSlip[] = [
  {
    id: 'rem-1',
    remittanceCode: 'REMIT-2026-0810',
    tripId: 'trip-1',
    tripCode: 'GM-HYD-VJA-01',
    busVehicleNumber: 'TS 09 UA 7788',
    conductorId: 'usr-cnd-1',
    conductorName: 'V. Krishna Murthy',
    etmSerialNumber: 'ETM-HYD-55091',
    passengersCarried: 38,
    onlinePrepaidAmountInr: 32400,
    enrouteCashTicketsInr: 4200,
    excessLuggageCashInr: 600,
    targetRemittanceInr: 4800,
    actualPhysicalCashInr: 4800,
    discrepancyInr: 0,
    denominations: {
      note500: 8,
      note200: 3,
      note100: 2,
      note50: 0,
      note20: 0,
      note10: 0,
      coins: 0,
    },
    status: 'ACCEPTED_VERIFIED',
    cashierName: 'M. S. Narayana (Senior Treasury Cashier)',
    timestamp: '2026-09-03 07:15 IST',
  },
  {
    id: 'rem-2',
    remittanceCode: 'REMIT-2026-0811',
    tripId: 'trip-2',
    tripCode: 'GM-HYD-VJA-02',
    busVehicleNumber: 'TS 08 UB 9900',
    conductorId: 'usr-cnd-2',
    conductorName: 'P. Srinivas',
    etmSerialNumber: 'ETM-HYD-55092',
    passengersCarried: 40,
    onlinePrepaidAmountInr: 35000,
    enrouteCashTicketsInr: 3850,
    excessLuggageCashInr: 350,
    targetRemittanceInr: 4200,
    actualPhysicalCashInr: 4150,
    discrepancyInr: -50,
    denominations: {
      note500: 7,
      note200: 3,
      note100: 0,
      note50: 1,
      note20: 0,
      note10: 0,
      coins: 0,
    },
    status: 'DISCREPANCY_FLAGGED',
    cashierName: 'M. S. Narayana (Senior Treasury Cashier)',
    discrepancyReason: '₹50 shortage due to passenger small change shortage at Kodad toll boarding.',
    timestamp: '2026-09-03 08:30 IST',
  },
];

export const ConductorCashRemittanceDesk: React.FC = () => {
  const { trips, currentUser } = useStore();
  const [remittances, setRemittances] = useState<ConductorRemittanceSlip[]>(INITIAL_REMITTANCES);
  const [activeTab, setActiveTab] = useState<'new_remittance' | 'remittance_ledger'>('new_remittance');

  // Remittance Entry Form State
  const [selectedTripId, setSelectedTripId] = useState(trips[0]?.id || 'trip-1');
  const [conductorName, setConductorName] = useState(currentUser?.name || 'V. Krishna Murthy');
  const [etmSerial, setEtmSerial] = useState('ETM-HYD-55091');
  const [enrouteTicketsCash, setEnrouteTicketsCash] = useState(4200);
  const [excessLuggageCash, setExcessLuggageCash] = useState(600);
  const [discrepancyNotes, setDiscrepancyNotes] = useState('');
  const [remitSuccess, setRemitSuccess] = useState<ConductorRemittanceSlip | null>(null);

  // Currency Denominations State
  const [notes500, setNotes500] = useState(8);
  const [notes200, setNotes200] = useState(3);
  const [notes100, setNotes100] = useState(2);
  const [notes50, setNotes50] = useState(0);
  const [notes20, setNotes20] = useState(0);
  const [notes10, setNotes10] = useState(0);
  const [coins, setCoins] = useState(0);

  const denom: CurrencyDenominations = {
    note500: Number(notes500),
    note200: Number(notes200),
    note100: Number(notes100),
    note50: Number(notes50),
    note20: Number(notes20),
    note10: Number(notes10),
    coins: Number(coins),
  };

  const calculatedPhysicalCash = CashRemittanceService.calculateTotalPhysicalCash(denom);
  const targetExpectedCash = Number(enrouteTicketsCash) + Number(excessLuggageCash);
  const variance = CashRemittanceService.evaluateVariance(targetExpectedCash, calculatedPhysicalCash);

  const handleSubmitRemittance = (e: React.FormEvent) => {
    e.preventDefault();
    const trip = trips.find((t) => t.id === selectedTripId) || trips[0];
    const remCode = `REMIT-2026-08${Math.floor(10 + Math.random() * 90)}`;

    const newSlip: ConductorRemittanceSlip = {
      id: `rem-${Date.now()}`,
      remittanceCode: remCode,
      tripId: trip.id,
      tripCode: trip.tripCode,
      busVehicleNumber: trip.busNumber,
      conductorId: trip.conductorId || 'usr-cnd-1',
      conductorName,
      etmSerialNumber: etmSerial,
      passengersCarried: 36,
      onlinePrepaidAmountInr: 30000,
      enrouteCashTicketsInr: Number(enrouteTicketsCash),
      excessLuggageCashInr: Number(excessLuggageCash),
      targetRemittanceInr: targetExpectedCash,
      actualPhysicalCashInr: calculatedPhysicalCash,
      discrepancyInr: variance.discrepancyInr,
      denominations: denom,
      status: variance.hasVariance ? 'DISCREPANCY_FLAGGED' : 'ACCEPTED_VERIFIED',
      cashierName: 'M. S. Narayana (Treasury Cashier)',
      discrepancyReason: variance.hasVariance ? discrepancyNotes || 'Unexplained cash variance' : undefined,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
    };

    setRemittances([newSlip, ...remittances]);
    setRemitSuccess(newSlip);
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Banknote className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Conductor Waybill Physical Cash Bag Remittance & ETM Reconciliation
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Currency note denomination counting machine verification, ETM sync, shortage/excess audit & depot treasury vault
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('new_remittance'); setRemitSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'new_remittance'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Cash Remittance Desk
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('remittance_ledger'); setRemitSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'remittance_ledger'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Remittance Ledger ({remittances.length})
          </button>
        </div>
      </div>

      {/* VIEW 1: Cash Remittance Entry Form */}
      {activeTab === 'new_remittance' && (
        <form onSubmit={handleSubmitRemittance} className="space-y-6">
          {remitSuccess && (
            <div className={`p-4 rounded-xl border text-xs space-y-2 animate-in zoom-in-95 ${
              remitSuccess.status === 'ACCEPTED_VERIFIED'
                ? 'bg-emerald-950 border-emerald-700 text-emerald-300'
                : 'bg-amber-950 border-amber-700 text-amber-300'
            }`}>
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>REMITTANCE VOUCHER ISSUED: {remitSuccess.remittanceCode}</span>
              </div>
              <p>
                Successfully deposited ₹{remitSuccess.actualPhysicalCashInr.toLocaleString()} for trip <strong>{remitSuccess.tripCode}</strong> (Coach {remitSuccess.busVehicleNumber}). Certified by {remitSuccess.cashierName}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Left: Waybill & ETM Data */}
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
                <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono flex items-center space-x-1.5">
                  <FileText className="w-4 h-4" />
                  <span>Trip Waybill & Electronic Ticketing Machine (ETM)</span>
                </h3>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Select Completed Trip</label>
                  <select
                    value={selectedTripId}
                    onChange={(e) => setSelectedTripId(e.target.value)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  >
                    {trips.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.tripCode} &bull; {t.routeName} &bull; Bus {t.busNumber}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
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
                    <label className="block text-[11px] text-charcoal-400 mb-1">ETM Hardware Serial</label>
                    <input
                      type="text"
                      value={etmSerial}
                      onChange={(e) => setEtmSerial(e.target.value)}
                      required
                      className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-charcoal-400 mb-1">En-Route Cash Tickets (₹)</label>
                    <input
                      type="number"
                      value={enrouteTicketsCash}
                      onChange={(e) => setEnrouteTicketsCash(Number(e.target.value))}
                      required
                      className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-emerald-400 font-mono font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-charcoal-400 mb-1">Excess Luggage Cash (₹)</label>
                    <input
                      type="number"
                      value={excessLuggageCash}
                      onChange={(e) => setExcessLuggageCash(Number(e.target.value))}
                      required
                      className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-mono font-bold"
                    />
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1 text-xs font-mono">
                  <div className="flex justify-between text-charcoal-400">
                    <span>Target Cash Expected:</span>
                    <strong className="text-ivory-100 text-sm">₹{targetExpectedCash.toLocaleString()}</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Physical Cash Counted:</span>
                    <strong className="text-gold-400 text-sm">₹{calculatedPhysicalCash.toLocaleString()}</strong>
                  </div>
                  <div className={`flex justify-between font-bold pt-1 border-t border-charcoal-800 ${
                    variance.hasVariance ? 'text-red-400' : 'text-emerald-400'
                  }`}>
                    <span>Audit Variance:</span>
                    <span>
                      {variance.discrepancyInr === 0
                        ? '₹0 (Exact Match)'
                        : variance.discrepancyInr < 0
                        ? `-₹${Math.abs(variance.discrepancyInr)} (Shortage)`
                        : `+₹${variance.discrepancyInr} (Excess)`}
                    </span>
                  </div>
                </div>

                {variance.hasVariance && (
                  <div>
                    <label className="block text-[11px] text-red-400 font-semibold mb-1">
                      Conductor Explanation for Cash Shortage / Excess:
                    </label>
                    <input
                      type="text"
                      value={discrepancyNotes}
                      onChange={(e) => setDiscrepancyNotes(e.target.value)}
                      placeholder="e.g. Passenger coins shortage at intermediate toll plaza"
                      className="w-full bg-charcoal-900 border border-red-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Right: Currency Note Denominations Counter */}
            <div className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono flex items-center space-x-1.5">
                <Calculator className="w-4 h-4" />
                <span>Physical Currency Denominations Chest</span>
              </h3>

              <div className="space-y-2 text-xs font-mono">
                {[
                  { label: '₹500 Notes', value: notes500, set: setNotes500, mult: 500 },
                  { label: '₹200 Notes', value: notes200, set: setNotes200, mult: 200 },
                  { label: '₹100 Notes', value: notes100, set: setNotes100, mult: 100 },
                  { label: '₹50 Notes', value: notes50, set: setNotes50, mult: 50 },
                  { label: '₹20 Notes', value: notes20, set: setNotes20, mult: 20 },
                  { label: '₹10 Notes', value: notes10, set: setNotes10, mult: 10 },
                  { label: 'Coins Sum', value: coins, set: setCoins, mult: 1 },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between p-2 rounded-lg bg-charcoal-900 border border-charcoal-800">
                    <span className="w-28 text-charcoal-300 font-bold">{item.label}</span>
                    <span className="text-charcoal-500 text-xs">×</span>
                    <input
                      type="number"
                      min={0}
                      value={item.value}
                      onChange={(e) => item.set(Number(e.target.value))}
                      className="w-20 bg-charcoal-950 border border-charcoal-700 rounded-lg px-2 py-1 text-center text-xs text-ivory-100 font-bold font-mono"
                    />
                    <span className="text-charcoal-500 text-xs">=</span>
                    <span className="w-24 text-right text-gold-400 font-bold">
                      ₹{(item.value * item.mult).toLocaleString()}
                    </span>
                  </div>
                ))}

                <div className="p-3 rounded-xl bg-charcoal-900 border border-gold-500/30 flex items-center justify-between font-bold text-sm">
                  <span className="text-ivory-100">Total Physical Cash:</span>
                  <span className="text-gold-400 font-mono text-base">₹{calculatedPhysicalCash.toLocaleString()}</span>
                </div>
              </div>
            </div>

          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-2"
            >
              <ShieldCheck className="w-4 h-4 text-gold-400" />
              <span>Verify & Deposit Cash into Treasury Vault</span>
            </button>
          </div>
        </form>
      )}

      {/* VIEW 2: Historical Remittance Ledger */}
      {activeTab === 'remittance_ledger' && (
        <div className="space-y-3">
          <div className="overflow-x-auto rounded-xl border border-charcoal-800">
            <table className="min-w-full divide-y divide-charcoal-800 text-xs font-mono">
              <thead className="bg-charcoal-950 text-charcoal-400 uppercase text-[10px]">
                <tr>
                  <th className="p-3 text-left">Voucher #</th>
                  <th className="p-3 text-left">Trip Code</th>
                  <th className="p-3 text-left">Conductor</th>
                  <th className="p-3 text-left">ETM Serial</th>
                  <th className="p-3 text-right">Target (₹)</th>
                  <th className="p-3 text-right">Deposited (₹)</th>
                  <th className="p-3 text-right">Variance</th>
                  <th className="p-3 text-center">Status</th>
                  <th className="p-3 text-left">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-800 bg-charcoal-900/60">
                {remittances.map((rem) => (
                  <tr key={rem.id} className="hover:bg-charcoal-850/50">
                    <td className="p-3 text-gold-400 font-bold">{rem.remittanceCode}</td>
                    <td className="p-3 text-ivory-100 font-bold">{rem.tripCode}</td>
                    <td className="p-3 text-charcoal-300 font-sans">{rem.conductorName}</td>
                    <td className="p-3 text-charcoal-400">{rem.etmSerialNumber}</td>
                    <td className="p-3 text-right text-ivory-200">₹{rem.targetRemittanceInr.toLocaleString()}</td>
                    <td className="p-3 text-right text-emerald-400 font-bold">₹{rem.actualPhysicalCashInr.toLocaleString()}</td>
                    <td className={`p-3 text-right font-bold ${
                      rem.discrepancyInr === 0 ? 'text-emerald-400' : 'text-red-400'
                    }`}>
                      {rem.discrepancyInr === 0 ? '₹0' : `₹${rem.discrepancyInr}`}
                    </td>
                    <td className="p-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                        rem.status === 'ACCEPTED_VERIFIED'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                          : 'bg-amber-950 text-amber-400 border border-amber-800'
                      }`}>
                        {rem.status.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="p-3 text-charcoal-400">{rem.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
