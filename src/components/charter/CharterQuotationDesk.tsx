import React, { useState } from 'react';
import {
  CharterQuotationEstimate,
  CharterCoachType,
  RouteSurveyFeasibilityStatus,
  CharterContractStatus,
} from '../../types/charterQuotation';
import {
  INITIAL_CHARTER_QUOTES,
  CharterQuotationService,
} from '../../services/charterQuotationService';
import {
  Bus,
  Briefcase,
  DollarSign,
  FileText,
  MapPin,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Search,
  Users,
  ShieldCheck,
  Send,
  Building,
} from 'lucide-react';

export const CharterQuotationDesk: React.FC = () => {
  const [quotes, setQuotes] = useState<CharterQuotationEstimate[]>(INITIAL_CHARTER_QUOTES);
  const [activeTab, setActiveTab] = useState<'quotes' | 'new_quote'>('quotes');
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [company, setCompany] = useState('Cognizant Technology Solutions');
  const [contactName, setContactName] = useState('Anand Varma');
  const [phone, setPhone] = useState('+91 98480 33221');
  const [email, setEmail] = useState('anand.varma@cognizant.com');
  const [gstin, setGstin] = useState('36AAACC1120Q1Z5');
  const [coachType, setCoachType] = useState<CharterCoachType>('VOLVO_9600_MULTI_AXLE_SLEEPER_15M');
  const [coachCount, setCoachCount] = useState(2);
  const [origin, setOrigin] = useState('DLF Cybercity, Gachibowli, Hyderabad');
  const [destination, setDestination] = useState('The Gateway Hotel, MG Road, Vijayawada');
  const [days, setDays] = useState(2);
  const [roundTripKm, setRoundTripKm] = useState(640);
  const [createdQuote, setCreatedQuote] = useState<CharterQuotationEstimate | null>(null);

  const calc = CharterQuotationService.calculateQuotation(
    coachType,
    Number(coachCount),
    Number(days),
    Number(roundTripKm)
  );

  const handleGenerateQuote = (e: React.FormEvent) => {
    e.preventDefault();
    const qId = `CHQ-2026-09${Math.floor(10 + Math.random() * 90)}`;
    const today = new Date().toISOString().substring(0, 10);
    const validUntil = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().substring(0, 10);

    const newQuote: CharterQuotationEstimate = {
      quotationId: qId,
      clientCompanyName: company,
      contactPersonName: contactName,
      contactPhone: phone,
      contactEmail: email,
      gstinNumber: gstin,
      eventType: 'CORPORATE_ANNUAL_OFFSITE',
      coachType,
      numberOfCoaches: Number(coachCount),
      originLocation: origin,
      destinationLocation: destination,
      totalCharterDays: Number(days),
      estimatedRoundTripKm: Number(roundTripKm),
      basePackageCostInr: calc.basePackage,
      excessMileageCostInr: calc.excessMileageCost,
      crewBataAllowanceInr: calc.crewBata,
      interstatePermitsEstimatedInr: calc.interstatePermits,
      grossAmountBeforeGstInr: calc.grossBeforeGst,
      gst5PercentInr: calc.gst5,
      grandTotalInr: calc.grandTotal,
      advancePayableInr: calc.advancePayable,
      routeFeasibility: 'FEASIBILITY_APPROVED',
      status: 'QUOTATION_DRAFTED',
      createdDate: today,
      validUntilDate: validUntil,
    };

    setQuotes([newQuote, ...quotes]);
    setCreatedQuote(newQuote);
  };

  const filteredQuotes = quotes.filter((q) => {
    const term = searchQuery.toLowerCase();
    return (
      q.quotationId.toLowerCase().includes(term) ||
      q.clientCompanyName.toLowerCase().includes(term) ||
      q.contactPersonName.toLowerCase().includes(term) ||
      q.destinationLocation.toLowerCase().includes(term)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Briefcase className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Corporate Charter Fleet Contract Quoting, Route Survey & Event Manifest
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Full coach booking, 15m multi-axle route turning radius audit, 5% GST SAC 9964 & proforma advance billing
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('quotes'); setCreatedQuote(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'quotes'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Charter Contracts ({quotes.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_quote'); setCreatedQuote(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_quote'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Generate Charter Estimate</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Charter Contracts Registry */}
      {activeTab === 'quotes' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Quotation ID, Client Company, Contact Person, Destination..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            {filteredQuotes.map((q) => (
              <div
                key={q.quotationId}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{q.quotationId}</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">{q.clientCompanyName}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      Attn: <strong className="text-ivory-200">{q.contactPersonName}</strong> ({q.contactPhone})
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    q.status === 'ADVANCE_50_PERCENT_PAID'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : 'bg-amber-950 text-amber-400 border border-amber-800'
                  }`}>
                    {q.status.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1.5 text-[11px]">
                  <div className="flex justify-between text-charcoal-400">
                    <span>Charter Fleet:</span>
                    <strong className="text-ivory-100">{q.numberOfCoaches}x {q.coachType.replace(/_/g, ' ')}</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Duration & Distance:</span>
                    <span className="text-ivory-100">{q.totalCharterDays} Days ({q.estimatedRoundTripKm} KM Round Trip)</span>
                  </div>
                  <div className="text-charcoal-400">
                    <span>Route Corridor:</span>
                    <div className="text-gold-400 font-sans mt-0.5 text-xs font-bold">{q.originLocation} &rarr; {q.destinationLocation}</div>
                  </div>
                  <div className="flex justify-between text-charcoal-400 pt-1 border-t border-charcoal-850">
                    <span>Route Feasibility Survey:</span>
                    <span className="text-emerald-400 font-bold">{q.routeFeasibility.replace(/_/g, ' ')}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Gross Before Tax:</span>
                    <span className="text-ivory-200">₹{q.grossAmountBeforeGstInr.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>GST (5% SAC 9964):</span>
                    <span className="text-ivory-200">+₹{q.gst5PercentInr.toLocaleString()}</span>
                  </div>
                  <div className="pt-1.5 border-t border-charcoal-800 flex justify-between text-xs font-bold text-emerald-400">
                    <span>Contract Grand Total:</span>
                    <span className="text-sm">₹{q.grandTotalInr.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[10px] text-gold-400">
                    <span>50% Advance Commitment:</span>
                    <span className="font-bold">₹{q.advancePayableInr.toLocaleString()}</span>
                  </div>
                </div>

                <div className="text-[10px] text-charcoal-500 pt-1 flex justify-between">
                  <span>Issued: {q.createdDate}</span>
                  <span>Quote Valid Until: {q.validUntilDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Generate Charter Estimate Form */}
      {activeTab === 'new_quote' && (
        <form onSubmit={handleGenerateQuote} className="space-y-6">
          {createdQuote && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>CHARTER ESTIMATE GENERATED: {createdQuote.quotationId}</span>
              </div>
              <p>
                Quotation compiled for {createdQuote.clientCompanyName}. Grand Total: ₹{createdQuote.grandTotalInr.toLocaleString()}. 50% Advance Booking Fee: ₹{createdQuote.advancePayableInr.toLocaleString()}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Client Enterprise & Itinerary
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Company / Organization Name</label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Contact Officer</label>
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Email ID</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Client GSTIN (For 5% ITC)</label>
                  <input
                    type="text"
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Origin Pickup Address</label>
                <input
                  type="text"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Destination Resort / Venue</label>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Coach Configuration & Mileage Computation
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Coach Class</label>
                  <select
                    value={coachType}
                    onChange={(e) => setCoachType(e.target.value as any)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  >
                    <option value="VOLVO_9600_MULTI_AXLE_SLEEPER_15M">Volvo 9600 Multi-Axle Sleeper (15m)</option>
                    <option value="BHARATBENZ_AC_SEATER_53">BharatBenz AC 53-Seater</option>
                    <option value="OLECTRA_ELECTRIC_LUXURY_COACH">Olectra Electric Luxury Coach</option>
                    <option value="FORCE_URBANIA_EXECUTIVE_17">Force Urbania Executive 17-Seater</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Number of Coaches</label>
                  <input
                    type="number"
                    min={1}
                    value={coachCount}
                    onChange={(e) => setCoachCount(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Charter Duration (Days)</label>
                  <input
                    type="number"
                    min={1}
                    value={days}
                    onChange={(e) => setDays(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Estimated Round-Trip (KM)</label>
                  <input
                    type="number"
                    value={roundTripKm}
                    onChange={(e) => setRoundTripKm(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-bold text-gold-400"
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-2">
                <div className="flex justify-between text-charcoal-400">
                  <span>Base Package ({days}d x {coachCount} bus):</span>
                  <span className="text-ivory-100">₹{calc.basePackage.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Excess Mileage Charge:</span>
                  <span className="text-ivory-100">₹{calc.excessMileageCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Driver Night Bata:</span>
                  <span className="text-ivory-100">₹{calc.crewBata.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Interstate Permits / Tolls:</span>
                  <span className="text-ivory-100">₹{calc.interstatePermits.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>GST (5%):</span>
                  <span className="text-ivory-100">+₹{calc.gst5.toLocaleString()}</span>
                </div>
                <div className="pt-2 border-t border-charcoal-800 flex justify-between text-emerald-400 font-bold text-sm">
                  <span>Estimated Total:</span>
                  <span>₹{calc.grandTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gold-400 font-bold">
                  <span>50% Advance Required:</span>
                  <span>₹{calc.advancePayable.toLocaleString()}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
              >
                <FileText className="w-4 h-4 text-gold-400" />
                <span>Issue Formal Proforma Charter Quotation</span>
              </button>
            </div>
          </div>
        </form>
      )}

    </div>
  );
};
