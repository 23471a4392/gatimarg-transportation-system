import React, { useState } from 'react';
import { INITIAL_SHELTER_UNITS, ShelterSignageService } from '../../services/shelterSignageService';
import { Monitor } from 'lucide-react';

export const ShelterSignageBoard: React.FC = () => {
  const [units] = useState(INITIAL_SHELTER_UNITS);
  const uptime = ShelterSignageService.computeUptimePercent(units);
  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-5 text-ivory-100">
      <div className="flex justify-between items-center border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2"><Monitor className="w-5 h-5 text-gold-400" /><h2 className="text-base font-bold">Bus Stop Shelter Digital Signage &amp; Live ETA Displays</h2></div>
          <p className="text-xs text-charcoal-400 font-mono">Multilingual LED departure boards (EN / TE / HI) synced with dispatch GPS</p>
        </div>
        <span className="px-3 py-1 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-400 font-mono text-xs font-bold">Uptime: {uptime}%</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        {units.map((u) => (
          <div key={u.unitId} className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-1.5">
            <div className="flex justify-between"><strong className="text-gold-400">{u.unitId}</strong><span className="text-emerald-400">{u.displayOnline ? 'ONLINE' : 'OFFLINE'}</span></div>
            <div className="text-sm font-bold">{u.stopName}</div>
            <div className="text-charcoal-300">Next: {u.nextTripCode} in <strong>{u.etaMinutes} min</strong> &bull; {u.languageCycle.join(' / ')}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
