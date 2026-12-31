import React, { useMemo, useState } from 'react';
import {
  buildBoardingPassVerificationToken,
  createDefaultShiftHandoverChecklist,
  evaluateHandoverReadiness,
  renderPrintableBoardingPassText,
} from '../../services/dispatchDocumentEngine';
import { CheckCircle2, ClipboardCheck, Printer, ShieldCheck } from 'lucide-react';

export const ShiftHandoverChecklistPanel: React.FC = () => {
  const [items, setItems] = useState(createDefaultShiftHandoverChecklist);
  const [selectedDept, setSelectedDept] = useState<'ALL' | 'DRIVER' | 'CONDUCTOR' | 'WORKSHOP' | 'SECURITY'>('ALL');
  const [showPass, setShowPass] = useState(false);

  const readiness = useMemo(() => evaluateHandoverReadiness(items), [items]);

  const samplePass = useMemo(
    () => ({
      pnr: 'PNR-2026-9041',
      passengerName: 'Suresh Nambiar',
      tripCode: 'HYD-VJA-EXP-01',
      busNumber: 'TS 09 UA 7788',
      origin: 'Hyderabad MGBS',
      destination: 'Vijayawada PNBS',
      seatNumber: 'L-04',
      departureClock: '21:30',
      reportingClock: '21:00',
      boardingPoint: 'Platform 4, MGBS Terminal',
      fareInr: 1000,
      gstInr: 50,
      totalInr: 1050,
      journeyDate: '2026-12-31',
    }),
    []
  );

  const passToken = useMemo(() => buildBoardingPassVerificationToken(samplePass), [samplePass]);
  const passText = useMemo(() => renderPrintableBoardingPassText(samplePass), [samplePass]);

  const toggleItem = (id: string) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, verified: !it.verified } : it)));
  };

  const markAllVerified = () => {
    setItems((prev) => prev.map((it) => ({ ...it, verified: true })));
  };

  const resetAll = () => {
    setItems(createDefaultShiftHandoverChecklist());
  };

  const visibleItems = items.filter((it) => selectedDept === 'ALL' || it.department === selectedDept);

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-5 text-ivory-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <ClipboardCheck className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold">Pre-Trip Shift Handover Gate Pass &amp; Printable E-Boarding Slip</h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Mandatory 14-point safety gate check across Driver, Conductor, Workshop &amp; Security before departure
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <button
            type="button"
            onClick={() => setShowPass((v) => !v)}
            className="px-3 py-1.5 rounded-lg bg-charcoal-950 border border-charcoal-700 hover:border-gold-500 flex items-center gap-1"
          >
            <Printer className="w-3.5 h-3.5 text-gold-400" /> {showPass ? 'Hide Pass' : 'Preview Pass'}
          </button>
          <button type="button" onClick={markAllVerified} className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 font-bold">
            Verify All
          </button>
          <button type="button" onClick={resetAll} className="px-3 py-1.5 rounded-lg bg-charcoal-800 hover:bg-charcoal-700">
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono text-xs">
        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800">
          <span className="text-[10px] text-charcoal-400 block">Gate Clearance</span>
          <strong className={readiness.readyForDispatch ? 'text-emerald-400' : 'text-amber-400'}>
            {readiness.readyForDispatch ? 'CLEARED' : 'HOLD'}
          </strong>
        </div>
        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800">
          <span className="text-[10px] text-charcoal-400 block">Completion</span>
          <strong className="text-gold-400">{readiness.completionPct}%</strong>
        </div>
        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800">
          <span className="text-[10px] text-charcoal-400 block">Pending Mandatory</span>
          <strong className={readiness.pendingMandatoryCount > 0 ? 'text-red-400' : 'text-emerald-400'}>
            {readiness.pendingMandatoryCount}
          </strong>
        </div>
        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800">
          <span className="text-[10px] text-charcoal-400 block">Sample Token</span>
          <strong className="text-ivory-100">{passToken}</strong>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs font-mono">
        {(['ALL', 'DRIVER', 'CONDUCTOR', 'WORKSHOP', 'SECURITY'] as const).map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setSelectedDept(d)}
            className={`px-3 py-1 rounded-lg border transition ${
              selectedDept === d
                ? 'bg-burgundy-800 border-burgundy-700 text-ivory-100 font-bold'
                : 'bg-charcoal-950 border-charcoal-800 text-charcoal-400'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 font-mono text-xs">
        {visibleItems.map((it) => (
          <button
            key={it.id}
            type="button"
            onClick={() => toggleItem(it.id)}
            className={`p-3 rounded-xl border text-left flex items-center justify-between gap-2 transition ${
              it.verified
                ? 'bg-emerald-950/40 border-emerald-800 text-emerald-200'
                : 'bg-charcoal-950 border-charcoal-800 text-ivory-200 hover:border-gold-500/60'
            }`}
          >
            <div>
              <span className="text-[10px] text-gold-400 font-bold">{it.id} &bull; {it.department}</span>
              <div className="font-sans text-xs">{it.checkLabel}</div>
            </div>
            {it.verified ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <ShieldCheck className="w-4 h-4 text-charcoal-600 shrink-0" />
            )}
          </button>
        ))}
      </div>

      {showPass && (
        <pre className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 text-[11px] font-mono text-emerald-300 overflow-x-auto">
          {passText}
        </pre>
      )}
    </div>
  );
};
