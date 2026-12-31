import React, { useState } from 'react';
import {
  FastagTollTransactionDispute,
  FastagAnomalyType,
  NpciDisputeStatus,
} from '../../types/fastagDispute';
import {
  INITIAL_FASTAG_DISPUTES,
  FastagDisputeService,
} from '../../services/fastagDisputeService';
import {
  CreditCard,
  AlertTriangle,
  CheckCircle2,
  Plus,
  Search,
  DollarSign,
  ShieldCheck,
  RefreshCw,
  Clock,
  Landmark,
} from 'lucide-react';

export const FastagDisputeManager: React.FC = () => {
  const [disputes, setDisputes] = useState<FastagTollTransactionDispute[]>(INITIAL_FASTAG_DISPUTES);
  const [activeTab, setActiveTab] = useState<'disputes' | 'new_dispute'>('disputes');
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [busVehicle, setBusVehicle] = useState('TS 09 UA 7788');
  const [tagId, setTagId] = useState('34161FA820328900-TS09UA7788');
  const [plaza, setPlaza] = useState('Korlapahad Toll Plaza (KM 118 NH-65)');
  const [lane, setLane] = useState('Lane 03 (Dedicated ETC)');
  const [deducted, setDeducted] = useState(480);
  const [permissible, setPermissible] = useState(240);
  const [anomaly, setAnomaly] = useState<FastagAnomalyType>('DOUBLE_DEDUCTION_SAME_PLAZA');
  const [operatorAgency, setOperatorAgency] = useState('GMR Hyderabad-Vijayawada Expressways Ltd');
  const [createdDispute, setCreatedDispute] = useState<FastagTollTransactionDispute | null>(null);

  const excessOvercharged = FastagDisputeService.calculateExcess(Number(deducted), Number(permissible));

  const handleCreateDispute = (e: React.FormEvent) => {
    e.preventDefault();
    const docketId = `NPCI-FT-2026-08${Math.floor(20 + Math.random() * 80)}`;
    const npciRef = `NPCI-NETC-2026-${Math.floor(100000 + Math.random() * 900000)}`;

    const newDispute: FastagTollTransactionDispute = {
      disputeDocketId: docketId,
      busVehicleNumber: busVehicle,
      fastagTagId: tagId,
      tollPlazaName: plaza,
      tollLaneNumber: lane,
      deductedAmountInr: Number(deducted),
      correctPermissibleAmountInr: Number(permissible),
      excessOverchargedInr: excessOvercharged,
      anomalyType: anomaly,
      tollOperatorAgency: operatorAgency,
      transactionTimestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
      npciDisputeReferenceNumber: npciRef,
      status: 'DISPUTE_LOGGED_WITH_NPCI',
      loggedTimestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
    };

    setDisputes([newDispute, ...disputes]);
    setCreatedDispute(newDispute);
  };

  const handleSimulateRefund = (docketId: string) => {
    const revRef = `REV-ICICI-NETC-${Math.floor(100000 + Math.random() * 900000)}`;
    setDisputes(
      disputes.map((d) =>
        d.disputeDocketId === docketId
          ? {
              ...d,
              status: 'REFUND_CREDITED_TO_FASTAG',
              refundCreditReference: revRef,
              resolvedTimestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
            }
          : d
      )
    );
  };

  const filteredDisputes = disputes.filter((d) => {
    const q = searchQuery.toLowerCase();
    return (
      d.disputeDocketId.toLowerCase().includes(q) ||
      d.busVehicleNumber.toLowerCase().includes(q) ||
      d.tollPlazaName.toLowerCase().includes(q)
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
              National Electronic Toll Collection (NETC) FASTag Anomaly & NPCI Dispute Portal
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            NH-65 toll plaza double-deductions, incorrect vehicle classification overcharges & automated refund reconciliation
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('disputes'); setCreatedDispute(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'disputes'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Dispute Dockets ({disputes.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_dispute'); setCreatedDispute(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_dispute'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>File NPCI Dispute</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Disputes Registry */}
      {activeTab === 'disputes' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Dispute Docket #, Bus Number, Toll Plaza..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            {filteredDisputes.map((disp) => (
              <div
                key={disp.disputeDocketId}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{disp.disputeDocketId}</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">{disp.busVehicleNumber}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      Plaza: <strong className="text-ivory-200">{disp.tollPlazaName}</strong> ({disp.tollLaneNumber})
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    disp.status === 'REFUND_CREDITED_TO_FASTAG'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : disp.status === 'ACQUIRER_BANK_UNDER_REVIEW'
                      ? 'bg-amber-950 text-amber-400 border border-amber-800 animate-pulse'
                      : 'bg-blue-950 text-blue-400 border border-blue-800'
                  }`}>
                    {disp.status.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1.5 text-[11px]">
                  <div className="flex justify-between text-charcoal-400">
                    <span>Anomaly Type:</span>
                    <strong className="text-gold-400">{disp.anomalyType.replace(/_/g, ' ')}</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Deducted by Plaza:</span>
                    <span className="text-red-400 font-bold">₹{disp.deductedAmountInr}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Permissible Bus Tariff:</span>
                    <span className="text-ivory-200">₹{disp.correctPermissibleAmountInr}</span>
                  </div>
                  <div className="pt-1.5 border-t border-charcoal-850 flex justify-between text-xs font-bold text-emerald-400">
                    <span>Claimed Refund Amount:</span>
                    <span>₹{disp.excessOverchargedInr}</span>
                  </div>
                  <div className="flex justify-between text-[10px] text-charcoal-400 pt-1">
                    <span>NPCI Reference:</span>
                    <span className="text-ivory-300">{disp.npciDisputeReferenceNumber}</span>
                  </div>
                </div>

                {disp.status !== 'REFUND_CREDITED_TO_FASTAG' && (
                  <div className="pt-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleSimulateRefund(disp.disputeDocketId)}
                      className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Reconcile & Credit ₹{disp.excessOverchargedInr} to Tag Wallet</span>
                    </button>
                  </div>
                )}

                {disp.refundCreditReference && (
                  <div className="text-[10px] text-emerald-400 pt-1">
                    &bull; Refund Credited to ICICI FASTag: {disp.refundCreditReference} ({disp.resolvedTimestamp})
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: File Dispute Form */}
      {activeTab === 'new_dispute' && (
        <form onSubmit={handleCreateDispute} className="space-y-6">
          {createdDispute && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>DISPUTE LOGGED WITH NPCI NETC: {createdDispute.disputeDocketId}</span>
              </div>
              <p>
                Dispute filed for coach {createdDispute.busVehicleNumber}. Overcharged Amount: ₹{createdDispute.excessOverchargedInr}. NPCI Docket: {createdDispute.npciDisputeReferenceNumber}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Vehicle & Toll Plaza Incident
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
                  <label className="block text-[11px] text-charcoal-400 mb-1">FASTag EPC / TID</label>
                  <input
                    type="text"
                    value={tagId}
                    onChange={(e) => setTagId(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Toll Plaza Location</label>
                <select
                  value={plaza}
                  onChange={(e) => setPlaza(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="Panthangi Toll Plaza (KM 55 NH-65)">Panthangi Toll Plaza (KM 55 NH-65)</option>
                  <option value="Korlapahad Toll Plaza (KM 118 NH-65)">Korlapahad Toll Plaza (KM 118 NH-65)</option>
                  <option value="Chillakallu Toll Plaza (KM 202 NH-65)">Chillakallu Toll Plaza (KM 202 NH-65)</option>
                  <option value="Keesara Toll Plaza (KM 240 NH-65)">Keesara Toll Plaza (KM 240 NH-65)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Lane ID</label>
                  <input
                    type="text"
                    value={lane}
                    onChange={(e) => setLane(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Anomaly Category</label>
                  <select
                    value={anomaly}
                    onChange={(e) => setAnomaly(e.target.value as any)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  >
                    <option value="DOUBLE_DEDUCTION_SAME_PLAZA">Double Deduction at Same Plaza</option>
                    <option value="WRONG_VEHICLE_CLASS_OVERCHARGED">Wrong Vehicle Class (Truck rate charged)</option>
                    <option value="FALSE_BLACKLIST_GATE_DENIAL">False Blacklist Gate Denial</option>
                    <option value="FAILED_READER_CASH_PENALTY_DISPUTE">Failed Reader 2x Cash Penalty</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Disputed Transaction Amounts
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Deducted Amount (INR)</label>
                  <input
                    type="number"
                    value={deducted}
                    onChange={(e) => setDeducted(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-red-400 font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Correct Permissible (INR)</label>
                  <input
                    type="number"
                    value={permissible}
                    onChange={(e) => setPermissible(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-charcoal-900 border border-charcoal-800 flex justify-between items-center">
                <span className="text-charcoal-400">Total Claimed Overcharge:</span>
                <strong className="text-emerald-400 text-base">₹{excessOvercharged}</strong>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
              >
                <CreditCard className="w-4 h-4 text-gold-400" />
                <span>Transmit Formal Dispute to NPCI NETC Gateway</span>
              </button>
            </div>
          </div>
        </form>
      )}

    </div>
  );
};
