import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { CrewDutyShift } from '../../types';
import { StatutoryComplianceEngine } from '../../services/complianceEngine';
import { 
  Users, 
  Clock, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Calendar, 
  UserCheck, 
  Coffee,
  Plus
} from 'lucide-react';

export const CrewDutyRoster: React.FC = () => {
  const { crewDutyShifts, users, trips } = useStore();
  const [roleFilter, setRoleFilter] = useState<'all' | 'driver' | 'conductor'>('all');

  const filteredShifts = crewDutyShifts.filter((s) => {
    return roleFilter === 'all' || s.staffRole === roleFilter;
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-5 text-ivory-100">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <h2 className="text-base font-bold text-ivory-100 flex items-center space-x-2">
            <UserCheck className="w-5 h-5 text-gold-400" />
            <span>Driver & Conductor Duty Roster (Fatigue & Rest Compliance)</span>
          </h2>
          <p className="text-xs text-charcoal-400 font-mono">
            Motor Transport Workers Act 1961: Mandatory 8-hour consecutive rest interval enforcement
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as any)}
            className="bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500 font-mono"
          >
            <option value="all">All Crew Roles</option>
            <option value="driver">Captains / Drivers</option>
            <option value="conductor">Conductors / Stewards</option>
          </select>
        </div>
      </div>

      {/* Roster Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredShifts.map((shift) => {
          const audit = StatutoryComplianceEngine.auditCrewShiftCompliance(shift);

          return (
            <div
              key={shift.id}
              className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-sm font-bold text-ivory-100">{shift.staffName}</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-charcoal-900 text-gold-400 border border-charcoal-800">
                      {shift.staffRole}
                    </span>
                  </div>
                  <div className="text-[11px] text-charcoal-400 font-mono mt-0.5">
                    Assigned: <strong className="text-ivory-200">{shift.assignedTripCode || 'Standby Reserve'}</strong> ({shift.assignedBusNumber || 'Depot'})
                  </div>
                </div>

                <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase flex items-center space-x-1 ${
                  audit.isCompliantForShift
                    ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                    : 'bg-red-950 text-red-400 border border-red-800'
                }`}>
                  {audit.isCompliantForShift ? (
                    <>
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      <span>Rest Compliant</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-3 h-3 text-red-400" />
                      <span>Fatigue Alert</span>
                    </>
                  )}
                </span>
              </div>

              {/* Duty Timings & Rest Matrix */}
              <div className="grid grid-cols-3 gap-2 p-2.5 rounded-lg bg-charcoal-900 border border-charcoal-800 text-[11px] font-mono">
                <div>
                  <span className="text-charcoal-400 block text-[9px] uppercase">Duty Window</span>
                  <span className="text-ivory-100 font-bold">{shift.dutyStartScheduled} - {shift.dutyEndScheduled}</span>
                </div>

                <div>
                  <span className="text-charcoal-400 block text-[9px] uppercase">Pre-Shift Rest</span>
                  <span className={`font-bold ${audit.restHoursBeforeShift >= 8.0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {audit.restHoursBeforeShift} hrs
                  </span>
                </div>

                <div>
                  <span className="text-charcoal-400 block text-[9px] uppercase">Consecutive Run</span>
                  <span className="text-ivory-100 font-bold">{Math.round(shift.consecutiveDrivingMinutes / 60)} hrs</span>
                </div>
              </div>

              {/* Statutory Warnings */}
              {audit.violations.length > 0 ? (
                <div className="p-2.5 rounded-lg bg-red-950/60 border border-red-800/80 text-[10px] text-red-300 space-y-1">
                  {audit.violations.map((v, idx) => (
                    <div key={idx} className="flex items-center space-x-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-red-400 shrink-0" />
                      <span>{v}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-[10px] text-emerald-400 font-mono flex items-center space-x-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Verified: Driver completed &gt; 8 hours undisturbed sleep before shift.</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
