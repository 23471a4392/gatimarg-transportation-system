import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { ComprehensiveCorridor } from '../../types';
import { JourneySimulationEngine, PRODUCTION_CORRIDORS } from '../../services/journeySimulator';
import { 
  Radio, 
  MapPin, 
  Gauge, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Bus, 
  Fuel, 
  ShieldAlert,
  Search,
  Navigation
} from 'lucide-react';

export const LiveDispatchRadar: React.FC = () => {
  const { trips, sosIncidents } = useStore();
  const [selectedCorridorId, setSelectedCorridorId] = useState<string>(PRODUCTION_CORRIDORS[0].id);

  const activeCorridor = PRODUCTION_CORRIDORS.find((c) => c.id === selectedCorridorId) || PRODUCTION_CORRIDORS[0];

  // Map trips to live telemetry
  const activeTrips = trips.filter((t) => t.status !== 'cancelled').slice(0, 6);

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-5 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Radio className="w-5 h-5 text-emerald-400 animate-pulse" />
            <h2 className="text-base font-bold text-ivory-100">
              National Highway Fleet Telematics & Central Dispatch Radar
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Live corridor telemetry, highway waypoint progression, speed telemetry & SOS incident response
          </p>
        </div>

        {/* Corridor Switcher */}
        <select
          value={selectedCorridorId}
          onChange={(e) => setSelectedCorridorId(e.target.value)}
          className="bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500 font-mono"
        >
          {PRODUCTION_CORRIDORS.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nationalHighwayCode} &bull; {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* SOS Active Incident Alert Banner */}
      {sosIncidents.length > 0 && (
        <div className="p-4 rounded-xl bg-red-950/80 border border-red-700 text-xs text-red-200 space-y-2 animate-in fade-in-50">
          <div className="flex items-center justify-between font-bold text-sm text-red-100">
            <div className="flex items-center space-x-2">
              <ShieldAlert className="w-5 h-5 text-red-400 animate-bounce" />
              <span>EMERGENCY SOS DISTRESS SIGNAL ACTIVE</span>
            </div>
            <span className="font-mono text-xs">{sosIncidents[0].status.toUpperCase()}</span>
          </div>
          <p>
            Caller: <strong>{sosIncidents[0].callerName}</strong> ({sosIncidents[0].callerPhone}) &bull; Incident: {sosIncidents[0].incidentType.replace('_', ' ')}: "{sosIncidents[0].description}"
          </p>
          <div className="text-[11px] text-red-300 font-mono flex items-center justify-between pt-1 border-t border-red-800">
            <span>Location: {sosIncidents[0].coordinates.landmark || 'Highway Mile Marker'}</span>
            <span>Helpline Dispatched: {sosIncidents[0].nearestHighwayPatrolContact}</span>
          </div>
        </div>
      )}

      {/* Corridor Overview Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-1">
          <div className="text-[10px] uppercase font-mono text-charcoal-400">Highway Artery</div>
          <div className="text-lg font-black text-gold-400 font-mono">{activeCorridor.nationalHighwayCode}</div>
          <div className="text-[10px] text-charcoal-400 truncate">{activeCorridor.sourceCity} → {activeCorridor.destinationCity}</div>
        </div>

        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-1">
          <div className="text-[10px] uppercase font-mono text-charcoal-400">Total Route Span</div>
          <div className="text-lg font-black text-ivory-100 font-mono">{activeCorridor.totalDistanceKm} km</div>
          <div className="text-[10px] text-charcoal-400 font-mono">Standard Run: {activeCorridor.standardDurationHours}h</div>
        </div>

        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-1">
          <div className="text-[10px] uppercase font-mono text-charcoal-400">FASTag Toll Plazas</div>
          <div className="text-lg font-black text-ivory-100 font-mono">{activeCorridor.tollPlazas.length} Plazas</div>
          <div className="text-[10px] text-emerald-400 font-mono">₹{activeCorridor.totalTollCostPerTrip} Total Tolls</div>
        </div>

        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-1">
          <div className="text-[10px] uppercase font-mono text-charcoal-400">Speed Compliance</div>
          <div className="text-lg font-black text-emerald-400 font-mono">100% AIS-018</div>
          <div className="text-[10px] text-charcoal-400 font-mono">Gov Limit: {activeCorridor.speedLimitKmph} km/h</div>
        </div>
      </div>

      {/* Active Fleet on Highway Grid */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono flex items-center space-x-1.5">
          <Bus className="w-3.5 h-3.5" />
          <span>Active Buses in Transit on Corridor</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeTrips.map((trip) => {
            const departureIso = `${trip.travelDate}T22:30:00`;
            const progress = JourneySimulationEngine.calculateProgress(
              activeCorridor,
              departureIso,
              trip.currentDelayMinutes,
              trip.busNumber,
              trip.driverName,
              '+91 94401 88231'
            );

            return (
              <div
                key={trip.id}
                className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-gold-400 font-mono">{trip.busNumber}</span>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                        progress.journeyState === 'in_transit'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                          : progress.journeyState === 'traffic_delayed'
                          ? 'bg-amber-950 text-amber-400 border border-amber-800'
                          : 'bg-charcoal-800 text-charcoal-300'
                      }`}>
                        {progress.journeyState.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-ivory-100 mt-0.5">{trip.busType}</div>
                    <div className="text-[10px] text-charcoal-400 font-mono">Captain: {trip.driverName}</div>
                  </div>

                  <div className="text-right font-mono">
                    <div className="text-xs font-bold text-gold-400">{progress.telemetry.speedKmph} km/h</div>
                    <div className="text-[10px] text-charcoal-400">Heading: {progress.telemetry.headingCompassDegrees}° SE</div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="space-y-1">
                  <div className="w-full bg-charcoal-800 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-gold-500 to-emerald-400 h-full rounded-full transition-all duration-500"
                      style={{ width: `${progress.percentCompleted}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] font-mono text-charcoal-400">
                    <span>{progress.distanceCoveredKm} km covered</span>
                    <span>Next: {progress.nextStationName} (ETA {progress.nextStationEta})</span>
                  </div>
                </div>

                {/* Live Diagnostics Bar */}
                <div className="grid grid-cols-3 gap-2 p-2 rounded-lg bg-charcoal-900 text-[10px] font-mono text-charcoal-300">
                  <div>Odo: <strong className="text-ivory-100">{progress.telemetry.odometerKm} km</strong></div>
                  <div>Fuel: <strong className="text-ivory-100">{progress.telemetry.fuelLevelPercent}%</strong></div>
                  <div>Temp: <strong className="text-emerald-400">{progress.telemetry.coolantTemperatureCelsius}°C</strong></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
