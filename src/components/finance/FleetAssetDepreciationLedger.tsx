import React, { useState } from 'react';
import {
  FleetBusAssetRecord,
  EmiAmortizationMonthlyInstallment,
  DepreciationMethod,
  FinancingLender,
} from '../../types/assetDepreciation';
import {
  INITIAL_FLEET_ASSETS,
  AssetDepreciationService,
} from '../../services/assetDepreciationService';
import {
  Coins,
  TrendingDown,
  Building,
  CheckCircle2,
  Calendar,
  FileText,
  Search,
  Plus,
  ArrowRight,
  ShieldCheck,
  Percent,
} from 'lucide-react';

export const FleetAssetDepreciationLedger: React.FC = () => {
  const [assets, setAssets] = useState<FleetBusAssetRecord[]>(INITIAL_FLEET_ASSETS);
  const [selectedAssetTag, setSelectedAssetTag] = useState('FA-BUS-2024-001');
  const [activeTab, setActiveTab] = useState<'asset_register' | 'amortization' | 'new_capitalization'>('asset_register');
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [busVehicle, setBusVehicle] = useState('TS 07 UC 1122');
  const [vinNumber, setVinNumber] = useState('YV3R86228NA994012');
  const [makeModel, setMakeModel] = useState('Volvo B11R 9600 Multi-Axle Luxury Sleeper (15m)');
  const [costInr, setCostInr] = useState(17000000);
  const [loanPrincipal, setLoanPrincipal] = useState(13000000);
  const [interestRate, setInterestRate] = useState(8.85);
  const [tenureMonths, setTenureMonths] = useState(60);
  const [lender, setLender] = useState<FinancingLender>('HDFC_BANK_COMMERCIAL_VEHICLE');
  const [createdAsset, setCreatedAsset] = useState<FleetBusAssetRecord | null>(null);

  const selectedAsset = assets.find((a) => a.assetTag === selectedAssetTag) || assets[0];
  const amortizationSchedule = AssetDepreciationService.generateAmortizationSample(selectedAsset);

  const handleCapitalizeAsset = (e: React.FormEvent) => {
    e.preventDefault();
    const tagNum = `FA-BUS-2026-0${Math.floor(10 + Math.random() * 90)}`;
    const calcEmi = AssetDepreciationService.calculateEmi(Number(loanPrincipal), Number(interestRate), Number(tenureMonths));
    const residual = Math.round(Number(costInr) * 0.05);

    const newAsset: FleetBusAssetRecord = {
      assetTag: tagNum,
      busVehicleNumber: busVehicle,
      chassisVinNumber: vinNumber,
      makeModel,
      procurementDate: new Date().toISOString().substring(0, 10),
      usefulLifeYears: 8,
      capitalizedOriginalCostInr: Number(costInr),
      residualSalvageValueInr: residual,
      accumulatedDepreciationInr: 0,
      currentBookValueInr: Number(costInr),
      depreciationMethod: 'STRAIGHT_LINE_SLM',
      financingLender: lender,
      loanAccountNumber: `${lender.substring(0, 4)}-CV-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      principalLoanAmountInr: Number(loanPrincipal),
      annualInterestRatePercent: Number(interestRate),
      loanTenureMonths: Number(tenureMonths),
      monthlyEmiAmountInr: calcEmi,
      remainingLoanBalanceInr: Number(loanPrincipal),
      isHypothecationActive: true,
    };

    setAssets([newAsset, ...assets]);
    setCreatedAsset(newAsset);
  };

  const filteredAssets = assets.filter((a) => {
    const q = searchQuery.toLowerCase();
    return (
      a.assetTag.toLowerCase().includes(q) ||
      a.busVehicleNumber.toLowerCase().includes(q) ||
      a.makeModel.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Coins className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Fleet Asset Capitalization, Depreciation & Bank EMI Amortization
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Companies Act 2013 Sch II WDV/SLM, Sec 32 accelerated EV tax depreciation & commercial loan hypothecation
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('asset_register'); setCreatedAsset(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'asset_register'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Fixed Asset Register ({assets.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('amortization'); setCreatedAsset(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'amortization'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Loan EMI Amortization
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_capitalization'); setCreatedAsset(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_capitalization'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Capitalize New Bus Asset</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Fixed Asset Register */}
      {activeTab === 'asset_register' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Asset Tag, Registration, Coach Model..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
            {filteredAssets.map((asset) => (
              <div
                key={asset.assetTag}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{asset.assetTag}</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">{asset.busVehicleNumber}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      {asset.makeModel}
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    asset.isHypothecationActive
                      ? 'bg-amber-950 text-amber-400 border border-amber-800'
                      : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                  }`}>
                    {asset.isHypothecationActive ? 'BANK HYPOTHECATION' : 'DEBT FREE'}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1.5 text-[11px]">
                  <div className="flex justify-between text-charcoal-400">
                    <span>Capitalized Cost:</span>
                    <strong className="text-ivory-100">₹{asset.capitalizedOriginalCostInr.toLocaleString()}</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Accumulated Depreciation:</span>
                    <span className="text-red-400">-₹{asset.accumulatedDepreciationInr.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Net Book Value:</span>
                    <strong className="text-emerald-400 font-bold">₹{asset.currentBookValueInr.toLocaleString()}</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Depreciation Method:</span>
                    <span className="text-ivory-200">{asset.depreciationMethod.replace(/_/g, ' ')}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Lender:</span>
                    <span className="text-gold-400">{asset.financingLender.replace(/_/g, ' ')}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Monthly Loan EMI:</span>
                    <span className="text-ivory-100">₹{asset.monthlyEmiAmountInr.toLocaleString()} / mo</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Outstanding Debt:</span>
                    <span className="text-amber-400 font-bold">₹{asset.remainingLoanBalanceInr.toLocaleString()}</span>
                  </div>
                </div>

                <div className="text-[10px] text-charcoal-500 pt-1">
                  Procured & Capitalized: {asset.procurementDate}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Loan EMI Amortization Schedule */}
      {activeTab === 'amortization' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="flex items-center space-x-3 p-4 rounded-xl bg-charcoal-950 border border-charcoal-800">
            <span className="text-charcoal-400">Select Asset Loan:</span>
            <select
              value={selectedAssetTag}
              onChange={(e) => setSelectedAssetTag(e.target.value)}
              className="bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1 text-xs text-gold-400 font-bold"
            >
              {assets.map((a) => (
                <option key={a.assetTag} value={a.assetTag}>
                  {a.assetTag} &bull; {a.busVehicleNumber} ({a.financingLender.replace(/_/g, ' ')})
                </option>
              ))}
            </select>
          </div>

          <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
            <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
              6-Month Commercial Loan Amortization Schedule ({selectedAsset.financingLender})
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-charcoal-800 text-[10px] text-charcoal-400 uppercase">
                    <th className="py-2 px-3">Inst #</th>
                    <th className="py-2 px-3">Due Date</th>
                    <th className="py-2 px-3 text-right">Opening Principal</th>
                    <th className="py-2 px-3 text-right">Total Monthly EMI</th>
                    <th className="py-2 px-3 text-right text-emerald-400">Principal</th>
                    <th className="py-2 px-3 text-right text-amber-400">Interest</th>
                    <th className="py-2 px-3 text-right">Closing Debt Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal-850">
                  {amortizationSchedule.map((row) => (
                    <tr key={row.monthNumber} className="hover:bg-charcoal-900/50">
                      <td className="py-2 px-3 font-bold text-ivory-100">Month {row.monthNumber}</td>
                      <td className="py-2 px-3 text-charcoal-400">{row.installmentDate}</td>
                      <td className="py-2 px-3 text-right">₹{row.openingPrincipalInr.toLocaleString()}</td>
                      <td className="py-2 px-3 text-right font-bold text-ivory-100">₹{row.monthlyEmiInr.toLocaleString()}</td>
                      <td className="py-2 px-3 text-right text-emerald-400 font-bold">₹{row.principalComponentInr.toLocaleString()}</td>
                      <td className="py-2 px-3 text-right text-amber-400">₹{row.interestComponentInr.toLocaleString()}</td>
                      <td className="py-2 px-3 text-right font-bold text-gold-400">₹{row.closingPrincipalInr.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: Capitalize New Asset Form */}
      {activeTab === 'new_capitalization' && (
        <form onSubmit={handleCapitalizeAsset} className="space-y-6">
          {createdAsset && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>FLEET ASSET CAPITALIZED: {createdAsset.assetTag}</span>
              </div>
              <p>
                Asset capitalized for vehicle {createdAsset.busVehicleNumber}. Capitalized Cost: ₹{createdAsset.capitalizedOriginalCostInr.toLocaleString()}. Computed Monthly EMI: ₹{createdAsset.monthlyEmiAmountInr.toLocaleString()}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Coach Specification & Capital Outlay
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Registration #</label>
                  <input
                    type="text"
                    value={busVehicle}
                    onChange={(e) => setBusVehicle(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Chassis VIN</label>
                  <input
                    type="text"
                    value={vinNumber}
                    onChange={(e) => setVinNumber(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Make & Model</label>
                <input
                  type="text"
                  value={makeModel}
                  onChange={(e) => setMakeModel(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Total Capitalized Cost (INR)</label>
                <input
                  type="number"
                  value={costInr}
                  onChange={(e) => setCostInr(Number(e.target.value))}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-bold"
                />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Commercial Debt Financing & Hypothecation
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Financing Lender</label>
                  <select
                    value={lender}
                    onChange={(e) => setLender(e.target.value as any)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  >
                    <option value="HDFC_BANK_COMMERCIAL_VEHICLE">HDFC Bank CV Division</option>
                    <option value="SBI_INFRA_AUTO_LOAN">State Bank of India</option>
                    <option value="TATA_MOTORS_FINANCE">Tata Motors Finance Ltd</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Loan Principal (INR)</label>
                  <input
                    type="number"
                    value={loanPrincipal}
                    onChange={(e) => setLoanPrincipal(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Interest Rate (% p.a.)</label>
                  <input
                    type="number"
                    step={0.05}
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Loan Tenure (Months)</label>
                  <input
                    type="number"
                    value={tenureMonths}
                    onChange={(e) => setTenureMonths(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 flex justify-between items-center">
                <span className="text-charcoal-400">Calculated Monthly EMI:</span>
                <strong className="text-emerald-400 text-sm">
                  ₹{AssetDepreciationService.calculateEmi(Number(loanPrincipal), Number(interestRate), Number(tenureMonths)).toLocaleString()}
                </strong>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
              >
                <Coins className="w-4 h-4 text-gold-400" />
                <span>Capitalize Asset & Register Loan Hypothecation</span>
              </button>
            </div>
          </div>
        </form>
      )}

    </div>
  );
};
