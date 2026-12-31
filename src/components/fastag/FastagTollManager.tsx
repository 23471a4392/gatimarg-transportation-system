import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { FastagWalletAccount, TollPlazaTransitRecord } from '../../types/fastag';
import { FastagTollService, NH65_TOLL_PLAZAS } from '../../services/fastagService';
import { 
  CreditCard, 
  Wallet, 
  CheckCircle2, 
  AlertTriangle, 
  Search, 
  ArrowRight, 
  TrendingUp, 
  MapPin, 
  RefreshCw, 
  ShieldCheck, 
  Plus, 
  DollarSign,
  Radio,
  FileCheck,
  AlertCircle
} from 'lucide-react';

const INITIAL_WALLETS: FastagWalletAccount[] = [
  {
    id: 'tag-1',
    vehicleNumber: 'TS 09 UA 7788',
    tagIdHex: '34161FA820328E0011928410',
    issuingBank: 'ICICI Bank NETC FASTag',
    walletBalanceInr: 8450,
    minBalanceThresholdInr: 2500,
    vehicleClass: 'VC20_MULTI_AXLE_COACH',
    isLowBalance: false,
    isBlacklisted: false,
    lastRechargeDate: '2026-09-01',
  },
  {
    id: 'tag-2',
    vehicleNumber: 'TS 08 UB 9900',
    tagIdHex: '34161FA820328E0011928411',
    issuingBank: 'IDBI Bank FASTag Commercial',
    walletBalanceInr: 1850,
    minBalanceThresholdInr: 2500,
    vehicleClass: 'VC20_MULTI_AXLE_COACH',
    isLowBalance: true, // Under 2500
    isBlacklisted: false,
    lastRechargeDate: '2026-08-28',
  },
  {
    id: 'tag-3',
    vehicleNumber: 'TS 07 UB 1122',
    tagIdHex: '34161FA820328E0011928412',
    issuingBank: 'Kotak Mahindra NETC',
    walletBalanceInr: 12600,
    minBalanceThresholdInr: 2000,
    vehicleClass: 'VC4_COMMERCIAL_BUS_2AXLE',
    isLowBalance: false,
    isBlacklisted: false,
    lastRechargeDate: '2026-09-02',
  },
  {
    id: 'tag-4',
    vehicleNumber: 'AP 16 TZ 4455',
    tagIdHex: '34161FA820328E0011928413',
    issuingBank: 'State Bank of India FASTag',
    walletBalanceInr: 6200,
    minBalanceThresholdInr: 2000,
    vehicleClass: 'VC4_COMMERCIAL_BUS_2AXLE',
    isLowBalance: false,
    isBlacklisted: false,
    lastRechargeDate: '2026-08-30',
  },
];

const INITIAL_TRANSITS: TollPlazaTransitRecord[] = [
  {
    id: 'trans-1',
    transitReference: 'ETC-TX-984120',
    vehicleNumber: 'TS 09 UA 7788',
    tollPlazaName: 'Panthangi Toll Plaza (Choutuppal)',
    highwayNumber: 'NH-65',
    concessionaireName: 'GMR Hyderabad Vijayawada Expressways Ltd',
    laneNumber: 'ETC Lane 03 (Dedicated Fast Lane)',
    transitTimestamp: '2026-09-03 22:48:12 IST',
    standardFeeInr: 540,
    deductedAmountInr: 540,
    returnDiscountInr: 0,
    bankTxId: 'NETC20260903984120984',
    disputeStatus: 'VERIFIED_CLEARED',
  },
  {
    id: 'trans-2',
    transitReference: 'ETC-TX-984121',
    vehicleNumber: 'TS 09 UA 7788',
    tollPlazaName: 'Korlapahad Toll Plaza (Nakrekal)',
    highwayNumber: 'NH-65',
    concessionaireName: 'GMR Expressways Tollways Division',
    laneNumber: 'ETC Lane 02',
    transitTimestamp: '2026-09-03 23:42:05 IST',
    standardFeeInr: 490,
    deductedAmountInr: 490,
    returnDiscountInr: 0,
    bankTxId: 'NETC20260903984121012',
    disputeStatus: 'VERIFIED_CLEARED',
  },
  {
    id: 'trans-3',
    transitReference: 'ETC-TX-984122',
    vehicleNumber: 'TS 08 UB 9900',
    tollPlazaName: 'Chillakallu Toll Plaza (Jaggayyapet)',
    highwayNumber: 'NH-65',
    concessionaireName: 'GMR Hyderabad Vijayawada Expressways Ltd',
    laneNumber: 'ETC Lane 04',
    transitTimestamp: '2026-09-03 01:15:30 IST',
    standardFeeInr: 560,
    deductedAmountInr: 280, // Return journey rebate
    returnDiscountInr: 280,
    bankTxId: 'NETC20260903984122481',
    disputeStatus: 'VERIFIED_CLEARED',
  },
  {
    id: 'trans-4',
    transitReference: 'ETC-TX-984123',
    vehicleNumber: 'TS 07 UB 1122',
    tollPlazaName: 'Madhavaram Toll Plaza (Suryapet)',
    highwayNumber: 'NH-65',
    concessionaireName: 'NHAI BOT Toll Management',
    laneNumber: 'ETC Lane 01',
    transitTimestamp: '2026-09-02 23:10:14 IST',
    standardFeeInr: 290,
    deductedAmountInr: 460, // Wrongly debited as multi-axle
    returnDiscountInr: 0,
    bankTxId: 'NETC20260902984123992',
    disputeStatus: 'DISPUTED_OVERCHARGE',
    disputeReason: '2-Axle coach wrongly categorized as VC20 Multi-Axle by optical AVC sensor. Refund claim of ₹170 filed.',
  },
];

