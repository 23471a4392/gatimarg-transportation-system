import React, { useState } from 'react';
import type { BreakdownRecoveryDispatch } from '../../types/breakdownRecovery';
import { BreakdownRecoveryService, INITIAL_RECOVERY_DISPATCHES } from '../../services/breakdownRecoveryService';
import { CheckCircle2, Plus, Truck } from 'lucide-react';

export const BreakdownRecoveryCenter: React.FC = () => {
  const [dispatches, setDispatches] = useState<BreakdownRecoveryDispatch[]>(INITIAL_RECOVERY_DISPATCHES);
  const [bus, setBus] = useState('TS 09 UA 7788');
  const [km, setKm] = useState(88);
  const [heavy, setHeavy] = useState(true);

  const estCost = BreakdownRecoveryService.estimateTowCost(km, heavy);

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    setDispatches([
      {
        dispatchId: `RCV-2026-0${dispatches.length + 1}`,
        strandedBusNumber: bus,
        highwayMilestoneKm: Number(km),
        corridor: 'NH-65',
        towVehicleType: heavy ? 'HEAVY_UNDERLIFT_CRANE_40T' : 'MOBILE_MECHANIC_VAN',
        etaMinutes: Math.max(10, Math.round(km * 0.4)),
        passengersStranded: 28,
        towingCostEstimateInr: estCost,
        status: 'DISPATCHED',
      },
      ...dispatches,
    ]);
  };

  const handleClear = (id: string) => {
    setDispatches((prev) => prev.map((d) => (d.dispatchId === id ? { ...d, status: 'CLEARED_DEPOT_REACHED' } : d)));
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-5 text-ivory-100">
      <div className="border-b border-charcoal-800 pb-4">
        <div className="flex items-center space-x-2"><Truck className="w-5 h-5 text-amber-400" /><h2 className="text-base font-bold">Highway Breakdown Rescue Cranes &amp; Recovery Dispatch</h2></div>
        <p className="text-xs text-charcoal-400 font-mono">40T heavy underlift cranes, mobile mechanic vans &amp; passenger relief-coach rerouting</p>
      </div>
      <form onSubmit={handleDispatch} className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono text-xs items-end bg-charcoal-950 border border-charcoal-800 p-4 rounded-2xl">
        <input value={bus} onChange={(e) => setBus(e.target.value)} required className="bg-charcoal-900 border border-charcoal-700 rounded p-2 text-ivory-100" />
        <input type="number" value={km} onChange={(e) => setKm(Number(e.target.value))} placeholder="Distance KM" className="bg-charcoal-900 border border-charcoal-700 rounded p-2 text-ivory-100" />
        <label className="flex items-center gap-2 pb-2"><input type="checkbox" checked={heavy} onChange={(e) => setHeavy(e.target.checked)} /> Heavy Crane</label>
        <button type="submit" className="bg-burgundy-800 hover:bg-burgundy-700 rounded-lg py-2 font-bold inline-flex items-center justify-center gap-1"><Plus className="w-3.5 h-3.5" /> Dispatch (₹{estCost.toLocaleString()})</button>
      </form>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        {dispatches.map((d) => (
          <div key={d.dispatchId} className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-2">
            <div className="flex justify-between"><strong className="text-gold-400">{d.dispatchId} — {d.strandedBusNumber}</strong><span className="text-[10px] uppercase">{d.status.replace(/_/g, ' ')}</span></div>
            <div className="text-charcoal-300">{d.corridor} KM {d.highwayMilestoneKm} &bull; {d.towVehicleType.replace(/_/g, ' ')}</div>
            <div className="flex justify-between items-center pt-1">
              <span className="text-emerald-400">ETA {d.etaMinutes}m &bull; ₹{d.towingCostEstimateInr.toLocaleString()}</span>
              {d.status !== 'CLEARED_DEPOT_REACHED' && (
                <button type="button" onClick={() => handleClear(d.dispatchId)} className="px-2.5 py-1 rounded bg-emerald-800 hover:bg-emerald-700 text-[10px] font-bold inline-flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Mark Cleared</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
