import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { WheelchairLiftTelemetry, PrmAssistanceRequest, PrmAssistanceType } from '../../types/accessibility';
import { INITIAL_LIFT_TELEMETRY, INITIAL_PRM_REQUESTS, AccessibilityService } from '../../services/accessibilityService';
import { 
  Accessibility, 
  Heart, 
  CheckCircle2, 
  AlertTriangle, 
  Search, 
  Plus, 
  Eye, 
  Ear, 
  ShieldCheck, 
  UserCheck, 
  Clock, 
  Activity, 
  MapPin, 
  Phone,
  Layers,
  Sparkles
} from 'lucide-react';

export const SpecialAssistanceManager: React.FC = () => {
  const { buses, bookings } = useStore();
  const [lifts] = useState<WheelchairLiftTelemetry[]>(INITIAL_LIFT_TELEMETRY);
  const [requests, setRequests] = useState<PrmAssistanceRequest[]>(INITIAL_PRM_REQUESTS);
  const [activeTab, setActiveTab] = useState<'requests' | 'new_request' | 'lift_telemetry'>('requests');
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [pnr, setPnr] = useState(bookings[0]?.pnr || 'PNR-884120');
  const [paxName, setPaxName] = useState('M. S. Anjaneyulu');
  const [paxPhone, setPaxPhone] = useState('+91 98480 33412');
  const [assistType, setAssistType] = useState<PrmAssistanceType>('WHEELCHAIR_LIFT_BOARDING');
  const [assignedBerth, setAssignedBerth] = useState('L-01 (PRM Wheelchair Bay)');
  const [terminalHub, setTerminalHub] = useState('MGBS Central Bus Station, Hyderabad (Bay 04)');
  const [escortName, setEscortName] = useState('G. Naresh (Terminal Concierge)');
  const [medicalNotes, setMedicalNotes] = useState('Requires hydraulic hoist boarding and 4-point wheelchair floor lock.');
  const [requestSuccess, setRequestSuccess] = useState<PrmAssistanceRequest | null>(null);

  const handleCreatePrmRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `PRM-HYD-2026-08${Math.floor(10 + Math.random() * 90)}`;

    const newReq: PrmAssistanceRequest = {
      id: `prm-${Date.now()}`,
      assistanceCode: code,
      pnr,
      passengerName: paxName,
      passengerPhone: paxPhone,
      assistanceType: assistType,
      assignedBerth,
      boardingTerminal: terminalHub,
      assignedEscortName: escortName,
      status: 'ESCORT_ASSIGNED',
      medicalNotes,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
    };

    setRequests([newReq, ...requests]);
    setRequestSuccess(newReq);
  };

  const handleUpdateStatus = (reqId: string, newStatus: PrmAssistanceRequest['status']) => {
    setRequests(
      requests.map((r) =>
        r.id === reqId ? { ...r, status: newStatus } : r
      )
    );
  };

  const filteredRequests = requests.filter((r) => {
    const q = searchQuery.toLowerCase();
    return (
      r.passengerName.toLowerCase().includes(q) ||
      r.pnr.toLowerCase().includes(q) ||
      r.assistanceCode.toLowerCase().includes(q) ||
      r.assignedBerth.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Accessibility className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              PRM Special Assistance, Hydraulic Wheelchair Lift & Escort Concierge
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            MoRTH AIS-153 accessibility compliance, 350kg electro-hydraulic lift hoist, Q-Straint floor tie-down & station escorts
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('requests'); setRequestSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'requests'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Assistance Desk ({requests.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_request'); setRequestSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_request'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Book Special Assistance</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('lift_telemetry'); setRequestSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'lift_telemetry'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Lift Telemetry ({lifts.length})
          </button>
        </div>
      </div>

      {/* VIEW 1: PRM Assistance Requests Ledger */}
      {activeTab === 'requests' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Passenger Name, PNR, Berth, Assistance Type..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredRequests.map((req) => (
              <div
                key={req.id}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3 font-mono text-xs"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{req.assistanceCode}</span>
                    <h4 className="text-sm font-bold text-ivory-100 mt-0.5">{req.passengerName}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      PNR: {req.pnr} &bull; {req.passengerPhone}
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    req.status === 'SAFELY_BOARDED_SECURED'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : req.status === 'ESCORT_ASSIGNED'
                      ? 'bg-blue-950 text-blue-400 border border-blue-800'
                      : 'bg-amber-950 text-amber-400 border border-amber-800'
                  }`}>
                    {req.status.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1.5 text-[11px]">
                  <div className="flex justify-between text-charcoal-300">
                    <span>Category:</span>
                    <strong className="text-gold-400">{req.assistanceType.replace(/_/g, ' ')}</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-300">
                    <span>Assigned Berth:</span>
                    <strong className="text-ivory-100">{req.assignedBerth}</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Boarding Terminal:</span>
                    <span className="text-ivory-200">{req.boardingTerminal}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Terminal Escort:</span>
                    <span className="text-emerald-400 font-bold">{req.assignedEscortName || 'Pending'}</span>
                  </div>
                </div>

                {req.medicalNotes && (
                  <p className="text-[11px] text-charcoal-300 font-sans bg-charcoal-900/60 p-2.5 rounded-lg border border-charcoal-850">
                    <strong>Medical Notes:</strong> {req.medicalNotes}
                  </p>
                )}

                <div className="pt-2 border-t border-charcoal-850 flex items-center justify-between text-xs">
                  <span className="text-charcoal-500 text-[10px]">{req.timestamp}</span>
                  {req.status === 'ESCORT_ASSIGNED' && (
                    <button
                      type="button"
                      onClick={() => handleUpdateStatus(req.id, 'SAFELY_BOARDED_SECURED')}
                      className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-ivory-100 font-bold text-xs transition flex items-center space-x-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Confirm Boarded & Q-Straint Locked</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Book PRM Assistance Request Form */}
      {activeTab === 'new_request' && (
        <form onSubmit={handleCreatePrmRequest} className="space-y-6">
          {requestSuccess && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>PRM SPECIAL ASSISTANCE REGISTERED: {requestSuccess.assistanceCode}</span>
              </div>
              <p>
                Dedicated terminal accessibility escort {requestSuccess.assignedEscortName} assigned for {requestSuccess.passengerName} (Seat {requestSuccess.assignedBerth}) at {requestSuccess.boardingTerminal}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Passenger & Booking Details
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Ticket PNR</label>
                <input
                  type="text"
                  value={pnr}
                  onChange={(e) => setPnr(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono uppercase"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Passenger Full Name</label>
                  <input
                    type="text"
                    value={paxName}
                    onChange={(e) => setPaxName(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Contact Phone</label>
                  <input
                    type="text"
                    value={paxPhone}
                    onChange={(e) => setPaxPhone(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Assigned Accessible Berth</label>
                <select
                  value={assignedBerth}
                  onChange={(e) => setAssignedBerth(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                >
                  <option value="L-01 (PRM Wheelchair Bay)">L-01 (Accessible Lower Bay - Ground Level)</option>
                  <option value="L-02 (Front Easy-Access Berth)">L-02 (Front Easy-Access Lower Berth)</option>
                  <option value="L-03 (Dual Berth Stretcher Bed)">L-03 / L-04 (Dual Berth Stretcher Conversion)</option>
                </select>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Assistance Protocol & Station Concierge
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Assistance Category</label>
                <select
                  value={assistType}
                  onChange={(e) => setAssistType(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="WHEELCHAIR_LIFT_BOARDING">Wheelchair Lift Hydraulic Hoist Boarding</option>
                  <option value="VISUALLY_IMPAIRED_ESCORT">Visually Impaired Sighted Guide & Braille Audio</option>
                  <option value="HEARING_IMPAIRED_ALERTS">Hearing Impaired SMS & Visual Boarding Alert</option>
                  <option value="STRETCHER_PATIENT_TRANSFER">Non-Emergency Medical Stretcher Transfer</option>
                  <option value="GERIATRIC_PORTER_ASSIST">Senior Citizen Walker Ramp & Luggage Porter</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Terminal Boarding Hub</label>
                <input
                  type="text"
                  value={terminalHub}
                  onChange={(e) => setTerminalHub(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Assigned Terminal Concierge Officer</label>
                <input
                  type="text"
                  value={escortName}
                  onChange={(e) => setEscortName(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[11px] text-charcoal-400 mb-1">Medical Condition / Mobility Device Notes</label>
            <input
              type="text"
              value={medicalNotes}
              onChange={(e) => setMedicalNotes(e.target.value)}
              required
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-2"
            >
              <Heart className="w-4 h-4 text-gold-400" />
              <span>Confirm PRM Special Assistance Booking</span>
            </button>
          </div>
        </form>
      )}

      {/* VIEW 3: Hydraulic Lift Telemetry Radar */}
      {activeTab === 'lift_telemetry' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lifts.map((lift) => (
              <div
                key={lift.busVehicleNumber}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3 font-mono text-xs"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-[10px] text-gold-400 font-bold uppercase block">Coach Hoist Mechanism</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">{lift.busVehicleNumber}</h4>
                  </div>

                  <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-emerald-950 text-emerald-400 border border-emerald-800">
                    {lift.interlockStatus.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-2.5 rounded-lg bg-charcoal-900 border border-charcoal-800">
                    <span className="text-[10px] text-charcoal-400 block">Hydraulic Pressure</span>
                    <strong className="text-emerald-400 text-sm">{lift.hydraulicPressureBar} Bar</strong>
                    <span className="text-[9px] text-charcoal-500 block">(Normal: 180-210 Bar)</span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-charcoal-900 border border-charcoal-800">
                    <span className="text-[10px] text-charcoal-400 block">Safe Working Load (SWL)</span>
                    <strong className="text-ivory-100 text-sm">{lift.safeWorkingLoadKg} KG</strong>
                    <span className="text-[9px] text-charcoal-500 block">(NABL Certified)</span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-charcoal-900 border border-charcoal-800">
                    <span className="text-[10px] text-charcoal-400 block">Deploy Cycle Count</span>
                    <strong className="text-gold-400 text-sm">{lift.cycleCount} Cycles</strong>
                  </div>

                  <div className="p-2.5 rounded-lg bg-charcoal-900 border border-charcoal-800">
                    <span className="text-[10px] text-charcoal-400 block">Q-Straint Harness</span>
                    <strong className="text-emerald-400 text-sm">Floor Locked OK</strong>
                  </div>
                </div>

                <div className="pt-2 border-t border-charcoal-850 flex items-center justify-between text-[11px] text-charcoal-400">
                  <span>Last Statutory NABL Load Test: {lift.lastLoadTestedDate}</span>
                  <span className="text-emerald-400 font-bold">AIS-153 Compliant</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
