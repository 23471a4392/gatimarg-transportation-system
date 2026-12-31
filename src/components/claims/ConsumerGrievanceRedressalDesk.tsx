import React, { useState } from 'react';
import {
  ConsumerGrievanceDocket,
  SlaPolicyRule,
  GrievanceCategory,
  GrievanceResolutionStatus,
} from '../../types/grievanceRedressal';
import {
  SLA_POLICY_RULES,
  INITIAL_GRIEVANCE_DOCKETS,
  GrievanceRedressalService,
} from '../../services/grievanceRedressalService';
import {
  Scale,
  ShieldCheck,
  AlertTriangle,
  Search,
  Plus,
  CheckCircle2,
  DollarSign,
  Send,
  FileText,
  Clock,
  UserCheck,
  CreditCard,
  Building,
} from 'lucide-react';

export const ConsumerGrievanceRedressalDesk: React.FC = () => {
  const [dockets, setDockets] = useState<ConsumerGrievanceDocket[]>(INITIAL_GRIEVANCE_DOCKETS);
  const [rules] = useState<SlaPolicyRule[]>(SLA_POLICY_RULES);
  const [activeTab, setActiveTab] = useState<'dockets' | 'new_docket' | 'sla_policy'>('dockets');
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [pnr, setPnr] = useState('GM-PNR-88240');
  const [passengerName, setPassengerName] = useState('S. Venkataramana');
  const [passengerPhone, setPassengerPhone] = useState('+91 98480 99334');
  const [passengerEmail, setPassengerEmail] = useState('venkat.s@gmail.com');
  const [category, setCategory] = useState<GrievanceCategory>('AIR_CONDITIONING_DEFECT_SLA');
  const [tripCode, setTripCode] = useState('HYD-VJA-EXP-01');
  const [busVehicle, setBusVehicle] = useState('TS 09 UA 7788');
  const [description, setDescription] = useState('AC cooling blower cut off for 50 minutes. Cabin was uncomfortably hot.');
  const [upiId, setUpiId] = useState('venkat99@oksbi');
  const [createdDocket, setCreatedDocket] = useState<ConsumerGrievanceDocket | null>(null);

  const mandatedCompensation = GrievanceRedressalService.getMandatedCompensation(category);

  const handleFileGrievance = (e: React.FormEvent) => {
    e.preventDefault();
    const docketNum = `NCH-GM-2026-08${Math.floor(100 + Math.random() * 900)}`;

    const newDocket: ConsumerGrievanceDocket = {
      docketNumber: docketNum,
      pnrNumber: pnr,
      passengerName,
      passengerPhone,
      passengerEmail,
      tripCode,
      busVehicleNumber: busVehicle,
      grievanceCategory: category,
      complaintDescription: description,
      escalationLevel: 'LEVEL_1_DEPOT_HELPDESK',
      slaCompensationAmountInr: mandatedCompensation,
      assignedOmbudsmanOfficer: 'K. Somalingam (Ombudsman Desk)',
      investigationFindings: 'Automated telematics telemetry matched incident report. Authorized for instant refund.',
      resolutionStatus: 'SLA_COMPENSATION_APPROVED',
      compensationPaymentUpiId: upiId,
      filedTimestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
    };

    setDockets([newDocket, ...dockets]);
    setCreatedDocket(newDocket);
  };

  const handleDisburseCompensation = (docketNumber: string) => {
    const receiptCode = `CMP-UPI-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    setDockets(
      dockets.map((d) =>
        d.docketNumber === docketNumber
          ? {
              ...d,
              resolutionStatus: 'SETTLED_AND_DISCHARGED',
              compensationReceiptNumber: receiptCode,
              resolvedTimestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
            }
          : d
      )
    );
  };

  const filteredDockets = dockets.filter((d) => {
    const q = searchQuery.toLowerCase();
    return (
      d.docketNumber.toLowerCase().includes(q) ||
      d.pnrNumber.toLowerCase().includes(q) ||
      d.passengerName.toLowerCase().includes(q) ||
      d.passengerPhone.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Scale className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              National Consumer Helpline (NCH) Ombudsman & SLA Compensation Desk
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Automated statutory refund adjudication, AC failure/delay SLA compensation & legal dispute ledger
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('dockets'); setCreatedDocket(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'dockets'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Grievance Dockets ({dockets.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_docket'); setCreatedDocket(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_docket'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>File Grievance</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('sla_policy'); setCreatedDocket(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'sla_policy'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            SLA Compensation Matrix
          </button>
        </div>
      </div>

      {/* VIEW 1: Grievance Dockets Registry */}
      {activeTab === 'dockets' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Docket #, PNR, Passenger Name, Phone..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            {filteredDockets.map((docket) => (
              <div
                key={docket.docketNumber}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{docket.docketNumber}</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">{docket.passengerName}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      PNR: <strong className="text-ivory-200">{docket.pnrNumber}</strong> &bull; Trip: {docket.tripCode}
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    docket.resolutionStatus === 'SETTLED_AND_DISCHARGED'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : docket.resolutionStatus === 'SLA_COMPENSATION_APPROVED'
                      ? 'bg-amber-950 text-amber-400 border border-amber-800 animate-pulse'
                      : 'bg-blue-950 text-blue-400 border border-blue-800'
                  }`}>
                    {docket.resolutionStatus.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1.5 text-[11px]">
                  <div className="flex justify-between text-charcoal-400">
                    <span>Category:</span>
                    <strong className="text-gold-400">{docket.grievanceCategory.replace(/_/g, ' ')}</strong>
                  </div>
                  <p className="text-charcoal-300 font-sans bg-charcoal-950 p-2 rounded border border-charcoal-850">
                    {docket.complaintDescription}
                  </p>
                  {docket.investigationFindings && (
                    <div className="text-[10px] text-charcoal-400 font-sans">
                      <strong className="text-ivory-200">Investigation: </strong>{docket.investigationFindings}
                    </div>
                  )}
                  <div className="flex justify-between text-charcoal-400 pt-1">
                    <span>Assigned Officer:</span>
                    <span className="text-ivory-100">{docket.assignedOmbudsmanOfficer}</span>
                  </div>
                  <div className="pt-1.5 border-t border-charcoal-800 flex justify-between text-xs font-bold text-emerald-400">
                    <span>Mandated SLA Refund:</span>
                    <span>₹{docket.slaCompensationAmountInr.toLocaleString()}</span>
                  </div>
                  {docket.compensationPaymentUpiId && (
                    <div className="flex justify-between text-[10px] text-charcoal-400">
                      <span>UPI VPA:</span>
                      <span className="text-gold-400">{docket.compensationPaymentUpiId}</span>
                    </div>
                  )}
                </div>

                {docket.resolutionStatus === 'SLA_COMPENSATION_APPROVED' && (
                  <div className="pt-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleDisburseCompensation(docket.docketNumber)}
                      className="px-4 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-1"
                    >
                      <CreditCard className="w-3.5 h-3.5" />
                      <span>Disburse ₹{docket.slaCompensationAmountInr} Instant UPI Compensation</span>
                    </button>
                  </div>
                )}

                {docket.compensationReceiptNumber && (
                  <div className="text-[10px] text-emerald-400 pt-1">
                    &bull; Settled on UPI &bull; Ref: {docket.compensationReceiptNumber} ({docket.resolvedTimestamp})
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: File New Grievance Form */}
      {activeTab === 'new_docket' && (
        <form onSubmit={handleFileGrievance} className="space-y-6">
          {createdDocket && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>GRIEVANCE DOCKET OPENED: {createdDocket.docketNumber}</span>
              </div>
              <p>
                Docket registered for passenger {createdDocket.passengerName} under Category {createdDocket.grievanceCategory}. Mandated SLA Compensation: ₹{createdDocket.slaCompensationAmountInr}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Passenger & Booking Details
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">PNR Number</label>
                  <input
                    type="text"
                    value={pnr}
                    onChange={(e) => setPnr(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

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
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Passenger Full Name</label>
                <input
                  type="text"
                  value={passengerName}
                  onChange={(e) => setPassengerName(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Mobile Phone</label>
                  <input
                    type="text"
                    value={passengerPhone}
                    onChange={(e) => setPassengerPhone(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Email ID</label>
                  <input
                    type="email"
                    value={passengerEmail}
                    onChange={(e) => setPassengerEmail(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Coach Registration</label>
                <input
                  type="text"
                  value={busVehicle}
                  onChange={(e) => setBusVehicle(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Grievance Category & Statutory SLA Guarantee
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Grievance Nature</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-sans"
                >
                  <option value="AIR_CONDITIONING_DEFECT_SLA">Air Conditioning Failure (&gt; 45 mins)</option>
                  <option value="TRIP_DELAY_EXCEEDING_2_HOURS">Departure Delay (&gt; 2 hours without prior notice)</option>
                  <option value="SEAT_BERTH_ALLOCATION_DISPUTE">Involuntary Seat Downgrade</option>
                  <option value="LUGGAGE_DAMAGE_OR_LOSS_CLAIM">Luggage Damage or Tampered Seal</option>
                  <option value="STAFF_CONDUCT_OR_CREW_RUDENESS">Staff / Crew Rudeness</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Detailed Incident Description</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 font-sans"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Passenger UPI VPA for Instant Payout</label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  required
                  placeholder="e.g. name@oksbi"
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-bold"
                />
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 flex justify-between items-center">
                <span className="text-charcoal-400">Statutory Compensation Amount:</span>
                <strong className="text-emerald-400 text-sm">₹{mandatedCompensation}</strong>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
              >
                <Scale className="w-4 h-4 text-gold-400" />
                <span>Submit Grievance to National Consumer Helpline (NCH) Desk</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* VIEW 3: Statutory SLA Policies */}
      {activeTab === 'sla_policy' && (
        <div className="space-y-3 font-mono text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rules.map((rule, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-2"
              >
                <div className="flex items-center justify-between border-b border-charcoal-850 pb-2">
                  <span className="font-bold text-gold-400">{rule.category.replace(/_/g, ' ')}</span>
                  <span className="text-emerald-400 font-bold">₹{rule.mandatedCompensationInr} Guaranteed</span>
                </div>
                <p className="text-[11px] text-charcoal-300 font-sans">{rule.slaCriteria}</p>
                <div className="text-[10px] text-charcoal-500 pt-1">
                  Statutory Resolution Turnaround: <strong>Within {rule.turnaroundTimeHours} Hours</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
