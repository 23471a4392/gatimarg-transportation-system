import React, { useState } from 'react';
import { FuelPilferageService, INITIAL_PILFERAGE_ALERTS } from '../../services/fuelPilferageService';
import { AlertTriangle, Droplets } from 'lucide-react';

export const FuelPilferageMonitor: React.FC = () => {
  const [alerts, setAlerts] = useState(INITIAL_PILFERAGE_ALERTS);
  const [expected, setExpected] = useState(200);
  const [sensor, setSensor] = useState(191);
  const [bus, setBus] = useState('TS 09 UA 7788');
  const analysis = FuelPilferageService.analyzeTankDrop(expected, sensor);

  const handleAudit = (e: React.FormEvent) => {
    e.preventDefault();
    setAlerts([
      {
        alertId: `FLP-2026-0${alerts.length + 1}`,
        busVehicleNumber: bus,
        expectedLitresRemaining: Number(expected),
        ultrasonicSensorLitres: Number(sensor),
        unexplainedDropLitres: analysis.dropLitres,
        estimatedLossInr: analysis.lossInr,
        gpsLocationNote: 'Hyderabad Central Depot Pump 2',
        severity: analysis.severity,
        detectedAt: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
      },
      ...alerts,
    ]);
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-5 text-ivory-100">
      <div className="border-b border-charcoal-800 pb-4">
        <div className="flex items-center space-x-2"><Droplets className="w-5 h-5 text-red-400" /><h2 className="text-base font-bold">Fuel Pilferage Anomaly Detection &amp; Ultrasonic Tank Audit</h2></div>
        <p className="text-xs text-charcoal-400 font-mono">Cross-checks expected mileage burn vs ultrasonic tank level to flag siphon events</p>
      </div>
      <form onSubmit={handleAudit} className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono text-xs bg-charcoal-950 border border-charcoal-800 p-4 rounded-2xl">
        <input value={bus} onChange={(e) => setBus(e.target.value)} className="bg-charcoal-900 border border-charcoal-700 rounded p-2 text-ivory-100" />
        <input type="number" value={expected} onChange={(e) => setExpected(Number(e.target.value))} placeholder="Expected L" className="bg-charcoal-900 border border-charcoal-700 rounded p-2 text-ivory-100" />
        <input type="number" value={sensor} onChange={(e) => setSensor(Number(e.target.value))} placeholder="Sensor L" className="bg-charcoal-900 border border-charcoal-700 rounded p-2 text-gold-400" />
        <button type="submit" className="bg-burgundy-800 hover:bg-burgundy-700 rounded-lg py-2 font-bold">Run Audit ({analysis.dropLitres}L drop)</button>
      </form>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        {alerts.map((a) => (
          <div key={a.alertId} className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-1.5">
            <div className="flex justify-between"><strong className="text-gold-400">{a.alertId} — {a.busVehicleNumber}</strong><span className={a.severity === 'CRITICAL_PILFERAGE_LOCK' ? 'text-red-400 font-bold inline-flex items-center gap-1' : 'text-amber-400'}><AlertTriangle className="w-3.5 h-3.5" /> {a.severity}</span></div>
            <div className="text-charcoal-300">Drop: {a.unexplainedDropLitres} L (Loss: ₹{a.estimatedLossInr.toLocaleString()})</div>
            <div className="text-[10px] text-charcoal-500">{a.gpsLocationNote} &bull; {a.detectedAt}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
