import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { ComprehensiveCorridor, IntermediateStation } from '../../types';
import { PRODUCTION_CORRIDORS } from '../../services/journeySimulator';
import { 
  Navigation, 
  MapPin, 
  Plus, 
  Trash2, 
  Clock, 
  CreditCard, 
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export const RouteCorridorManager: React.FC = () => {
  const [corridors, setCorridors] = useState<ComprehensiveCorridor[]>(PRODUCTION_CORRIDORS);
  const [selectedCorridorId, setSelectedCorridorId] = useState<string>(PRODUCTION_CORRIDORS[0].id);

  const active = corridors.find((c) => c.id === selectedCorridorId) || corridors[0];

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-5 text-ivory-100">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <h2 className="text-base font-bold text-ivory-100 flex items-center space-x-2">
            <Navigation className="w-5 h-5 text-gold-400" />
            <span>Interstate Route Master & Toll Plaza Matrix</span>
          </h2>
          <p className="text-xs text-charcoal-400 font-mono">
            Corridor station nodes, scheduled running offsets, FASTag toll allocations & distance matrices
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {corridors.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedCorridorId(c.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition font-mono ${
                selectedCorridorId === c.id
                  ? 'bg-burgundy-800 text-ivory-100 border border-burgundy-600 shadow-sm'
                  : 'bg-charcoal-950 text-charcoal-400 border border-charcoal-800 hover:text-ivory-100'
              }`}
            >
              {c.nationalHighwayCode} ({c.sourceCity} → {c.destinationCity})
            </button>
          ))}
        </div>
      </div>

      {/* Corridor Summary Card */}
      <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
        <div>
          <span className="text-charcoal-400 block text-[10px] uppercase">Route Terminals</span>
          <span className="font-bold text-ivory-100">{active.sourceCity} → {active.destinationCity}</span>
        </div>
        <div>
          <span className="text-charcoal-400 block text-[10px] uppercase">Total Distance</span>
          <span className="font-bold text-gold-400">{active.totalDistanceKm} km</span>
        </div>
        <div>
          <span className="text-charcoal-400 block text-[10px] uppercase">Scheduled Run Time</span>
          <span className="font-bold text-ivory-100">{active.standardDurationHours} Hours</span>
        </div>
        <div>
          <span className="text-charcoal-400 block text-[10px] uppercase">FASTag Toll Cost / Trip</span>
          <span className="font-bold text-emerald-400">₹{active.totalTollCostPerTrip}</span>
        </div>
      </div>

      {/* Stations Sequence Table */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono flex items-center space-x-1.5">
          <MapPin className="w-3.5 h-3.5" />
          <span>Intermediate Boarding / Alighting Stations ({active.stations.length} Stages)</span>
        </h3>

        <div className="overflow-x-auto rounded-xl border border-charcoal-800">
          <table className="min-w-full divide-y divide-charcoal-800 text-xs">
            <thead className="bg-charcoal-950 text-charcoal-400 uppercase font-mono text-[10px]">
              <tr>
                <th className="py-2.5 px-3 text-left">Seq</th>
                <th className="py-2.5 px-3 text-left">Station / Terminal Name</th>
                <th className="py-2.5 px-3 text-left">City / State</th>
                <th className="py-2.5 px-3 text-right">Distance (km)</th>
                <th className="py-2.5 px-3 text-right">Running Offset</th>
                <th className="py-2.5 px-3 text-right">Halt</th>
                <th className="py-2.5 px-3 text-center">Boarding</th>
                <th className="py-2.5 px-3 text-center">Alighting</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal-800/60 font-mono bg-charcoal-900/60">
              {active.stations.map((st) => (
                <tr key={st.id} className="hover:bg-charcoal-850/50">
                  <td className="py-2.5 px-3 text-gold-400 font-bold">{st.stopSequence}</td>
                  <td className="py-2.5 px-3 font-sans font-semibold text-ivory-100">
                    {st.stationName}
                    {st.platformBayNumber && (
                      <span className="ml-2 text-[10px] font-mono text-gold-400 bg-charcoal-950 px-1.5 py-0.5 rounded">
                        {st.platformBayNumber}
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-charcoal-300 font-sans">{st.city}, {st.state}</td>
                  <td className="py-2.5 px-3 text-right text-ivory-200">{st.distanceFromSourceKm} km</td>
                  <td className="py-2.5 px-3 text-right text-charcoal-400">+{st.cumulativeRunningMinutes} mins</td>
                  <td className="py-2.5 px-3 text-right text-gold-400 font-bold">{st.scheduledHaltMinutes}m</td>
                  <td className="py-2.5 px-3 text-center">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                      st.isPassengerBoardingAllowed ? 'bg-emerald-950 text-emerald-400' : 'bg-charcoal-800 text-charcoal-500'
                    }`}>
                      {st.isPassengerBoardingAllowed ? 'YES' : 'NO'}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                      st.isPassengerDropAllowed ? 'bg-emerald-950 text-emerald-400' : 'bg-charcoal-800 text-charcoal-500'
                    }`}>
                      {st.isPassengerDropAllowed ? 'YES' : 'NO'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* FASTag Toll Plazas Section */}
      {active.tollPlazas.length > 0 && (
        <div className="space-y-2 pt-2 border-t border-charcoal-800">
          <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono flex items-center space-x-1.5">
            <CreditCard className="w-3.5 h-3.5" />
            <span>Highway Toll Plazas & Dedicated FASTag Rate Schedule</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
            {active.tollPlazas.map((toll) => (
              <div key={toll.id} className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-1">
                <div className="font-bold text-ivory-100 font-sans">{toll.name}</div>
                <div className="text-[10px] text-charcoal-400">{toll.concessionaireName}</div>
                <div className="flex justify-between items-center pt-2 text-[11px]">
                  <span className="text-charcoal-400">Location: {toll.locationKmFromSource} km</span>
                  <span className="font-bold text-emerald-400">₹{toll.busTollRateInr} / Pass</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
