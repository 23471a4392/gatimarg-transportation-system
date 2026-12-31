import React, { useState } from 'react';
import type { BrakeDynamometerTest } from '../../types/brakeDynamometer';
import { BrakeDynamometerService, INITIAL_BRAKE_TESTS } from '../../services/brakeDynamometerService';
import { AlertTriangle, CheckCircle2, Gauge, Plus } from 'lucide-react';

export const BrakeDynamometerConsole: React.FC = () => {
  const [tests, setTests] = useState<BrakeDynamometerTest[]>(INITIAL_BRAKE_TESTS);
  const [bus, setBus] = useState('AP 16 TE 5503');
  const [axle, setAxle] = useState('Front Steer Axle');
  const [leftKn, setLeftKn] = useState(26.2);
  const [rightKn, setRightKn] = useState(25.4);
  const [pressure, setPressure] = useState(8.5);
  const [absOk, setAbsOk] = useState(true);

  const previewImb = BrakeDynamometerService.computeImbalancePercent(leftKn, rightKn);
  const previewVerdict = BrakeDynamometerService.evaluateVerdict(previewImb, pressure, absOk);

  const handleLogTest = (e: React.FormEvent) => {
    e.preventDefault();
    const record: BrakeDynamometerTest = {
      testId: `BRK-DYN-2026-0${tests.length + 1}`,
      busVehicleNumber: bus,
      axleLabel: axle,
      leftBrakeForceKn: Number(leftKn),
      rightBrakeForceKn: Number(rightKn),
      imbalancePercent: previewImb,
      airPressureBar: Number(pressure),
      absSensorHealthy: absOk,
      slackAdjusterClearanceMm: 1.5,
      verdict: previewVerdict,
      inspectorName: 'K. Balakrishna',
      testedAt: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
    };
    setTests([record, ...tests]);
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-5 text-ivory-100">
      <div className="border-b border-charcoal-800 pb-4">
        <div className="flex items-center space-x-2">
          <Gauge className="w-5 h-5 text-gold-400" />
          <h2 className="text-base font-bold">Roller Brake Dynamometer, Slack Adjuster &amp; ABS Diagnostics</h2>
        </div>
        <p className="text-xs text-charcoal-400 font-mono">AIS-153 brake-force imbalance limits (≤20% pass, &gt;30% ground), pneumatic bar pressure &amp; ABS ring checks</p>
      </div>

      <form onSubmit={handleLogTest} className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 grid grid-cols-2 md:grid-cols-6 gap-2.5 font-mono text-xs items-end">
        <div><label className="text-[10px] text-charcoal-400 block">Bus</label><input value={bus} onChange={(e) => setBus(e.target.value)} required className="w-full bg-charcoal-900 border border-charcoal-700 rounded p-1.5 text-ivory-100" /></div>
        <div><label className="text-[10px] text-charcoal-400 block">Left (kN)</label><input type="number" step={0.1} value={leftKn} onChange={(e) => setLeftKn(Number(e.target.value))} className="w-full bg-charcoal-900 border border-charcoal-700 rounded p-1.5 text-ivory-100" /></div>
        <div><label className="text-[10px] text-charcoal-400 block">Right (kN)</label><input type="number" step={0.1} value={rightKn} onChange={(e) => setRightKn(Number(e.target.value))} className="w-full bg-charcoal-900 border border-charcoal-700 rounded p-1.5 text-ivory-100" /></div>
        <div><label className="text-[10px] text-charcoal-400 block">Air (bar)</label><input type="number" step={0.1} value={pressure} onChange={(e) => setPressure(Number(e.target.value))} className="w-full bg-charcoal-900 border border-charcoal-700 rounded p-1.5 text-ivory-100" /></div>
        <label className="flex items-center gap-1.5 text-[11px] pb-1.5"><input type="checkbox" checked={absOk} onChange={(e) => setAbsOk(e.target.checked)} /> ABS Healthy</label>
        <button type="submit" className="bg-burgundy-800 hover:bg-burgundy-700 rounded-lg py-2 font-bold flex items-center justify-center gap-1"><Plus className="w-3.5 h-3.5" /> Log ({previewImb}%)</button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        {tests.map((t) => (
          <div key={t.testId} className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-2">
            <div className="flex justify-between items-start">
              <div><span className="text-gold-400 font-bold">{t.testId}</span><h4 className="text-sm font-bold">{t.busVehicleNumber} — {t.axleLabel}</h4></div>
              <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${t.verdict === 'ROADWORTHY_PASS' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : t.verdict === 'GROUND_CRITICAL_BRAKE_FAIL' ? 'bg-red-950 text-red-400 border border-red-800' : 'bg-amber-950 text-amber-400 border border-amber-800'}`}>{t.verdict.replace(/_/g, ' ')}</span>
            </div>
            <div className="flex justify-between text-[11px] text-charcoal-300">
              <span>L/R: {t.leftBrakeForceKn}/{t.rightBrakeForceKn} kN</span>
              <span>Imbalance: <strong className={t.imbalancePercent > 20 ? 'text-amber-400' : 'text-emerald-400'}>{t.imbalancePercent}%</strong></span>
              <span>{t.airPressureBar} bar</span>
            </div>
            <div className="flex justify-between text-[10px] text-charcoal-500">
              <span>{t.absSensorHealthy ? <span className="text-emerald-400 inline-flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> ABS OK</span> : <span className="text-red-400 inline-flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> ABS FAULT</span>}</span>
              <span>{t.testedAt}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
