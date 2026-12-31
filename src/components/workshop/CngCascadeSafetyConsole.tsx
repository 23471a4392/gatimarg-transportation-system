import React, { useState } from 'react';
import type { CngCascadeBank } from '../../types/cngCascadeSafety';
import { CngCascadeSafetyService, INITIAL_CNG_BANKS } from '../../services/cngCascadeSafetyService';
import { AlertTriangle, Flame, ShieldCheck } from 'lucide-react';

export const CngCascadeSafetyConsole: React.FC = () => {
  const [banks, setBanks] = useState<CngCascadeBank[]>(INITIAL_CNG_BANKS);

  const handleEmergencyShutoff = (bankId: string) => {
    setBanks((prev) =>
      prev.map((b) =>
        b.bankId === bankId
          ? { ...b, manifoldPressureBar: 0, status: 'EMERGENCY_LEAK_SHUTOFF', lastCheckedAt: 'ESD TRIGGERED NOW' }
          : b
      )
    );
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-5 text-ivory-100">
      <div className="border-b border-charcoal-800 pb-4">
        <div className="flex items-center space-x-2">
          <Flame className="w-5 h-5 text-amber-400" />
          <h2 className="text-base font-bold">Depot CNG Cascade Safety, Hydro-Test &amp; Methane Leak Telemetry</h2>
        </div>
        <p className="text-xs text-charcoal-400 font-mono">PESO 255-bar ceiling, ambient CH4 sensor thresholds (ppm), hydro-test expiry &amp; ESD shutoff</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        {banks.map((b) => (
          <div key={b.bankId} className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-gold-400 font-bold">{b.bankId}</span>
                <h4 className="text-sm font-bold">{b.depotLocation}</h4>
                <div className="text-[10px] text-charcoal-400">{b.cylinderCount} cylinders &bull; Hydro-test exp: {b.hydroTestExpiryDate}</div>
              </div>
              <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${b.status === 'SAFE_NORMAL' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : b.status === 'EMERGENCY_LEAK_SHUTOFF' ? 'bg-red-950 text-red-400 border border-red-800 animate-pulse' : 'bg-amber-950 text-amber-400 border border-amber-800'}`}>
                {b.status.replace(/_/g, ' ')}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px] p-3 rounded-xl bg-charcoal-900 border border-charcoal-800">
              <div><span className="text-charcoal-400 block text-[10px]">Pressure</span><strong>{b.manifoldPressureBar} bar</strong></div>
              <div><span className="text-charcoal-400 block text-[10px]">Methane (CH4)</span><strong className={b.methanePpmAmbient >= 100 ? 'text-amber-400' : 'text-emerald-400'}>{b.methanePpmAmbient} ppm</strong></div>
            </div>

            <div className="flex justify-between items-center text-[10px]">
              <span className="text-charcoal-500">{b.lastCheckedAt}</span>
              {b.status !== 'EMERGENCY_LEAK_SHUTOFF' ? (
                <button type="button" onClick={() => handleEmergencyShutoff(b.bankId)} className="px-3 py-1 rounded-lg bg-red-900 hover:bg-red-800 text-ivory-100 font-bold inline-flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" /> Trigger ESD
                </button>
              ) : (
                <span className="text-emerald-400 inline-flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> Isolated</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
