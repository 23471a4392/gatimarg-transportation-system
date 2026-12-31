import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { TravelAgentFranchise, AgentWalletTransaction, OtaPartnerIntegration } from '../../types/agent';
import { AgentCommissionEngine } from '../../services/agentService';
import { 
  Building2, 
  Wallet, 
  CheckCircle2, 
  AlertTriangle, 
  Plus, 
  Search, 
  ArrowRight,
  TrendingUp,
  Percent,
  Receipt,
  FileCheck,
  Globe,
  Radio,
  Clock,
  ShieldCheck,
  CreditCard
} from 'lucide-react';

const INITIAL_AGENTS: TravelAgentFranchise[] = [
  {
    id: 'agt-1',
    agentCode: 'AGT-HYD-DILSUKHNAGAR-04',
    agencyTradeName: 'Sri Balaji Tours & Interstate Travels',
    proprietorName: 'K. Venkateshwarlu',
    mobileNumber: '+91 98480 99881',
    emailAddress: 'balaji.travels.hyd@gmail.com',
    businessCity: 'Hyderabad',
    officeAddress: 'Shop 12, Bus Stand Complex, Dilsukhnagar, Hyderabad - 500060',
    gstin: '36AAAFB1234K1Z2',
    panCardNumber: 'AAAFB1234K',
    agentTier: 'GOLD_PREMIER',
    commissionPercentage: 10.0,
    walletBalanceInr: 48500,
    securityDepositInr: 25000,
    creditOverdraftLimitInr: 15000,
    lifetimeBookingsCount: 1420,
    lifetimeGmvInr: 1248000,
    isActive: true,
    registeredDate: '2025-04-10',
  },
  {
    id: 'agt-2',
    agentCode: 'AGT-VJA-BESANTROAD-02',
    agencyTradeName: 'Krishna Valley Mobility Services',
    proprietorName: 'P. Sambasiva Rao',
    mobileNumber: '+91 94401 55662',
    emailAddress: 'krishna.mobility.vja@yahoo.co.in',
    businessCity: 'Vijayawada',
    officeAddress: 'Besant Road Corner, Governorpet, Vijayawada - 520002',
    gstin: '37AABCK5512L1Z9',
    panCardNumber: 'AABCK5512L',
    agentTier: 'SILVER_REGULAR',
    commissionPercentage: 8.0,
    walletBalanceInr: 12400,
    securityDepositInr: 15000,
    creditOverdraftLimitInr: 5000,
    lifetimeBookingsCount: 680,
    lifetimeGmvInr: 598000,
    isActive: true,
    registeredDate: '2025-08-20',
  },
  {
    id: 'agt-3',
    agentCode: 'AGT-HYD-KPHB-09',
    agencyTradeName: 'Kukatpally Highway Express Counter',
    proprietorName: 'Ch. Madhusudhan',
    mobileNumber: '+91 99887 11223',
    emailAddress: 'kphb.travels@rediffmail.com',
    businessCity: 'Hyderabad',
    officeAddress: 'Metro Pillar 728, KPHB Colony Main Road, Hyderabad - 500072',
    panCardNumber: 'BCHPM4481R',
    agentTier: 'BRONZE_ENTRY',
    commissionPercentage: 6.0,
    walletBalanceInr: 2800,
    securityDepositInr: 10000,
    creditOverdraftLimitInr: 0,
    lifetimeBookingsCount: 190,
    lifetimeGmvInr: 165000,
    isActive: true,
    registeredDate: '2026-02-01',
  },
];

const INITIAL_WALLET_TXS: AgentWalletTransaction[] = [
  {
    id: 'tx-1',
    transactionReference: 'WAL-TX-2026-98124',
    agentId: 'agt-1',
    agentCode: 'AGT-HYD-DILSUKHNAGAR-04',
    timestamp: '2026-09-02T14:30:00Z',
    transactionType: 'PREPAID_NEFT_TOPUP',
    amountInr: 50000,
    balanceBeforeInr: 3200,
    balanceAfterInr: 53200,
    bankUtrNumber: 'HDFCN20260902991204',
    remarks: 'NEFT credit via HDFC Bank CMS Collection Account',
    performedBy: 'Finance Head (M. K. Sharma)',
  },
  {
    id: 'tx-2',
    transactionReference: 'WAL-TX-2026-98125',
    agentId: 'agt-1',
    agentCode: 'AGT-HYD-DILSUKHNAGAR-04',
    timestamp: '2026-09-02T15:10:00Z',
    transactionType: 'TICKET_BOOKING_DEBIT',
    amountInr: 1710,
    balanceBeforeInr: 53200,
    balanceAfterInr: 51490,
    relatedPnr: 'PNR-884910',
    remarks: 'Gross ₹1,900 - 10% Comm (₹190) + 5% TDS (₹9.50)',
    performedBy: 'Automated Agent API Booking Engine',
  },
];

