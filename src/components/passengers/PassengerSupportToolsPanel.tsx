import React, { useMemo, useState } from 'react';
import { calculateCancellationRefund } from '../../services/refundPolicyEngine';
import { expandScheduleStops, NH65_EXPRESS_TIMETABLE } from '../../services/timetableEngine';
import { resolveLocale, translate } from '../../i18n/translator';
import { formatDistanceKm, formatEtaMinutes, formatInr } from '../../i18n/transportFormatters';
import { Clock, Globe, RefreshCw } from 'lucide-react';

export const PassengerSupportToolsPanel: React.FC = () => {
  const [fareInr, setFareInr] = useState(1150);
  const [hoursLeft, setHoursLeft] = useState(18);
  const [localeRaw, setLocaleRaw] = useState('en');

  const locale = resolveLocale(localeRaw);
  const refund = useMemo(() => calculateCancellationRefund(fareInr, hoursLeft), [fareInr, hoursLeft]);
  const schedule = useMemo(() => expandScheduleStops(NH65_EXPRESS_TIMETABLE), []);

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-charcoal-800 pb-4">
        <div>
          <h2 className="text-base font-bold">{translate(locale, 'brand')} — {translate(locale, 'tagline')}</h2>
          <p className="text-xs text-charcoal-400 font-mono">{translate(locale, 'nextDeparture', { mins: 18 })}</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono">
          <Globe className="w-4 h-4 text-gold-400" />
          <select value={localeRaw} onChange={(e) => setLocaleRaw(e.target.value)} className="bg-charcoal-950 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-ivory-100">
            <option value="en">English</option>
            <option value="te">తెలుగు (Telugu)</option>
            <option value="hi">हिन्दी (Hindi)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 font-mono text-xs">
        <div className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
          <div className="flex items-center gap-2 text-gold-400 font-bold"><RefreshCw className="w-4 h-4" /> Cancellation Refund Estimator</div>
          <div className="grid grid-cols-2 gap-3">
            <label className="space-y-1"><span className="text-charcoal-400">Ticket Fare (INR)</span><input type="number" min={100} value={fareInr} onChange={(e) => setFareInr(Number(e.target.value))} className="w-full bg-charcoal-900 border border-charcoal-700 rounded p-2 text-ivory-100" /></label>
            <label className="space-y-1"><span className="text-charcoal-400">Hours Before Departure</span><input type="number" min={0} max={120} value={hoursLeft} onChange={(e) => setHoursLeft(Number(e.target.value))} className="w-full bg-charcoal-900 border border-charcoal-700 rounded p-2 text-ivory-100" /></label>
          </div>
          <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1">
            <div className="flex justify-between"><span>Policy Tier:</span><strong className="text-gold-400">{refund.tier}</strong></div>
            <div className="flex justify-between"><span>Deduction ({refund.deductionPct}%):</span><span className="text-red-400">-{formatInr(refund.cancellationFeeInr)}</span></div>
            <div className="flex justify-between font-bold text-emerald-400 pt-1 border-t border-charcoal-800"><span>Net Refund:</span><span>{formatInr(refund.refundAmountInr)}</span></div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-2">
          <div className="flex items-center gap-2 text-gold-400 font-bold"><Clock className="w-4 h-4" /> NH-65 Express Timetable ({formatDistanceKm(NH65_EXPRESS_TIMETABLE.totalDistanceKm)})</div>
          {schedule.map((s) => (
            <div key={s.stopCode} className="flex justify-between items-center py-1.5 border-b border-charcoal-800/60 last:border-0 text-[11px]">
              <div><strong className="text-ivory-100">{s.stopName}</strong> <span className="text-charcoal-500">({s.milestoneKm} km)</span></div>
              <div className="text-emerald-400 font-bold">{s.arrivalClock} ({formatEtaMinutes(s.arrivalOffsetMinutes)})</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
