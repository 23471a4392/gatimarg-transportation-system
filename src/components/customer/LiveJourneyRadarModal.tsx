import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { Booking } from '../../types';
import { JourneySimulationEngine, PRODUCTION_CORRIDORS } from '../../services/journeySimulator';
import { 
  X, 
  Compass, 
  MapPin, 
  Gauge, 
  Clock, 
  ShieldAlert, 
  AlertTriangle, 
  CheckCircle2, 
  Radio, 
  Phone, 
  Fuel, 
  Navigation,
  ArrowRight
} from 'lucide-react';

interface LiveJourneyRadarModalProps {
  booking: Booking;
  onClose: () => void;
}

export const LiveJourneyRadarModal: React.FC<LiveJourneyRadarModalProps> = ({ booking, onClose }) => {
  const { store } = useStore();
  const [sosActive, setSosActive] = useState(false);
  const [sosType, setSosType] = useState<'medical_emergency' | 'accident_collision' | 'mechanical_breakdown' | 'harassment_security' | 'fire_smoke'>('medical_emergency');
  const [sosDesc, setSosDesc] = useState('');
  const [sosConfirmed, setSosConfirmed] = useState(false);

  // Match corridor (defaults to NH65 corridor)
  const corridor = PRODUCTION_CORRIDORS.find((c) => 
    c.sourceCity.toLowerCase() === booking.sourceCity.toLowerCase() &&
    c.destinationCity.toLowerCase() === booking.destinationCity.toLowerCase()
  ) || PRODUCTION_CORRIDORS[0];

  const departureIso = `${booking.travelDate}T22:30:00`;
  const liveProgress = JourneySimulationEngine.calculateProgress(
    corridor,
    departureIso,
    25, // 25 min realistic toll delay
    booking.busNumber,
    'Ramesh Kumar',
    '+91 94401 88231'
  );

  const handleTriggerSos = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sosDesc.trim()) return;

    store.triggerSosIncident({
      tripId: booking.tripId,
      pnr: booking.pnr,
      triggeredBy: 'passenger',
      callerName: booking.customerName,
      callerPhone: booking.customerPhone,
      coordinates: liveProgress.telemetry.currentCoordinates,
      incidentType: sosType,
      description: sosDesc.trim(),
      nearestHighwayPatrolContact: 'Telangana & AP Highway Police Control: 1033 / 112',
      nearestHospitalName: 'Suryapet Government General Hospital Trauma Center (6.8 km)',
    });

    setSosConfirmed(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/85 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-charcoal-900 border border-charcoal-750 rounded-2xl shadow-2xl text-ivory-100 overflow-hidden animate-in fade-in-50 duration-150">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-charcoal-800 bg-charcoal-950/70">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-950 border border-emerald-700 flex items-center justify-center text-emerald-400 shadow-md">
              <Compass className="w-5 h-5 animate-spin-slow" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-base font-bold text-ivory-100">
                  Live Highway Journey Telemetry Radar
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-mono flex items-center space-x-1">
                  <Radio className="w-3 h-3 animate-pulse text-emerald-400" />
                  <span>GPS Connected &bull; NH-65</span>
                </span>
              </div>
              <p className="text-xs text-charcoal-400 font-mono">
                {booking.routeName} &bull; PNR: {booking.pnr} &bull; Bus: {booking.busNumber}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-charcoal-400 hover:text-ivory-100 hover:bg-charcoal-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* Key Metric Gauges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-charcoal-950 border border-charcoal-800 text-center space-y-1">
              <div className="text-[10px] uppercase font-mono text-charcoal-400">Current Speed</div>
              <div className="text-xl font-black text-gold-400 font-mono">
                {liveProgress.telemetry.speedKmph} <span className="text-xs font-normal text-charcoal-400">km/h</span>
              </div>
              <div className="text-[10px] text-emerald-400 font-mono">Governor: 85 km/h Safe</div>
            </div>

            <div className="p-3 rounded-xl bg-charcoal-950 border border-charcoal-800 text-center space-y-1">
              <div className="text-[10px] uppercase font-mono text-charcoal-400">Distance Covered</div>
              <div className="text-xl font-black text-ivory-100 font-mono">
                {liveProgress.distanceCoveredKm} <span className="text-xs font-normal text-charcoal-400">/ {corridor.totalDistanceKm} km</span>
              </div>
              <div className="text-[10px] text-charcoal-400 font-mono">{liveProgress.percentCompleted}% Completed</div>
            </div>

            <div className="p-3 rounded-xl bg-charcoal-950 border border-charcoal-800 text-center space-y-1">
              <div className="text-[10px] uppercase font-mono text-charcoal-400">Next Scheduled Halt</div>
              <div className="text-xs font-bold text-ivory-100 truncate px-1" title={liveProgress.nextStationName}>
                {liveProgress.nextStationName}
              </div>
              <div className="text-[10px] text-gold-400 font-mono">ETA: {liveProgress.nextStationEta}</div>
            </div>

            <div className="p-3 rounded-xl bg-charcoal-950 border border-charcoal-800 text-center space-y-1">
              <div className="text-[10px] uppercase font-mono text-charcoal-400">Highway Delay</div>
              <div className="text-xl font-black text-amber-400 font-mono">
                +{liveProgress.currentDelayMinutes} <span className="text-xs font-normal text-charcoal-400">mins</span>
              </div>
              <div className="text-[10px] text-amber-300 truncate font-mono">Toll queue</div>
            </div>
          </div>

          {/* Progress Bar & Next Milestone */}
          <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-charcoal-300 font-semibold flex items-center space-x-1.5">
                <Navigation className="w-3.5 h-3.5 text-gold-400" />
                <span>Interstate Route Corridor Progression</span>
              </span>
              <span className="font-mono text-gold-400">{liveProgress.distanceRemainingKm} km remaining</span>
            </div>

            <div className="w-full bg-charcoal-800 rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-gradient-to-r from-burgundy-600 via-gold-500 to-emerald-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${liveProgress.percentCompleted}%` }}
              />
            </div>

            <div className="text-[11px] text-charcoal-400 flex items-center justify-between font-mono pt-1">
              <span>Origin: {corridor.sourceCity}</span>
              <span className="text-ivory-200">Current Geo: {liveProgress.telemetry.currentCoordinates.landmark}</span>
              <span>Terminus: {corridor.destinationCity}</span>
            </div>
          </div>

          {/* Highway Stations & Waypoints Sequence */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono flex items-center space-x-1.5">
              <MapPin className="w-3.5 h-3.5" />
              <span>Highway Stations & Scheduled Halts</span>
            </h3>

            <div className="space-y-2">
              {liveProgress.waypoints.map((wp, idx) => (
                <div
                  key={wp.stationId}
                  className={`p-3 rounded-xl border text-xs flex items-center justify-between transition ${
                    wp.status === 'passed'
                      ? 'bg-charcoal-950/40 border-charcoal-800/80 text-charcoal-400'
                      : wp.status === 'halted'
                      ? 'bg-amber-950/40 border-amber-600 text-ivory-100 ring-1 ring-amber-500'
                      : wp.status === 'approaching'
                      ? 'bg-burgundy-950/30 border-gold-400 text-ivory-100 ring-1 ring-gold-400'
                      : 'bg-charcoal-950 border-charcoal-800 text-charcoal-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-[10px] font-bold ${
                      wp.status === 'passed'
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                        : wp.status === 'approaching'
                        ? 'bg-gold-500 text-charcoal-950 font-black'
                        : 'bg-charcoal-800 text-charcoal-300'
                    }`}>
                      {wp.status === 'passed' ? '✓' : idx + 1}
                    </span>

                    <div>
                      <div className="font-bold text-ivory-100">{wp.stationName}</div>
                      <div className="text-[10px] text-charcoal-400 font-mono">
                        Scheduled: {wp.scheduledArrival} &bull; Expected: {wp.estimatedArrival}
                      </div>
                    </div>
                  </div>

                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                    wp.status === 'passed'
                      ? 'bg-emerald-950/80 text-emerald-400'
                      : wp.status === 'approaching'
                      ? 'bg-gold-950 text-gold-400 border border-gold-700'
                      : 'bg-charcoal-900 text-charcoal-400'
                  }`}>
                    {wp.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Vehicle Telematics Details */}
          <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-2 text-xs font-mono">
            <div className="text-gold-400 font-bold uppercase text-[10px] tracking-wider">
              Onboard Telematics Diagnostics
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-charcoal-300 text-[11px]">
              <div>Odometer: <span className="text-ivory-100 font-bold">{liveProgress.telemetry.odometerKm} km</span></div>
              <div>Engine Temp: <span className="text-ivory-100 font-bold">{liveProgress.telemetry.coolantTemperatureCelsius}°C Normal</span></div>
              <div>Fuel Level: <span className="text-ivory-100 font-bold">{liveProgress.telemetry.fuelLevelPercent}%</span></div>
              <div>Alternator: <span className="text-ivory-100 font-bold">{liveProgress.telemetry.batteryVoltage}V</span></div>
            </div>
          </div>

          {/* Emergency SOS Button & Panel */}
          <div className="pt-2 border-t border-charcoal-800">
            {!sosActive ? (
              <button
                type="button"
                onClick={() => setSosActive(true)}
                className="w-full py-2.5 rounded-xl bg-burgundy-950 hover:bg-burgundy-900 border border-burgundy-700 text-burgundy-300 font-bold text-xs flex items-center justify-center space-x-2 transition shadow-md"
              >
                <ShieldAlert className="w-4 h-4 text-burgundy-400" />
                <span>Trigger Highway Emergency Assistance / SOS</span>
              </button>
            ) : sosConfirmed ? (
              <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
                <div className="flex items-center space-x-2 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span>EMERGENCY SOS DISPATCHED</span>
                </div>
                <p>
                  Central GatiMarg Dispatch Radar has logged your coordinates at {liveProgress.telemetry.currentCoordinates.landmark}.
                  Highway Patrol (1033) and depot emergency unit have been notified.
                </p>
                <div className="text-[11px] font-mono text-emerald-200">
                  Nearest Emergency Response: Suryapet Trauma Center &bull; Helpdesk: 1800-425-GATIMARG
                </div>
              </div>
            ) : (
              <form onSubmit={handleTriggerSos} className="p-4 rounded-xl bg-charcoal-950 border border-burgundy-700 space-y-3 animate-in fade-in-50">
                <div className="flex items-center justify-between text-xs font-bold text-burgundy-300">
                  <span className="flex items-center space-x-1.5">
                    <ShieldAlert className="w-4 h-4 text-burgundy-400" />
                    <span>Emergency Assistance Dispatch</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSosActive(false)}
                    className="text-charcoal-400 hover:text-ivory-100 text-[11px]"
                  >
                    Cancel
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] text-charcoal-400 mb-1">Nature of Emergency</label>
                    <select
                      value={sosType}
                      onChange={(e) => setSosType(e.target.value as any)}
                      className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-burgundy-500"
                    >
                      <option value="medical_emergency">Medical Emergency / Unwell Passenger</option>
                      <option value="accident_collision">Accident / Road Hazard</option>
                      <option value="mechanical_breakdown">Bus Breakdown / Fire Alarm</option>
                      <option value="harassment_security">Harassment / Security Concern</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] text-charcoal-400 mb-1">Immediate Notes / Seat Number</label>
                    <input
                      type="text"
                      value={sosDesc}
                      onChange={(e) => setSosDesc(e.target.value)}
                      required
                      placeholder="e.g. Passenger at Berth L3 requires urgent medical attention"
                      className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-burgundy-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2 rounded-lg bg-burgundy-700 hover:bg-burgundy-600 text-ivory-100 font-bold text-xs shadow-md flex items-center justify-center space-x-1.5"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Transmit Live SOS to Highway Police & Dispatch</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
