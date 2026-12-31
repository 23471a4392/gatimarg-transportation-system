import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { HighwayBreakdownIncident, HeavyTowingContractor, BreakdownCause, IncidentSeverity, IncidentStatus } from '../../types/rescue';
import { HighwayRescueService } from '../../services/rescueService';
import { 
  AlertTriangle, 
  Truck, 
  Bus as BusIcon, 
  CheckCircle2, 
  Search, 
  Plus, 
  MapPin, 
  Phone, 
  ShieldAlert, 
  ArrowRight, 
  Clock, 
  Users, 
  Wrench, 
  Siren,
  Activity,
  FileCheck
} from 'lucide-react';

const INITIAL_INCIDENTS: HighwayBreakdownIncident[] = [
  {
    id: 'inc-1',
    incidentNumber: 'SOS-NH65-2026-0819',
    busVehicleNumber: 'TS 08 UB 9900',
    tripId: 'trip-3',
    highwayCorridor: 'NH-65 Hyderabad - Vijayawada Expressway',
    chainageKmMarker: 142.5,
    gpsLocationName: 'Near Suryapet Bypass Overbridge (Km 142.5)',
    passengersOnboard: 34,
    cause: 'TRANSMISSION_CLUTCH_FAILURE',
    severity: 'LEVEL_2_PASSENGER_TRANSFER_REQUIRED',
    status: 'RESCUE_COACH_ARRIVED_TRANSSHIPMENT',
    reportedTimestamp: '2026-09-03 14:15 IST',
    assignedRescueBus: 'TS 09 UA 7788 (Standby Unit)',
    reliefDriverName: 'S. N. Reddy (Relief Driver)',
    resolutionNotes: 'Rescue coach reached site at 14:52 IST. Passenger transshipment and luggage transfer underway.',
  },
  {
    id: 'inc-2',
    incidentNumber: 'SOS-NH65-2026-0814',
    busVehicleNumber: 'AP 16 TZ 4455',
    tripId: 'trip-5',
    highwayCorridor: 'NH-65 Hyderabad - Vijayawada Expressway',
    chainageKmMarker: 215.0,
    gpsLocationName: 'Chillakallu Toll Approach (Km 215)',
    passengersOnboard: 28,
    cause: 'DUAL_TYRE_BLOWOUT',
    severity: 'LEVEL_1_ROADSIDE_REPAIRABLE',
    status: 'INCIDENT_CLOSED',
    reportedTimestamp: '2026-09-02 22:30 IST',
    assignedRescueBus: 'Mobile Breakdown Van MBV-02',
    reliefDriverName: 'Depot Tyre Crew',
    resolutionNotes: 'Mobile van replaced blown outer tyre with stepney. Coach resumed journey with 42 min delay.',
  },
];

const TOWING_VENDORS: HeavyTowingContractor[] = [
  {
    id: 'tow-1',
    agencyName: 'GMR Expressways Incident Response & Recovery',
    baseCity: 'Nakrekal / Suryapet',
    highwayZone: 'NH-65 Choutuppal to AP Border (Km 40 - Km 220)',
    wreckerTruckPlate: 'TS 05 TC 9911 (Tata Prima 35T Heavy Underlift)',
    winchCapacityTons: 40,
    contactPhone: '+91 94408 10333',
    perKmRateInr: 120,
    flatHookupFeeInr: 6500,
  },
  {
    id: 'tow-2',
    agencyName: 'Telangana Commercial Fleet Rescue & Crane Works',
    baseCity: 'Hyderabad (L.B. Nagar)',
    highwayZone: 'Hyderabad to Choutuppal (Km 0 - Km 60)',
    wreckerTruckPlate: 'TS 08 RA 4422 (Ashok Leyland 4923 Wrecker)',
    winchCapacityTons: 50,
    contactPhone: '+91 98490 22199',
    perKmRateInr: 140,
    flatHookupFeeInr: 8000,
  },
  {
    id: 'tow-3',
    agencyName: 'Krishna Valley Highway Heavy Towing',
    baseCity: 'Vijayawada (Ibrahimpatnam)',
    highwayZone: 'Jaggayyapet to Vijayawada (Km 200 - Km 275)',
    wreckerTruckPlate: 'AP 16 Y 8820 (BharatBenz 3528 Heavy Recovery)',
    winchCapacityTons: 35,
    contactPhone: '+91 94401 88412',
    perKmRateInr: 110,
    flatHookupFeeInr: 6000,
  },
];