export const FastagTollManager: React.FC = () => {
  const [wallets, setWallets] = useState<FastagWalletAccount[]>(INITIAL_WALLETS);
  const [transits, setTransits] = useState<TollPlazaTransitRecord[]>(INITIAL_TRANSITS);
  const [activeTab, setActiveTab] = useState<'wallets' | 'transits' | 'recharge' | 'plazas'>('wallets');
  const [searchQuery, setSearchQuery] = useState('');

  // Topup Form State
  const [rechargeVehicle, setRechargeVehicle] = useState(wallets[1].vehicleNumber);
  const [rechargeAmount, setRechargeAmount] = useState(5000);
  const [rechargeSuccess, setRechargeSuccess] = useState<string | null>(null);

  const handleRechargeWallet = (e: React.FormEvent) => {
    e.preventDefault();
    const target = wallets.find((w) => w.vehicleNumber === rechargeVehicle);
    if (!target) return;

    const newBalance = target.walletBalanceInr + Number(rechargeAmount);
    setWallets(
      wallets.map((w) =>
        w.vehicleNumber === rechargeVehicle
          ? { ...w, walletBalanceInr: newBalance, isLowBalance: false, lastRechargeDate: new Date().toISOString().split('T')[0] }
          : w
      )
    );

    setRechargeSuccess(
      `Credited ₹${Number(rechargeAmount).toLocaleString('en-IN')} to ${target.vehicleNumber} (${target.issuingBank}). New Balance: ₹${newBalance.toLocaleString('en-IN')}`
    );
  };

  const handleDisputeTransit = (transitId: string) => {
    setTransits(
      transits.map((t) =>
        t.id === transitId
          ? {
              ...t,
              disputeStatus: 'DISPUTED_OVERCHARGE',
              disputeReason: 'NPCI NETC Overcharge Grievance Docket #NPCI-ETC-2026-9812 initiated.',
            }
          : t
      )
    );
    alert('Grievance ticket created with NPCI National Electronic Toll Collection portal.');
  };

  const filteredWallets = wallets.filter((w) => {
    const q = searchQuery.toLowerCase();
    return w.vehicleNumber.toLowerCase().includes(q) || w.issuingBank.toLowerCase().includes(q) || w.tagIdHex.toLowerCase().includes(q);
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <CreditCard className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              NHAI FASTag Electronic Toll Collection (ETC) & Corridor Expense Gateway
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            NPCI NETC tag RFID wallets, NH-65 toll plaza passage verification, return journey discounts & overcharge audit
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('wallets'); setRechargeSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'wallets'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Tag Wallets ({wallets.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('transits'); setRechargeSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'transits'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Toll Passage Log ({transits.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('recharge'); setRechargeSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'recharge'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Recharge FASTag</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('plazas'); setRechargeSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'plazas'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <MapPin className="w-3.5 h-3.5 text-gold-400" />
            <span>NH-65 Plaza Tariff</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Fleet FASTag Wallets */}
      {activeTab === 'wallets' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Bus Number, Tag ID Hex, Issuing Bank..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredWallets.map((w) => (
              <div
                key={w.id}
                className={`p-5 rounded-xl bg-charcoal-950 border space-y-3 ${
                  w.isLowBalance
                    ? 'border-red-700/80 ring-1 ring-red-700/50'
                    : 'border-charcoal-800'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-gold-400 font-mono">{w.vehicleNumber}</h4>
                    <div className="text-[10px] text-charcoal-400 font-mono mt-0.5">{w.issuingBank}</div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                    w.isLowBalance
                      ? 'bg-red-950 text-red-400 border border-red-800 animate-pulse'
                      : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                  }`}>
                    {w.isLowBalance ? 'LOW BALANCE' : 'ACTIVE / OK'}
                  </span>
                </div>

                <div className="p-3 rounded-lg bg-charcoal-900 border border-charcoal-800 space-y-1 font-mono text-xs">
                  <div className="text-charcoal-500 text-[10px] uppercase">FASTag Wallet Balance</div>
                  <div className={`text-xl font-black ${
                    w.isLowBalance ? 'text-red-400' : 'text-emerald-400'
                  }`}>
                    ₹{w.walletBalanceInr.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[10px] text-charcoal-400 pt-1 border-t border-charcoal-800 flex justify-between">
                    <span>Threshold: ₹{w.minBalanceThresholdInr}</span>
                    <span>Class: {w.vehicleClass === 'VC20_MULTI_AXLE_COACH' ? 'Multi-Axle' : '2-Axle'}</span>
                  </div>
                </div>

                <div className="space-y-1 text-[10px] font-mono text-charcoal-400">
                  <div className="truncate">EPC Tag: <strong className="text-charcoal-300">{w.tagIdHex}</strong></div>
                  <div>Last Recharged: <strong className="text-charcoal-300">{w.lastRechargeDate}</strong></div>
                </div>

                {w.isLowBalance && (
                  <button
                    type="button"
                    onClick={() => {
                      setRechargeVehicle(w.vehicleNumber);
                      setActiveTab('recharge');
                    }}
                    className="w-full py-1.5 rounded-lg bg-red-900 hover:bg-red-800 text-ivory-100 font-bold text-xs flex items-center justify-center space-x-1.5 transition"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Top-up ₹5,000 Now</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Toll Plaza Transit Log */}
      {activeTab === 'transits' && (
        <div className="space-y-3">
          <div className="overflow-x-auto rounded-xl border border-charcoal-800">
            <table className="min-w-full divide-y divide-charcoal-800 text-xs font-mono">
              <thead className="bg-charcoal-950 text-charcoal-400 uppercase text-[10px]">
                <tr>
                  <th className="p-3 text-left">Transit Ref #</th>
                  <th className="p-3 text-left">Bus Number</th>
                  <th className="p-3 text-left">Toll Plaza & Lane</th>
                  <th className="p-3 text-right">Standard Fee</th>
                  <th className="p-3 text-right">Deducted (₹)</th>
                  <th className="p-3 text-right">Return Discount</th>
                  <th className="p-3 text-center">Status / Audit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-800 bg-charcoal-900/60">
                {transits.map((t) => (
                  <tr key={t.id} className="hover:bg-charcoal-850/50">
                    <td className="p-3 text-gold-400 font-bold">{t.transitReference}</td>
                    <td className="p-3 text-ivory-100 font-bold">{t.vehicleNumber}</td>
                    <td className="p-3 text-charcoal-300 font-sans">
                      <div className="font-bold text-ivory-100">{t.tollPlazaName}</div>
                      <div className="text-[10px] text-charcoal-400 font-mono">{t.laneNumber} &bull; {t.transitTimestamp}</div>
                    </td>
                    <td className="p-3 text-right text-charcoal-400">₹{t.standardFeeInr}</td>
                    <td className="p-3 text-right font-bold text-ivory-100">₹{t.deductedAmountInr}</td>
                    <td className="p-3 text-right text-emerald-400 font-bold">
                      {t.returnDiscountInr > 0 ? `₹${t.returnDiscountInr}` : '&mdash;'}
                    </td>
                    <td className="p-3 text-center">
                      {t.disputeStatus === 'DISPUTED_OVERCHARGE' ? (
                        <div className="space-y-1">
                          <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-amber-950 text-amber-400 border border-amber-800 block">
                            OVERCHARGE CLAIM FILED
                          </span>
                          <span className="text-[9px] text-charcoal-400 block truncate max-w-[150px] mx-auto">
                            {t.disputeReason}
                          </span>
                        </div>
                      ) : (
                        <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-emerald-950 text-emerald-400 border border-emerald-800">
                          CLEARED
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 3: Recharge FASTag Wallet Form */}
      {activeTab === 'recharge' && (
        <form onSubmit={handleRechargeWallet} className="space-y-4">
          {rechargeSuccess && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-1 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>FASTAG WALLET TOP-UP SUCCESSFUL</span>
              </div>
              <p>{rechargeSuccess}</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Select Fleet Coach to Recharge
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Coach Registration Number</label>
                <select
                  value={rechargeVehicle}
                  onChange={(e) => setRechargeVehicle(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                >
                  {wallets.map((w) => (
                    <option key={w.id} value={w.vehicleNumber}>
                      {w.vehicleNumber} &bull; {w.issuingBank} (Balance: ₹{w.walletBalanceInr})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Recharge Amount (INR)</label>
                <input
                  type="number"
                  min={1000}
                  step={500}
                  value={rechargeAmount}
                  onChange={(e) => setRechargeAmount(Number(e.target.value))}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono font-bold"
                />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Corporate Banking Payment Gateway
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Payment Method</label>
                <div className="p-2.5 rounded-lg bg-charcoal-900 text-xs text-ivory-100 font-mono">
                  GatiMarg Central Corporate Treasury &bull; NPCI Auto-Debit Mandate
                </div>
              </div>

              <div className="p-3 rounded-lg bg-charcoal-900 text-[11px] text-charcoal-400 font-mono space-y-1">
                <div className="text-gold-400 font-bold">Corridor Trip Cost Advisory:</div>
                <p>
                  A single one-way trip along NH-65 (Hyderabad to Vijayawada) consumes ₹2,070 for multi-axle coaches. Ensure balance stays above ₹2,500 to prevent checkpost boom barrier stops.
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-2"
            >
              <Wallet className="w-4 h-4 text-gold-400" />
              <span>Authorize NPCI Instant FASTag Balance Credit</span>
            </button>
          </div>
        </form>
      )}

      {/* VIEW 4: NH-65 Plaza Tariff Schedule */}
      {activeTab === 'plazas' && (
        <div className="space-y-4">
          <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800 flex items-center justify-between text-xs font-mono">
            <span className="text-charcoal-400">National Highway 65 Corridor:</span>
            <strong className="text-gold-400">Hyderabad (MGBS) &harr; Vijayawada (PNBS) (275 km)</strong>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {NH65_TOLL_PLAZAS.map((plaza, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3 font-mono text-xs"
              >
                <div className="border-b border-charcoal-850 pb-2">
                  <span className="text-[10px] text-gold-400 font-bold uppercase block">Plaza #{idx + 1} &bull; Km {plaza.chainageKm}</span>
                  <h4 className="text-sm font-bold text-ivory-100 mt-0.5">{plaza.plazaName}</h4>
                  <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">{plaza.concessionaire}</div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2 rounded bg-charcoal-900">
                    <span className="text-charcoal-500 text-[10px] block">VC4 (2-Axle) Single:</span>
                    <strong className="text-ivory-100">₹{plaza.vc4TwoAxleSingleInr}</strong>
                  </div>
                  <div className="p-2 rounded bg-charcoal-900">
                    <span className="text-charcoal-500 text-[10px] block">VC4 (2-Axle) Return:</span>
                    <strong className="text-emerald-400">₹{plaza.vc4TwoAxleReturnInr}</strong>
                  </div>
                  <div className="p-2 rounded bg-charcoal-900">
                    <span className="text-charcoal-500 text-[10px] block">VC20 (Multi) Single:</span>
                    <strong className="text-gold-400">₹{plaza.vc20MultiAxleSingleInr}</strong>
                  </div>
                  <div className="p-2 rounded bg-charcoal-900">
                    <span className="text-charcoal-500 text-[10px] block">VC20 (Multi) Return:</span>
                    <strong className="text-emerald-400">₹{plaza.vc20MultiAxleReturnInr}</strong>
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
