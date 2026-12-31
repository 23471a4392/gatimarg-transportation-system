import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { BusInsurancePolicy, PucCertificate } from '../../types/insurancePortfolio';
import { INITIAL_FLEET_POLICIES, INITIAL_PUC_CERTS, InsurancePortfolioService } from '../../services/insurancePortfolioService';
import { 
  ShieldCheck, 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  Search, 
  Plus, 
  Calendar, 
  DollarSign, 
  Percent, 
  Layers, 
  Award, 
  Gauge, 
  Clock, 
  Building2,
  RefreshCw
} from 'lucide-react';

export const FleetInsurancePortfolio: React.FC = () => {
  const { buses } = useStore();
  const [policies, setPolicies] = useState<BusInsurancePolicy[]>(INITIAL_FLEET_POLICIES);
  const [pucCerts, setPucCerts] = useState<PucCertificate[]>(INITIAL_PUC_CERTS);
  const [activeTab, setActiveTab] = useState<'policies' | 'renew_quote' | 'puc_emissions'>('policies');

  // Renewal Form State
  const [selectedBus, setSelectedBus] = useState('TS 09 UA 7788');
  const [underwriter, setUnderwriter] = useState('The New India Assurance Co. Ltd.');
  const [idv, setIdv] = useState(9000000);
  const [ncb, setNcb] = useState(35);
  const [financier, setFinancier] = useState('HDFC Bank Ltd. CV Division');
  const [renewalSuccess, setRenewalSuccess] = useState<BusInsurancePolicy | null>(null);

  const quote = InsurancePortfolioService.calculateQuote(Number(idv), Number(ncb));

  const handleCreateRenewalPolicy = (e: React.FormEvent) => {
    e.preventDefault();
    const polNum = `POL-NIA-2026-${Math.floor(10000 + Math.random() * 90000)}`;

    const newPolicy: BusInsurancePolicy = {
      id: `pol-${Date.now()}`,
      policyNumber: polNum,
      busVehicleNumber: selectedBus,
      underwriterName: underwriter,
      policyType: 'COMPREHENSIVE_PACKAGE',
      idvAmountInr: Number(idv),
      basicOdPremiumInr: quote.basicOdPremiumInr,
      tpLiabilityPremiumInr: quote.tpPremiumInr,
      passengerPaCoverInr: quote.passengerPaInr,
      ncbPercent: Number(ncb),
      netPremiumInr: quote.netPremiumInr,
      gst18Inr: quote.gst18Inr,
      totalPayableInr: quote.totalPayableInr,
      startDate: '2026-10-15',
      expiryDate: '2027-10-14',
      daysRemaining: 365,
      status: 'ACTIVE_VALID',
      financierHypothecation: financier,
    };

    setPolicies([newPolicy, ...policies]);
    setRenewalSuccess(newPolicy);
  };

  const expiringCount = policies.filter((p) => p.status === 'EXPIRING_SOON').length;

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Fleet Motor Insurance Portfolio, Third-Party (TP), Own Damage (OD) & PUC Ledger
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            IRDAI statutory commercial bus policies, IDV depreciation, No-Claim Bonus (NCB) tiers & BS-6 green emissions
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('policies'); setRenewalSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'policies'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Active Policies ({policies.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('renew_quote'); setRenewalSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'renew_quote'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Renew / Underwriter Quote</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('puc_emissions'); setRenewalSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'puc_emissions'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            BS-6 PUC Emissions ({pucCerts.length})
          </button>
        </div>
      </div>

      {/* VIEW 1: Active Insurance Policies Matrix */}
      {activeTab === 'policies' && (
        <div className="space-y-4">
          {expiringCount > 0 && (
            <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-700 text-amber-300 text-xs flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>
                <strong>{expiringCount} Coach Policy Expiring within 30 Days!</strong> Renew now to preserve accumulated 25-35% No Claim Bonus (NCB) discount.
              </span>
            </div>
          )}

          <div className="overflow-x-auto rounded-xl border border-charcoal-800">
            <table className="min-w-full divide-y divide-charcoal-800 text-xs font-mono">
              <thead className="bg-charcoal-950 text-charcoal-400 uppercase text-[10px]">
                <tr>
                  <th className="p-3 text-left">Policy #</th>
                  <th className="p-3 text-left">Bus Number</th>
                  <th className="p-3 text-left">Underwriter</th>
                  <th className="p-3 text-right">IDV Valuation</th>
                  <th className="p-3 text-center">NCB Tier</th>
                  <th className="p-3 text-right">Premium + GST</th>
                  <th className="p-3 text-center">Expiry Date</th>
                  <th className="p-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-800 bg-charcoal-900/60">
                {policies.map((pol) => (
                  <tr key={pol.id} className="hover:bg-charcoal-850/50">
                    <td className="p-3 text-gold-400 font-bold">{pol.policyNumber}</td>
                    <td className="p-3 text-ivory-100 font-bold">{pol.busVehicleNumber}</td>
                    <td className="p-3 text-charcoal-300 font-sans">{pol.underwriterName}</td>
                    <td className="p-3 text-right text-ivory-200">₹{pol.idvAmountInr.toLocaleString()}</td>
                    <td className="p-3 text-center">
                      <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800">
                        {pol.ncbPercent}% NCB
                      </span>
                    </td>
                    <td className="p-3 text-right text-emerald-400 font-bold">
                      ₹{pol.totalPayableInr.toLocaleString()}
                    </td>
                    <td className="p-3 text-center text-charcoal-300">
                      {pol.expiryDate} ({pol.daysRemaining}d left)
                    </td>
                    <td className="p-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                        pol.status === 'ACTIVE_VALID'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                          : 'bg-amber-950 text-amber-400 border border-amber-800 animate-pulse'
                      }`}>
                        {pol.status.replace(/_/g, ' ')}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 2: Policy Renewal & Underwriter Quote Engine */}
      {activeTab === 'renew_quote' && (
        <form onSubmit={handleCreateRenewalPolicy} className="space-y-6">
          {renewalSuccess && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>COMMERCIAL BUS INSURANCE POLICY RENEWED: {renewalSuccess.policyNumber}</span>
              </div>
              <p>
                Successfully renewed comprehensive policy with {renewalSuccess.underwriterName} for coach {renewalSuccess.busVehicleNumber}. Premium ₹{renewalSuccess.totalPayableInr.toLocaleString()} (inclusive of 18% GST).
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Left Column: Vehicle & Underwriter Input */}
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Coach Valuation & Insurer Details
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Select Coach</label>
                <select
                  value={selectedBus}
                  onChange={(e) => setSelectedBus(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                >
                  {buses.map((b) => (
                    <option key={b.id} value={b.busNumber}>
                      {b.busNumber} &bull; {b.busType}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Insurance Underwriter</label>
                <select
                  value={underwriter}
                  onChange={(e) => setUnderwriter(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="The New India Assurance Co. Ltd.">The New India Assurance Co. Ltd.</option>
                  <option value="ICICI Lombard General Insurance Co.">ICICI Lombard General Insurance Co.</option>
                  <option value="Tata AIG General Insurance Co.">Tata AIG General Insurance Co.</option>
                  <option value="United India Insurance Co. Ltd.">United India Insurance Co. Ltd.</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Insured Declared Value (IDV ₹)</label>
                  <input
                    type="number"
                    step={100000}
                    value={idv}
                    onChange={(e) => setIdv(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">No-Claim Bonus (NCB)</label>
                  <select
                    value={ncb}
                    onChange={(e) => setNcb(Number(e.target.value))}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-emerald-400 font-bold"
                  >
                    <option value={0}>0% (New Vehicle / Claimed)</option>
                    <option value={20}>20% (1 Claim-Free Year)</option>
                    <option value={25}>25% (2 Claim-Free Years)</option>
                    <option value={35}>35% (3 Claim-Free Years)</option>
                    <option value={45}>45% (4 Claim-Free Years)</option>
                    <option value={50}>50% (Max NCB Tier)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Financier / Hypothecation</label>
                <input
                  type="text"
                  value={financier}
                  onChange={(e) => setFinancier(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>
            </div>

            {/* Right Column: IRDAI Premium Breakdown */}
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                IRDAI Tariff Premium Calculation
              </h3>

              <div className="space-y-2">
                <div className="flex justify-between text-charcoal-400">
                  <span>Basic Own Damage (OD) Premium:</span>
                  <span>₹{quote.basicOdPremiumInr.toLocaleString()}</span>
                </div>

                <div className="flex justify-between text-emerald-400 font-bold">
                  <span>Less: No-Claim Bonus ({ncb}% NCB Discount):</span>
                  <span>-₹{(quote.basicOdPremiumInr - quote.discountedOdPremiumInr).toLocaleString()}</span>
                </div>

                <div className="flex justify-between text-charcoal-300">
                  <span>Motor Third-Party (TP) Mandatory Cover:</span>
                  <span>₹{quote.tpPremiumInr.toLocaleString()}</span>
                </div>

                <div className="flex justify-between text-charcoal-300">
                  <span>Passenger PA Legal Liability (36 seats):</span>
                  <span>₹{quote.passengerPaInr.toLocaleString()}</span>
                </div>

                <div className="pt-2 border-t border-charcoal-800 flex justify-between text-ivory-100 font-bold">
                  <span>Net Premium:</span>
                  <span>₹{quote.netPremiumInr.toLocaleString()}</span>
                </div>

                <div className="flex justify-between text-charcoal-400">
                  <span>GST SAC 997133 @ 18%:</span>
                  <span>₹{quote.gst18Inr.toLocaleString()}</span>
                </div>

                <div className="pt-2 border-t border-gold-500/30 flex justify-between text-sm font-bold text-gold-400">
                  <span>Total Annual Premium Payable:</span>
                  <span className="text-base">₹{quote.totalPayableInr.toLocaleString()}</span>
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
              <span>Issue Policy & Bind Underwriter Cover Note</span>
            </button>
          </div>
        </form>
      )}

      {/* VIEW 3: Parivahan BS-6 PUC Emissions Compliance Register */}
      {activeTab === 'puc_emissions' && (
        <div className="space-y-4">
          <div className="overflow-x-auto rounded-xl border border-charcoal-800">
            <table className="min-w-full divide-y divide-charcoal-800 text-xs font-mono">
              <thead className="bg-charcoal-950 text-charcoal-400 uppercase text-[10px]">
                <tr>
                  <th className="p-3 text-left">Certificate #</th>
                  <th className="p-3 text-left">Bus Number</th>
                  <th className="p-3 text-center">Emission Norm</th>
                  <th className="p-3 text-center">Smoke Density (HSU)</th>
                  <th className="p-3 text-left">Testing Station</th>
                  <th className="p-3 text-center">Tested Date</th>
                  <th className="p-3 text-center">Valid Until</th>
                  <th className="p-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-800 bg-charcoal-900/60">
                {pucCerts.map((cert) => (
                  <tr key={cert.id} className="hover:bg-charcoal-850/50">
                    <td className="p-3 text-gold-400 font-bold">{cert.certificateNumber}</td>
                    <td className="p-3 text-ivory-100 font-bold">{cert.busVehicleNumber}</td>
                    <td className="p-3 text-center text-charcoal-300">{cert.emissionNorm.replace(/_/g, ' ')}</td>
                    <td className="p-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        cert.smokeDensityHsu < 40 ? 'text-emerald-400' : 'text-amber-400'
                      }`}>
                        {cert.smokeDensityHsu} HSU (Max 50)
                      </span>
                    </td>
                    <td className="p-3 text-charcoal-400">{cert.testingStationCode}</td>
                    <td className="p-3 text-center text-charcoal-300">{cert.testedDate}</td>
                    <td className="p-3 text-center text-ivory-200">{cert.validUntil}</td>
                    <td className="p-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                        cert.status === 'VALID'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                          : 'bg-amber-950 text-amber-400 border border-amber-800'
                      }`}>
                        {cert.status}
                      </span>
                    </td>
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
