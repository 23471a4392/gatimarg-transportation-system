import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { CharterContractBooking, CharterTourType, CharterStatus } from '../../types/charter';
import { INITIAL_CHARTER_CONTRACTS, CharterContractService } from '../../services/charterService';
import { 
  Briefcase, 
  Bus, 
  CheckCircle2, 
  AlertTriangle, 
  Search, 
  Plus, 
  Calendar, 
  DollarSign, 
  MapPin, 
  FileText, 
  ShieldCheck, 
  ArrowRight, 
  UserCheck, 
  Layers, 
  Send,
  Building2
} from 'lucide-react';

export const CharterBusContractManager: React.FC = () => {
  const { buses } = useStore();
  const [contracts, setContracts] = useState<CharterContractBooking[]>(INITIAL_CHARTER_CONTRACTS);
  const [activeTab, setActiveTab] = useState<'contracts' | 'new_quote'>('contracts');
  const [searchQuery, setSearchQuery] = useState('');

  // Form State for Charter Quote
  const [clientName, setClientName] = useState('N. Venkatasubbaiah');
  const [orgName, setOrgName] = useState('Sri Venkateswara Bhakta Samajam');
  const [clientPhone, setClientPhone] = useState('+91 94401 55620');
  const [clientEmail, setClientEmail] = useState('venkat.samajam@gmail.com');
  const [tourType, setTourType] = useState<CharterTourType>('PILGRIMAGE_TEMPLE_CIRCUIT');
  const [startDate, setStartDate] = useState('2026-09-18');
  const [endDate, setEndDate] = useState('2026-09-21');
  const [totalDays, setTotalDays] = useState(4);
  const [pickupCity, setPickupCity] = useState('Hyderabad (Dilsukhnagar)');
  const [destinationRoute, setDestinationRoute] = useState('Hyderabad - Srisailam - Vijayawada - Hyderabad');
  const [estimatedKm, setEstimatedKm] = useState(1200);
  const [ratePerKm, setRatePerKm] = useState(65);
  const [tollEst, setTollEst] = useState(5500);
  const [selectedBusType, setSelectedBusType] = useState('Volvo 9600 Multi-Axle AC Sleeper (36 Berths)');
  const [selectedBusVehicle, setSelectedBusVehicle] = useState('TS 09 UA 7788');
  const [itinerary, setItinerary] = useState('Full coach charter for devotee pilgrimage with luggage hold reserved.');
  const [quoteSuccess, setQuoteSuccess] = useState<CharterContractBooking | null>(null);

  const quote = CharterContractService.calculateCharterQuote(
    Number(totalDays),
    Number(estimatedKm),
    Number(ratePerKm),
    Number(tollEst)
  );

  const handleCreateCharterContract = (e: React.FormEvent) => {
    e.preventDefault();
    const cCode = `CHT-2026-08${Math.floor(10 + Math.random() * 90)}`;

    const newContract: CharterContractBooking = {
      id: `cht-${Date.now()}`,
      contractCode: cCode,
      clientName,
      organizationName: orgName,
      clientPhone,
      clientEmail,
      tourType,
      startDate,
      endDate,
      totalTourDays: Number(totalDays),
      pickupCity,
      destinationRoute,
      estimatedKm: Number(estimatedKm),
      billableKm: quote.billableKm,
      busType: selectedBusType,
      busVehicleNumber: selectedBusVehicle,
      ratePerKmInr: Number(ratePerKm),
      crewBattaInr: quote.crewBattaInr,
      tollPermitEstInr: Number(tollEst),
      subtotalInr: quote.subtotalInr,
      gst5Inr: quote.gst5Inr,
      totalContractValueInr: quote.totalContractValueInr,
      advanceDepositInr: quote.recommendedAdvanceInr,
      balanceDueInr: quote.totalContractValueInr - quote.recommendedAdvanceInr,
      status: 'QUOTE_GENERATED',
      itinerarySummary: itinerary,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
    };

    setContracts([newContract, ...contracts]);
    setQuoteSuccess(newContract);
  };

  const handleConfirmAdvance = (contractId: string) => {
    setContracts(
      contracts.map((c) =>
        c.id === contractId ? { ...c, status: 'ADVANCE_CONFIRMED' } : c
      )
    );
    alert('Advance payment acknowledged! Coach & Crew Roster allocated.');
  };

  const filteredContracts = contracts.filter((c) => {
    const q = searchQuery.toLowerCase();
    return (
      c.clientName.toLowerCase().includes(q) ||
      c.organizationName.toLowerCase().includes(q) ||
      c.contractCode.toLowerCase().includes(q) ||
      c.destinationRoute.toLowerCase().includes(q)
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
              Interstate Bus Charter, Corporate Shuttles & Pilgrimage Group Contracts
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Full-coach hire quotation engine, 300 km/day minimum criteria, crew batta allowances & advance billing
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('contracts'); setQuoteSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'contracts'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Charter Contracts ({contracts.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_quote'); setQuoteSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_quote'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Generate Charter Quote</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Charter Contracts Ledger */}
      {activeTab === 'contracts' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Client Name, Organization, Route, Contract Code..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredContracts.map((c) => (
              <div
                key={c.id}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3 font-mono text-xs"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{c.contractCode}</span>
                    <h4 className="text-sm font-bold text-ivory-100 mt-0.5">{c.organizationName || c.clientName}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      Client: {c.clientName} &bull; {c.clientPhone}
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    c.status === 'ADVANCE_CONFIRMED' || c.status === 'COACH_ASSIGNED'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : 'bg-amber-950 text-amber-400 border border-amber-800'
                  }`}>
                    {c.status.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1.5 text-[11px]">
                  <div className="text-ivory-100 font-bold font-sans">{c.destinationRoute}</div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Dates: {c.startDate} to {c.endDate}</span>
                    <strong className="text-gold-400">{c.totalTourDays} Days Tour</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Assigned Coach:</span>
                    <strong className="text-ivory-200">{c.busVehicleNumber || 'Pending Assignment'}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs pt-1">
                  <div className="p-2 rounded-lg bg-charcoal-900 border border-charcoal-800">
                    <span className="text-[10px] text-charcoal-500 block">Total Value</span>
                    <strong className="text-ivory-100">₹{c.totalContractValueInr.toLocaleString()}</strong>
                  </div>
                  <div className="p-2 rounded-lg bg-charcoal-900 border border-charcoal-800">
                    <span className="text-[10px] text-charcoal-500 block">Advance Recd</span>
                    <strong className="text-emerald-400">₹{c.advanceDepositInr.toLocaleString()}</strong>
                  </div>
                  <div className="p-2 rounded-lg bg-charcoal-900 border border-charcoal-800">
                    <span className="text-[10px] text-charcoal-500 block">Balance Due</span>
                    <strong className="text-gold-400">₹{c.balanceDueInr.toLocaleString()}</strong>
                  </div>
                </div>

                {c.status === 'QUOTE_GENERATED' && (
                  <button
                    type="button"
                    onClick={() => handleConfirmAdvance(c.id)}
                    className="w-full py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-ivory-100 font-bold text-xs transition flex items-center justify-center space-x-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Acknowledge 25% Advance & Confirm Coach</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: New Charter Quotation Form */}
      {activeTab === 'new_quote' && (
        <form onSubmit={handleCreateCharterContract} className="space-y-6">
          {quoteSuccess && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>CHARTER CONTRACT QUOTATION CREATED: {quoteSuccess.contractCode}</span>
              </div>
              <p>
                Successfully prepared quotation of ₹{quoteSuccess.totalContractValueInr.toLocaleString()} for {quoteSuccess.organizationName || quoteSuccess.clientName}. Billable Distance: {quoteSuccess.billableKm} km. Required 25% Advance: ₹{quoteSuccess.advanceDepositInr.toLocaleString()}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Left Column: Client & Trip Details */}
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Charter Client & Tour Itinerary
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Contact Person Name</label>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Organization / Trust Name</label>
                  <input
                    type="text"
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="Company, College, or Society"
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Charter Category</label>
                <select
                  value={tourType}
                  onChange={(e) => setTourType(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="PILGRIMAGE_TEMPLE_CIRCUIT">Pilgrimage & Temple Circuit Tour</option>
                  <option value="CORPORATE_SHUTTLE_CONTRACT">Corporate Conference & Employee Shuttle</option>
                  <option value="WEDDING_FAMILY_EVENT">Wedding & Grand Family Function</option>
                  <option value="COLLEGE_EDUCATIONAL_TOUR">College & Educational Industrial Visit</option>
                  <option value="INTERSTATE_VIP_DELEGATION">Interstate Government / VIP Delegation</option>
                </select>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">End Date</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Total Days</label>
                  <input
                    type="number"
                    min={1}
                    value={totalDays}
                    onChange={(e) => setTotalDays(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Pickup City & Exact Route Waypoints</label>
                <input
                  type="text"
                  value={destinationRoute}
                  onChange={(e) => setDestinationRoute(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>
            </div>

            {/* Right Column: Statutory Costing Breakdown */}
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Charter Costing Engine & Statutory Billing
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-charcoal-400 mb-1">Estimated Round-Trip KM</label>
                  <input
                    type="number"
                    value={estimatedKm}
                    onChange={(e) => setEstimatedKm(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-charcoal-400 mb-1">Base Rate (₹/KM)</label>
                  <input
                    type="number"
                    value={ratePerKm}
                    onChange={(e) => setRatePerKm(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-bold"
                  />
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-charcoal-800">
                <div className="flex justify-between text-charcoal-400">
                  <span>Minimum Guaranteed Km ({totalDays}d × 300km):</span>
                  <span>{totalDays * 300} KM</span>
                </div>

                <div className="flex justify-between text-ivory-100 font-bold">
                  <span>Statutory Billable Distance:</span>
                  <span className="text-emerald-400">{quote.billableKm} KM</span>
                </div>

                <div className="flex justify-between text-charcoal-300">
                  <span>Km Running Base Cost:</span>
                  <span>₹{quote.baseKmCostInr.toLocaleString()}</span>
                </div>

                <div className="flex justify-between text-charcoal-300">
                  <span>Crew Night Batta ({totalDays}d × ₹1600/day):</span>
                  <span>₹{quote.crewBattaInr.toLocaleString()}</span>
                </div>

                <div className="flex justify-between text-charcoal-300">
                  <span>Estimated Tolls & Border Permits:</span>
                  <span>₹{Number(tollEst).toLocaleString()}</span>
                </div>

                <div className="flex justify-between text-charcoal-400 pt-1 border-t border-charcoal-800">
                  <span>GST SAC 9964 @ 5%:</span>
                  <span>₹{quote.gst5Inr.toLocaleString()}</span>
                </div>

                <div className="pt-2 border-t border-gold-500/30 flex justify-between text-sm font-bold text-gold-400">
                  <span>Total Contract Value:</span>
                  <span className="text-base">₹{quote.totalContractValueInr.toLocaleString()}</span>
                </div>

                <div className="flex justify-between text-emerald-400 font-bold text-xs pt-1">
                  <span>Required 25% Advance Deposit:</span>
                  <span>₹{quote.recommendedAdvanceInr.toLocaleString()}</span>
                </div>
              </div>
            </div>

          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-2"
            >
              <Send className="w-4 h-4 text-gold-400" />
              <span>Generate & Transmit Formal Charter Contract</span>
            </button>
          </div>
        </form>
      )}

    </div>
  );
};