export const HighwayRescueManager: React.FC = () => {
  const { buses } = useStore();
  const [incidents, setIncidents] = useState<HighwayBreakdownIncident[]>(INITIAL_INCIDENTS);
  const [towingVendors] = useState<HeavyTowingContractor[]>(TOWING_VENDORS);
  const [activeTab, setActiveTab] = useState<'active_sos' | 'radar' | 'new_sos' | 'towing'>('active_sos');
  const [searchQuery, setSearchQuery] = useState('');

  // New SOS Form State
  const [busNum, setBusNum] = useState('TS 08 UB 9900');
  const [chainage, setChainage] = useState(135.0);
  const [locName, setLocName] = useState('Suryapet Flyover (NH-65)');
  const [cause, setCause] = useState<BreakdownCause>('ENGINE_COOLANT_OVERHEATING');
  const [severity, setSeverity] = useState<IncidentSeverity>('LEVEL_2_PASSENGER_TRANSFER_REQUIRED');
  const [paxCount, setPaxCount] = useState(36);
  const [sosSuccess, setSosSuccess] = useState<HighwayBreakdownIncident | null>(null);

  const handleCreateSosIncident = (e: React.FormEvent) => {
    e.preventDefault();
    const nearest = HighwayRescueService.findNearestDepot(Number(chainage));

    const incNum = `SOS-NH65-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newInc: HighwayBreakdownIncident = {
      id: `inc-${Date.now()}`,
      incidentNumber: incNum,
      busVehicleNumber: busNum,
      tripId: 'trip-1',
      highwayCorridor: 'NH-65 Hyderabad - Vijayawada Expressway',
      chainageKmMarker: Number(chainage),
      gpsLocationName: locName,
      passengersOnboard: Number(paxCount),
      cause,
      severity,
      status: 'SOS_TRIGGERED',
      reportedTimestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
      resolutionNotes: `Nearest support hub: ${nearest.depotName} (${nearest.distanceKm} km away, ETA ~${nearest.estimatedResponseEtaMins} mins).`,
    };

    setIncidents([newInc, ...incidents]);
    setSosSuccess(newInc);
  };

  const handleAdvanceStatus = (incidentId: string, nextStatus: IncidentStatus) => {
    setIncidents(
      incidents.map((inc) =>
        inc.id === incidentId
          ? {
              ...inc,
              status: nextStatus,
              resolutionNotes: `Status upgraded to ${nextStatus.replace(/_/g, ' ')} at ${new Date().toLocaleTimeString()}.`,
            }
          : inc
      )
    );
  };

  const filteredIncidents = incidents.filter((i) => {
    const q = searchQuery.toLowerCase();
    return (
      i.incidentNumber.toLowerCase().includes(q) ||
      i.busVehicleNumber.toLowerCase().includes(q) ||
      i.gpsLocationName.toLowerCase().includes(q) ||
      i.cause.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Siren className="w-5 h-5 text-red-500 animate-pulse" />
            <h2 className="text-base font-bold text-ivory-100">
              Highway Breakdown Emergency Response, Rescue Coach Dispatch & Heavy Wrecker Network
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            NH-65 chainage marker radar, rapid passenger transshipment, standby coach dispatch & commercial towing ERP
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('active_sos'); setSosSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'active_sos'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Active SOS Incidents ({incidents.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('radar'); setSosSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'radar'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Activity className="w-3.5 h-3.5 text-gold-400" />
            <span>NH-65 Corridor Radar</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_sos'); setSosSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_sos'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Report Breakdown SOS</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('towing'); setSosSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'towing'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Truck className="w-3.5 h-3.5 text-gold-400" />
            <span>Heavy Wreckers ({towingVendors.length})</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Active SOS Incidents Desk */}
      {activeTab === 'active_sos' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Incident #, Bus Number, Highway Km, Breakdown Cause..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredIncidents.map((inc) => {
              const nearest = HighwayRescueService.findNearestDepot(inc.chainageKmMarker);
              const isClosed = inc.status === 'INCIDENT_CLOSED';

              return (
                <div
                  key={inc.id}
                  className={`p-5 rounded-2xl bg-charcoal-950 border space-y-3 ${
                    isClosed
                      ? 'border-charcoal-800'
                      : 'border-red-700/80 ring-1 ring-red-700/40 shadow-lg'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-bold text-gold-400 font-mono">{inc.incidentNumber}</span>
                        {!isClosed && (
                          <span className="flex h-2 w-2 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-bold text-ivory-100 mt-0.5">{inc.busVehicleNumber}</h4>
                      <div className="text-[11px] text-charcoal-400 font-sans mt-0.5">
                        {HighwayRescueService.getCauseLabel(inc.cause)}
                      </div>
                    </div>

                    <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                      isClosed
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                        : 'bg-red-950 text-red-400 border border-red-800 animate-pulse'
                    }`}>
                      {inc.status.replace(/_/g, ' ')}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1.5 font-mono text-xs">
                    <div className="flex justify-between">
                      <span className="text-charcoal-500">Location:</span>
                      <strong className="text-ivory-100">{inc.gpsLocationName}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-charcoal-500">Chainage Marker:</span>
                      <strong className="text-gold-400">NH-65 Km {inc.chainageKmMarker}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-charcoal-500">Passengers Onboard:</span>
                      <strong className="text-amber-400">{inc.passengersOnboard} Passengers</strong>
                    </div>
                    <div className="flex justify-between pt-1 border-t border-charcoal-800 text-[11px]">
                      <span className="text-charcoal-400">Nearest Rapid Hub:</span>
                      <strong className="text-emerald-400">{nearest.depotName} (~{nearest.estimatedResponseEtaMins}m ETA)</strong>
                    </div>
                  </div>

                  <div className="text-xs text-charcoal-300 font-sans italic bg-charcoal-900/60 p-2.5 rounded-lg border border-charcoal-850">
                    &ldquo;{inc.resolutionNotes}&rdquo;
                  </div>

                  {/* Operational Action Progression */}
                  {!isClosed && (
                    <div className="pt-2 border-t border-charcoal-850 flex flex-wrap gap-2 text-xs font-bold">
                      {inc.status === 'SOS_TRIGGERED' && (
                        <button
                          type="button"
                          onClick={() => handleAdvanceStatus(inc.id, 'RESPONSE_CREW_DISPATCHED')}
                          className="px-3 py-1.5 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 flex items-center space-x-1"
                        >
                          <Truck className="w-3.5 h-3.5" />
                          <span>Dispatch Nearest Rescue Coach</span>
                        </button>
                      )}

                      {inc.status === 'RESPONSE_CREW_DISPATCHED' && (
                        <button
                          type="button"
                          onClick={() => handleAdvanceStatus(inc.id, 'RESCUE_COACH_ARRIVED_TRANSSHIPMENT')}
                          className="px-3 py-1.5 rounded-lg bg-amber-800 hover:bg-amber-700 text-ivory-100 flex items-center space-x-1"
                        >
                          <Clock className="w-3.5 h-3.5" />
                          <span>Mark Arrived & Begin Transshipment</span>
                        </button>
                      )}

                      {inc.status === 'RESCUE_COACH_ARRIVED_TRANSSHIPMENT' && (
                        <button
                          type="button"
                          onClick={() => handleAdvanceStatus(inc.id, 'PASSENGERS_TRANSFERRED_CONTINUING')}
                          className="px-3 py-1.5 rounded-lg bg-blue-800 hover:bg-blue-700 text-ivory-100 flex items-center space-x-1"
                        >
                          <Users className="w-3.5 h-3.5" />
                          <span>Verify Passenger Headcount & Continue Journey</span>
                        </button>
                      )}

                      {inc.status === 'PASSENGERS_TRANSFERRED_CONTINUING' && (
                        <button
                          type="button"
                          onClick={() => handleAdvanceStatus(inc.id, 'INCIDENT_CLOSED')}
                          className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-ivory-100 flex items-center space-x-1"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Coach Towed to Depot & Close SOS</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 2: NH-65 Corridor Radar Visualizer */}
      {activeTab === 'radar' && (
        <div className="space-y-6">
          <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-4">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-gold-400 font-bold uppercase tracking-wider">
                NH-65 Expressway Emergency Coverage (275 KM)
              </span>
              <span className="text-emerald-400 font-bold">Patrol Units Active</span>
            </div>

            {/* Visual Highway Line */}
            <div className="relative py-6">
              <div className="h-2 w-full bg-charcoal-800 rounded-full relative">
                {/* Suryapet Midpoint Hub */}
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-gold-400 border-2 border-charcoal-950 cursor-pointer"
                  style={{ left: '49%' }}
                  title="Suryapet Highway Rapid Support Hub (Km 135)"
                />
              </div>

              <div className="flex justify-between text-[11px] font-mono text-charcoal-400 pt-3">
                <div>
                  <strong className="text-ivory-100 block">Km 0 &bull; Hyderabad MGBS</strong>
                  <span>Central Depot & Heavy Workshop</span>
                </div>
                <div className="text-center">
                  <strong className="text-gold-400 block">Km 135 &bull; Suryapet Hub</strong>
                  <span>Standby Rescue Coach & Tyres</span>
                </div>
                <div className="text-right">
                  <strong className="text-ivory-100 block">Km 275 &bull; Vijayawada PNBS</strong>
                  <span>Terminal Depot & Quick Turnaround</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 text-xs font-mono space-y-1">
              <span className="text-charcoal-400">Average Emergency Response:</span>
              <strong className="text-emerald-400 text-base block font-bold">28 Minutes</strong>
              <span className="text-[10px] text-charcoal-500">Across entire NH-65 corridor</span>
            </div>
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 text-xs font-mono space-y-1">
              <span className="text-charcoal-400">Standby Fleet Coaches:</span>
              <strong className="text-gold-400 text-base block font-bold">2 Coaches Ready</strong>
              <span className="text-[10px] text-charcoal-500">1 at MGBS, 1 at Suryapet Hub</span>
            </div>
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 text-xs font-mono space-y-1">
              <span className="text-charcoal-400">Towing Contract Response:</span>
              <strong className="text-blue-400 text-base block font-bold">GMR Expressway Patrol</strong>
              <span className="text-[10px] text-charcoal-500">Tollway recovery concession</span>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: Report Breakdown SOS Form */}
      {activeTab === 'new_sos' && (
        <form onSubmit={handleCreateSosIncident} className="space-y-4">
          {sosSuccess && (
            <div className="p-4 rounded-xl bg-red-950 border border-red-700 text-xs text-red-200 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <Siren className="w-5 h-5 text-red-400 animate-pulse" />
                <span>HIGHWAY EMERGENCY SOS REGISTERED: {sosSuccess.incidentNumber}</span>
              </div>
              <p>
                Alert broadcasted to Rapid Support Hub. Nearest crew dispatched to {sosSuccess.gpsLocationName} (Km {sosSuccess.chainageKmMarker}) for {sosSuccess.passengersOnboard} passengers.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Coach & Highway Coordinates
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Defective Bus Registration</label>
                <select
                  value={busNum}
                  onChange={(e) => setBusNum(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                >
                  {buses.map((b) => (
                    <option key={b.id} value={b.busNumber}>
                      {b.busNumber} &bull; {b.busType}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Chainage Marker (Km)</label>
                  <input
                    type="number"
                    step={0.1}
                    min={0}
                    max={275}
                    value={chainage}
                    onChange={(e) => setChainage(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Passengers Onboard</label>
                  <input
                    type="number"
                    min={1}
                    max={55}
                    value={paxCount}
                    onChange={(e) => setPaxCount(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Location Landmark / GPS Description</label>
                <input
                  type="text"
                  value={locName}
                  onChange={(e) => setLocName(e.target.value)}
                  required
                  placeholder="e.g. 5 km after Suryapet Toll Plaza towards Vijayawada"
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Defect Diagnosis & Transshipment Need
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Primary Breakdown Cause</label>
                <select
                  value={cause}
                  onChange={(e) => setCause(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="ENGINE_COOLANT_OVERHEATING">Radiator Burst / Engine Coolant Overheating</option>
                  <option value="TRANSMISSION_CLUTCH_FAILURE">Heavy Clutch Slippage / Gearbox Seizure</option>
                  <option value="DUAL_TYRE_BLOWOUT">Drive Axle Dual Tyre Puncture / Blowout</option>
                  <option value="AIR_SUSPENSION_BELLOW_COLLAPSE">Pneumatic Air Bellow Rupture (Chassis Dragging)</option>
                  <option value="ELECTRICAL_ALTERNATOR_FAILURE">Alternator Belt Snapped / Complete Electrical Failure</option>
                  <option value="ACCIDENTAL_COLLISION_DAMAGE">Highway Barrier / Obstacle Impact Collision</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Incident Severity Classification</label>
                <select
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="LEVEL_1_ROADSIDE_REPAIRABLE">Level 1: Roadside Mobile Van Repairable (Tyre / Belt)</option>
                  <option value="LEVEL_2_PASSENGER_TRANSFER_REQUIRED">Level 2: Major Mechanical - Rescue Coach Transshipment Required</option>
                  <option value="LEVEL_3_CRITICAL_CHASSIS_TOWING">Level 3: Critical Chassis Damage - Heavy Recovery Wrecker Required</option>
                </select>
              </div>

              <div className="p-3 rounded-lg bg-charcoal-900 text-[11px] text-charcoal-400 font-mono space-y-1">
                <span className="text-gold-400 font-bold">Standard Incident Protocol:</span>
                <p>
                  Driver must immediately deploy highway reflective warning triangles 50m behind coach and keep hazard flashers active.
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-red-800 hover:bg-red-700 active:bg-red-900 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-2"
            >
              <Siren className="w-4 h-4 text-ivory-100" />
              <span>Broadcast SOS Emergency & Trigger Nearest Support Hub</span>
            </button>
          </div>
        </form>
      )}

      {/* VIEW 4: Heavy Commercial Towing Wreckers */}
      {activeTab === 'towing' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {towingVendors.map((tow) => (
              <div
                key={tow.id}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3 font-mono text-xs"
              >
                <div className="border-b border-charcoal-850 pb-2">
                  <span className="text-xs font-bold text-gold-400">{tow.baseCity} Zone</span>
                  <h4 className="text-sm font-bold text-ivory-100 mt-0.5">{tow.agencyName}</h4>
                  <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">{tow.highwayZone}</div>
                </div>

                <div className="p-2.5 rounded-lg bg-charcoal-900 space-y-1 text-xs">
                  <div className="text-charcoal-400">Recovery Vehicle:</div>
                  <strong className="text-ivory-100 text-[11px]">{tow.wreckerTruckPlate}</strong>
                  <div className="text-emerald-400 font-bold">Hydraulic Boom: {tow.winchCapacityTons} Tons</div>
                </div>

                <div className="space-y-1 text-[11px] pt-1 border-t border-charcoal-850">
                  <div className="flex justify-between">
                    <span className="text-charcoal-400">Flat Hook-up Fee:</span>
                    <strong className="text-gold-400">₹{tow.flatHookupFeeInr.toLocaleString('en-IN')}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal-400">Running Towing Rate:</span>
                    <strong className="text-ivory-200">₹{tow.perKmRateInr} / km</strong>
                  </div>
                </div>

                <a
                  href={`tel:${tow.contactPhone}`}
                  className="w-full py-2 rounded-xl bg-charcoal-900 hover:bg-charcoal-800 border border-charcoal-700 text-ivory-100 font-bold text-xs flex items-center justify-center space-x-1.5 transition block text-center"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Call Hotline: {tow.contactPhone}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