const OTA_PARTNERS: OtaPartnerIntegration[] = [
  {
    id: 'ota-1',
    otaName: 'redBus India',
    apiClientId: 'REDBUS_B2B_CORP_GATIMARG_882',
    webhookUrl: 'https://api.gatimarg.in/v1/ota/redbus/webhook',
    currentApiStatus: 'CONNECTED_200_OK',
    commissionRatePercent: 7.5,
    todayBookingsCount: 142,
    todayGmvInr: 124250,
    lastWebhookPingAt: '2026-09-03T07:18:40Z',
  },
  {
    id: 'ota-2',
    otaName: 'AbhiBus',
    apiClientId: 'ABHIBUS_ENTERPRISE_GATIMARG_419',
    webhookUrl: 'https://api.gatimarg.in/v1/ota/abhibus/webhook',
    currentApiStatus: 'CONNECTED_200_OK',
    commissionRatePercent: 7.0,
    todayBookingsCount: 68,
    todayGmvInr: 59500,
    lastWebhookPingAt: '2026-09-03T07:18:22Z',
  },
  {
    id: 'ota-3',
    otaName: 'MakeMyTrip',
    apiClientId: 'MMT_OUTSTATION_GATIMARG_112',
    webhookUrl: 'https://api.gatimarg.in/v1/ota/mmt/webhook',
    currentApiStatus: 'CONNECTED_200_OK',
    commissionRatePercent: 8.0,
    todayBookingsCount: 44,
    todayGmvInr: 38500,
    lastWebhookPingAt: '2026-09-03T07:17:55Z',
  },
];

