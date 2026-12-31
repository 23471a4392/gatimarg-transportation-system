import React, { useState } from 'react';
import {
  ConcessionContract,
  MonthlyConcessionBillingSettlement,
  ConcessionType,
} from '../../types/terminalConcession';
import {
  INITIAL_CONCESSION_CONTRACTS,
  INITIAL_SETTLEMENTS,
  TerminalConcessionService,
} from '../../services/terminalConcessionService';
import {
  Store,
  DollarSign,
  Coffee,
  CheckCircle2,
  FileText,
  Building,
  Plus,
  Search,
  Zap,
  Droplet,
  Tag,
  Receipt,
} from 'lucide-react';

export const TerminalConcessionaireSettlement: React.FC = () => {
  const [contracts, setContracts] = useState<ConcessionContract[]>(INITIAL_CONCESSION_CONTRACTS);
  const [settlements, setSettlements] = useState<MonthlyConcessionBillingSettlement[]>(INITIAL_SETTLEMENTS);
  const [activeTab, setActiveTab] = useState<'settlements' | 'new_settlement' | 'contracts'>('settlements');
  const [selectedContractId, setSelectedContractId] = useState('cnc-01');

  // Form State
  const [billingMonth, setBillingMonth] = useState('September 2026');
  const [declaredSales, setDeclaredSales] = useState(1620000);
  const [electricityKwh, setElectricityKwh] = useState(2600);
  const [createdSettlement, setCreatedSettlement] = useState<MonthlyConcessionBillingSettlement | null>(null);

  const activeContract = contracts.find((c) => c.contractId === selectedContractId) || contracts[0];
  const calc = TerminalConcessionService.calculateSettlement(
    activeContract,
    Number(declaredSales),
    Number(electricityKwh)
  );

  const handleGenerateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    const invNum = `CNC-INV-2026-09${Math.floor(10 + Math.random() * 90)}`;

    const newSettlement: MonthlyConcessionBillingSettlement = {
      settlementInvoiceNumber: invNum,
      contractId: activeContract.contractId,
      concessionaireName: activeContract.concessionaireName,
      stallUnitNumber: activeContract.stallUnitNumber,
      billingMonth,
      declaredMonthlyGrossSalesInr: Number(declaredSales),
      revenueShareAmountInr: Math.round((Number(declaredSales) * activeContract.turnoverRevenueSharePercent) / 100),
      actualRentPayableInr: calc.actualRent,
      electricityUnitsConsumedKwh: Number(electricityKwh),
      electricityChargesInr: calc.electricityCost,
      waterChargesInr: activeContract.waterMonthlyFlatInr,
      totalBeforeGstInr: calc.totalBeforeGst,
      gst18PercentInr: calc.gst18,
      tdsDeductedInr: calc.tds10,
      netPayableToGatiMargInr: calc.netPayable,
      paymentStatus: 'INVOICE_DISPATCHED_PENDING',
      settlementDate: new Date().toISOString().substring(0, 10),
    };

    setSettlements([newSettlement, ...settlements]);
    setCreatedSettlement(newSettlement);
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Store className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Terminal Food Court, VIP Lounge & Concessionaire Billing Settlement
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Hyderabad MGBS & Vijayawada PNBS commercial stalls, Minimum Monthly Guarantee (MMG) & utility sub-meters
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('settlements'); setCreatedSettlement(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'settlements'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Billing Invoices ({settlements.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_settlement'); setCreatedSettlement(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_settlement'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Generate Monthly Settlement</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('contracts'); setCreatedSettlement(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'contracts'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Commercial Leases ({contracts.length})
          </button>
        </div>
      </div>

      {/* VIEW 1: Settlement Invoices */}
      {activeTab === 'settlements' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {settlements.map((s) => (
              <div
                key={s.settlementInvoiceNumber}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{s.settlementInvoiceNumber}</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">{s.concessionaireName}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      Stall: <strong className="text-ivory-200">{s.stallUnitNumber}</strong> &bull; Month: {s.billingMonth}
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    s.paymentStatus === 'PAYMENT_RECEIVED_RECONCILED'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : 'bg-amber-950 text-amber-400 border border-amber-800'
                  }`}>
                    {s.paymentStatus.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1.5 text-[11px]">
                  <div className="flex justify-between text-charcoal-400">
                    <span>Declared Gross Sales:</span>
                    <strong className="text-ivory-100">₹{s.declaredMonthlyGrossSalesInr.toLocaleString()}</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Base Rent (Max MMG / %):</span>
                    <span className="text-ivory-200">₹{s.actualRentPayableInr.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Sub-Meter Electricity ({s.electricityUnitsConsumedKwh} kWh):</span>
                    <span className="text-ivory-200">₹{s.electricityChargesInr.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Water Flat Charges:</span>
                    <span className="text-ivory-200">₹{s.waterChargesInr.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>GST (18% SAC 9972):</span>
                    <span className="text-ivory-200">+₹{s.gst18PercentInr.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>TDS Deducted (10% Sec 194-I):</span>
                    <span className="text-amber-400">-₹{s.tdsDeductedInr.toLocaleString()}</span>
                  </div>
                  <div className="pt-1.5 border-t border-charcoal-800 flex justify-between text-xs font-bold text-emerald-400">
                    <span>Net Invoice Payable to GatiMarg:</span>
                    <span className="text-sm">₹{s.netPayableToGatiMargInr.toLocaleString()}</span>
                  </div>
                </div>

                <div className="text-[10px] text-charcoal-500 pt-1">
                  Settlement Issued: {s.settlementDate}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Generate Settlement Form */}
      {activeTab === 'new_settlement' && (
        <form onSubmit={handleGenerateInvoice} className="space-y-6">
          {createdSettlement && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>INVOICE ISSUED: {createdSettlement.settlementInvoiceNumber}</span>
              </div>
              <p>
                Settlement computed for {createdSettlement.concessionaireName}. Net Payable to GatiMarg: ₹{createdSettlement.netPayableToGatiMargInr.toLocaleString()}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Concessionaire & Month
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Commercial Concessionaire</label>
                <select
                  value={selectedContractId}
                  onChange={(e) => setSelectedContractId(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  {contracts.map((c) => (
                    <option key={c.contractId} value={c.contractId}>
                      {c.concessionaireName} &bull; {c.stallUnitNumber} ({c.terminalLocation.replace(/_/g, ' ')})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Billing Month</label>
                <input
                  type="text"
                  value={billingMonth}
                  onChange={(e) => setBillingMonth(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Declared Gross Sales (INR)</label>
                <input
                  type="number"
                  value={declaredSales}
                  onChange={(e) => setDeclaredSales(Number(e.target.value))}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-bold"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Sub-Meter Electricity Consumed (kWh Units)</label>
                <input
                  type="number"
                  value={electricityKwh}
                  onChange={(e) => setElectricityKwh(Number(e.target.value))}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Settlement Math Breakdown
              </h3>

              <div className="p-4 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-2">
                <div className="flex justify-between text-charcoal-400">
                  <span>Minimum Guarantee (MMG):</span>
                  <span className="text-ivory-200">₹{activeContract.monthlyMinimumGuaranteeInr.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Revenue Share ({activeContract.turnoverRevenueSharePercent}% of Sales):</span>
                  <span className="text-ivory-200">₹{Math.round((Number(declaredSales) * activeContract.turnoverRevenueSharePercent) / 100).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-emerald-400 font-bold">
                  <span>Actual Rent Applicable:</span>
                  <span>₹{calc.actualRent.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Electricity ({electricityKwh} kWh @ ₹{activeContract.subMeterElectricityKwhRateInr}):</span>
                  <span className="text-ivory-200">₹{calc.electricityCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Water Charges:</span>
                  <span className="text-ivory-200">₹{activeContract.waterMonthlyFlatInr.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>GST (18%):</span>
                  <span className="text-ivory-200">+₹{calc.gst18.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>TDS (10% Sec 194-I):</span>
                  <span className="text-amber-400">-₹{calc.tds10.toLocaleString()}</span>
                </div>
                <div className="pt-2 border-t border-charcoal-800 flex justify-between text-emerald-400 font-bold text-sm">
                  <span>Net Payable to GatiMarg:</span>
                  <span>₹{calc.netPayable.toLocaleString()}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
              >
                <Receipt className="w-4 h-4 text-gold-400" />
                <span>Generate Statutory Concession Invoice</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* VIEW 3: Leases Master */}
      {activeTab === 'contracts' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
          {contracts.map((contract) => (
            <div
              key={contract.contractId}
              className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
            >
              <div className="border-b border-charcoal-850 pb-2">
                <span className="text-xs font-bold text-gold-400">{contract.stallUnitNumber}</span>
                <h4 className="text-base font-bold text-ivory-100 mt-0.5">{contract.concessionaireName}</h4>
                <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                  Terminal: <strong className="text-ivory-200">{contract.terminalLocation.replace(/_/g, ' ')}</strong>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-[11px] space-y-1">
                <div className="flex justify-between text-charcoal-400">
                  <span>Area:</span>
                  <span className="text-ivory-100">{contract.leasedAreaSqFt} Sq.Ft</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Monthly Min Guarantee:</span>
                  <strong className="text-emerald-400">₹{contract.monthlyMinimumGuaranteeInr.toLocaleString()}</strong>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Turnover Rev Share:</span>
                  <span className="text-gold-400 font-bold">{contract.turnoverRevenueSharePercent}%</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Power Tariff:</span>
                  <span className="text-ivory-200">₹{contract.subMeterElectricityKwhRateInr}/kWh</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>GSTIN:</span>
                  <span className="text-charcoal-300 text-[10px]">{contract.gstinNumber}</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Lease Valid Until:</span>
                  <span className="text-ivory-200">{contract.contractValidUntil}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
