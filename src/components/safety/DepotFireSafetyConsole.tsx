import React, { useState } from 'react';
import { INITIAL_FIRE_ZONES } from '../../services/depotFireSafetyService';
import { ShieldAlert, ShieldCheck } from 'lucide-react';

export const DepotFireSafetyConsole: React.FC = () => {
  const [zones] = useState(INITIAL_FIRE_ZONES);
  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-5 text-ivory-100">
      <div className="border-b border-charcoal-800 pb-4">
        <div className="flex items-center space-x-2"><ShieldAlert className="w-5 h-5 text-red-400" /><h2 className="text-base font-bold">Depot Fire Hydrant, Foam Suppression &amp; Mock Drill Compliance</h2></div>
        <p className="text-xs text-charcoal-400 font-mono">NBC 2016 hydrant pressure floor (≥6.5 bar), AFFF foam reserve (≥75%) &amp; CO2/ABC extinguisher audits</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        {zones.map((z) => (
          <div key={z.zoneId} className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-2">
            <div className="flex justify-between"><strong className="text-gold-400">{z.zoneId}</strong><span className={z.compliant ? 'text-emerald-400 inline-flex items-center gap-1' : 'text-red-400 font-bold'}><ShieldCheck className="w-3.5 h-3.5" /> {z.compliant ? 'COMPLIANT' : 'ACTION DUE'}</span></div>
            <div className="text-sm font-bold">{z.depotArea}</div>
            <div className="text-charcoal-300 text-[11px]">Pressure: {z.hydrantPressureBar} bar &bull; Foam: {z.foamTankPercent}% &bull; Extinguishers: {z.extinguishersValid}/{z.extinguishersTotal}</div>
            <div className="text-[10px] text-charcoal-500">Last Mock Drill: {z.lastMockDrillDate}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