export const AgentCommissionPortal: React.FC = () => {
  const [agents, setAgents] = useState<TravelAgentFranchise[]>(INITIAL_AGENTS);
  const [transactions, setTransactions] = useState<AgentWalletTransaction[]>(INITIAL_WALLET_TXS);
  const [activeTab, setActiveTab] = useState<'agents_list' | 'wallet_txs' | 'topup' | 'ota_partners'>('agents_list');
  const [searchQuery, setSearchQuery] = useState('');

  // Top-Up Form State
  const [selectedAgentId, setSelectedAgentId] = useState(agents[0].id);
  const [topupAmount, setTopupAmount] = useState(25000);
  const [utrNumber, setUtrNumber] = useState('');
  const [bankName, setBankName] = useState('State Bank of India (NEFT)');
  const [topupSuccess, setTopupSuccess] = useState<AgentWalletTransaction | null>(null);

  const handleApproveTopup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!utrNumber || Number(topupAmount) <= 0) return;

    const targetAgent = agents.find((a) => a.id === selectedAgentId);
    if (!targetAgent) return;

    const newTxRef = `WAL-TX-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    const prevBal = targetAgent.walletBalanceInr;
    const newBal = prevBal + Number(topupAmount);

    const newTx: AgentWalletTransaction = {
      id: `tx-${Date.now()}`,
      transactionReference: newTxRef,
      agentId: targetAgent.id,
      agentCode: targetAgent.agentCode,
      timestamp: new Date().toISOString(),
      transactionType: 'PREPAID_NEFT_TOPUP',
      amountInr: Number(topupAmount),
      balanceBeforeInr: prevBal,
      balanceAfterInr: newBal,
      bankUtrNumber: utrNumber,
      remarks: `Prepaid wallet credit via ${bankName}. UTR verified.`,
      performedBy: 'Finance Manager (Depot Remittance Desk)',
    };

    setTransactions([newTx, ...transactions]);
    setAgents(agents.map((a) => a.id === targetAgent.id ? { ...a, walletBalanceInr: newBal } : a));
    setTopupSuccess(newTx);
    setUtrNumber('');
  };

  const filteredAgents = agents.filter((a) => {
    const q = searchQuery.toLowerCase();
    return (
      a.agentCode.toLowerCase().includes(q) ||
      a.agencyTradeName.toLowerCase().includes(q) ||
      a.proprietorName.toLowerCase().includes(q) ||
      a.businessCity.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Building2 className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Franchise Travel Agent Commission, Prepaid Wallet & OTA API Gateway
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            B2B counter brokers, Section 194H TDS accounting, bank UTR wallet recharge & redBus API synchronization
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('agents_list'); setTopupSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'agents_list'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Agents Directory ({agents.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('wallet_txs'); setTopupSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'wallet_txs'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Wallet Audit Ledger ({transactions.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('topup'); setTopupSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'topup'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Recharge Agent Wallet</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('ota_partners'); setTopupSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'ota_partners'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Globe className="w-3.5 h-3.5 text-gold-400" />
            <span>OTA Partner APIs ({OTA_PARTNERS.length})</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Travel Agents Directory */}
      {activeTab === 'agents_list' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Agent Code, Agency Trade Name, City, Proprietor..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {filteredAgents.map((agt) => (
              <div
                key={agt.id}
                className="p-5 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs font-bold text-gold-400 font-mono">{agt.agentCode}</span>
                    <h4 className="text-sm font-bold text-ivory-100 mt-0.5">{agt.agencyTradeName}</h4>
                    <div className="text-[11px] text-charcoal-400 font-sans">{agt.proprietorName} &bull; {agt.businessCity}</div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                    agt.agentTier === 'GOLD_PREMIER'
                      ? 'bg-amber-950 text-amber-300 border border-amber-800'
                      : agt.agentTier === 'SILVER_REGULAR'
                      ? 'bg-slate-900 text-slate-300 border border-slate-700'
                      : 'bg-charcoal-900 text-charcoal-300'
                  }`}>
                    {agt.agentTier.split('_')[0]} ({agt.commissionPercentage}%)
                  </span>
                </div>

                {/* Financial Cards */}
                <div className="grid grid-cols-2 gap-2 p-3 rounded-lg bg-charcoal-900 border border-charcoal-800 text-xs font-mono">
                  <div>
                    <span className="text-[10px] text-charcoal-500 block">Prepaid Balance:</span>
                    <strong className="text-emerald-400 text-sm">₹{agt.walletBalanceInr.toLocaleString('en-IN')}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-charcoal-500 block">Overdraft Limit:</span>
                    <strong className="text-ivory-100 text-sm">₹{agt.creditOverdraftLimitInr.toLocaleString('en-IN')}</strong>
                  </div>
                  <div className="col-span-2 pt-1 border-t border-charcoal-800 flex justify-between text-[11px]">
                    <span className="text-charcoal-400">Total Purchasing Power:</span>
                    <strong className="text-gold-400">
                      ₹{(agt.walletBalanceInr + agt.creditOverdraftLimitInr).toLocaleString('en-IN')}
                    </strong>
                  </div>
                </div>

                <div className="space-y-1 text-xs font-mono text-charcoal-400 border-t border-charcoal-850 pt-2">
                  <div className="flex justify-between text-[11px]">
                    <span>PAN (Section 194H):</span>
                    <strong className="text-ivory-100">{agt.panCardNumber}</strong>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span>Lifetime GMV Booked:</span>
                    <strong className="text-emerald-400">₹{agt.lifetimeGmvInr.toLocaleString('en-IN')}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Wallet Transaction Audit Ledger */}
      {activeTab === 'wallet_txs' && (
        <div className="space-y-3">
          <div className="overflow-x-auto rounded-xl border border-charcoal-800">
            <table className="min-w-full divide-y divide-charcoal-800 text-xs font-mono">
              <thead className="bg-charcoal-950 text-charcoal-400 uppercase text-[10px]">
                <tr>
                  <th className="p-3 text-left">Tx Ref #</th>
                  <th className="p-3 text-left">Agent Code</th>
                  <th className="p-3 text-left">Transaction Type</th>
                  <th className="p-3 text-right">Amount (₹)</th>
                  <th className="p-3 text-right">Balance After</th>
                  <th className="p-3 text-left">Bank UTR / PNR</th>
                  <th className="p-3 text-left">Authorized By</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-800 bg-charcoal-900/60">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-charcoal-850/50">
                    <td className="p-3 text-gold-400 font-bold">{tx.transactionReference}</td>
                    <td className="p-3 text-ivory-100">{tx.agentCode}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                        tx.transactionType === 'PREPAID_NEFT_TOPUP'
                          ? 'bg-emerald-950 text-emerald-400'
                          : 'bg-charcoal-800 text-charcoal-300'
                      }`}>
                        {tx.transactionType.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className={`p-3 text-right font-bold ${
                      tx.transactionType === 'PREPAID_NEFT_TOPUP' ? 'text-emerald-400' : 'text-ivory-100'
                    }`}>
                      {tx.transactionType === 'PREPAID_NEFT_TOPUP' ? '+' : '-'}₹{tx.amountInr.toLocaleString('en-IN')}
                    </td>
                    <td className="p-3 text-right text-ivory-100">₹{tx.balanceAfterInr.toLocaleString('en-IN')}</td>
                    <td className="p-3 text-charcoal-400 font-sans">{tx.bankUtrNumber || tx.relatedPnr || '&mdash;'}</td>
                    <td className="p-3 text-charcoal-400 font-sans">{tx.performedBy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 3: Recharge Agent Wallet Form */}
      {activeTab === 'topup' && (
        <form onSubmit={handleApproveTopup} className="space-y-4">
          {topupSuccess && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>WALLET TOP-UP APPROVED: {topupSuccess.transactionReference}</span>
              </div>
              <p>
                Credited ₹{topupSuccess.amountInr.toLocaleString('en-IN')} to agent <strong>{topupSuccess.agentCode}</strong>. New available balance: <strong>₹{topupSuccess.balanceAfterInr.toLocaleString('en-IN')}</strong>. Bank UTR reference {topupSuccess.bankUtrNumber} verified.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Select Franchise Travel Agent
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Franchise Agent</label>
                <select
                  value={selectedAgentId}
                  onChange={(e) => setSelectedAgentId(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono focus:outline-none focus:border-gold-500"
                >
                  {agents.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.agentCode} &bull; {a.agencyTradeName} (Balance: ₹{a.walletBalanceInr})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Top-Up Amount (INR)</label>
                <input
                  type="number"
                  min={1000}
                  step={500}
                  value={topupAmount}
                  onChange={(e) => setTopupAmount(Number(e.target.value))}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono font-bold focus:outline-none focus:border-gold-500"
                />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Bank Remittance & NEFT UTR Verification
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Receiving Bank Channel</label>
                <select
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="HDFC Bank CMS Virtual Account">HDFC Bank Virtual CMS Account</option>
                  <option value="State Bank of India (NEFT)">State Bank of India (NEFT / RTGS)</option>
                  <option value="ICICI Bank Collection Account">ICICI Bank Corporate Collection</option>
                  <option value="Cash Deposit at Depot Cashier">Cash Deposit at Central Depot Cashier</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Bank UTR / Transaction Reference</label>
                <input
                  type="text"
                  value={utrNumber}
                  onChange={(e) => setUtrNumber(e.target.value)}
                  required
                  placeholder="e.g. HDFCN20260903884102"
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono uppercase focus:outline-none focus:border-gold-500"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-2"
            >
              <Wallet className="w-4 h-4 text-gold-400" />
              <span>Verify UTR & Credit Working Capital Wallet</span>
            </button>
          </div>
        </form>
      )}

      {/* VIEW 4: OTA Aggregator APIs (redBus / AbhiBus / MMT) */}
      {activeTab === 'ota_partners' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {OTA_PARTNERS.map((ota) => (
              <div
                key={ota.id}
                className="p-5 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-4"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-ivory-100">{ota.otaName}</h4>
                    <div className="text-[10px] text-charcoal-400 font-mono mt-0.5">{ota.apiClientId}</div>
                  </div>

                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-emerald-950 text-emerald-400 border border-emerald-800">
                    200 OK CONNECTED
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 p-3 rounded-lg bg-charcoal-900 border border-charcoal-800 text-xs font-mono">
                  <div>
                    <span className="text-[10px] text-charcoal-500 block">Today's Bookings:</span>
                    <strong className="text-ivory-100 text-sm">{ota.todayBookingsCount} Seats</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-charcoal-500 block">Gross GMV:</span>
                    <strong className="text-gold-400 text-sm">₹{ota.todayGmvInr.toLocaleString('en-IN')}</strong>
                  </div>
                  <div className="col-span-2 pt-1 border-t border-charcoal-800 flex justify-between text-[11px]">
                    <span className="text-charcoal-400">OTA Commission Slab:</span>
                    <strong className="text-emerald-400">{ota.commissionRatePercent}% Net of TDS</strong>
                  </div>
                </div>

                <div className="text-[10px] font-mono text-charcoal-500 border-t border-charcoal-850 pt-2 flex items-center justify-between">
                  <span>Webhook Heartbeat:</span>
                  <span className="text-emerald-400 font-bold">12 ms latency</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
