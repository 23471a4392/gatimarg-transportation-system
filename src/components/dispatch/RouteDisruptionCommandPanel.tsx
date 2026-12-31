import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Navigation,
  Plus,
  Send,
  ShieldAlert,
  Users,
} from 'lucide-react';
import {
  DisruptionCategory,
  DisruptionIncident,
  DisruptionSeverity,
  INITIAL_DISRUPTION_INCIDENTS,
  buildPassengerAdvisoryBundle,
  createDisruptionIncident,
  evaluateDisruptionImpact,
  getDetoursForCorridor,
  summarizeNetworkDisruptions,
} from '../../services/routeDisruptionPlaybookService';
import {
  SAMPLE_CREW_POOL,
  SAMPLE_DUTY_SLOTS,
  generateBalancedRoster,
} from '../../services/crewRosterOptimizer';

const SEVERITY_BADGE_CLASSES: Record<DisruptionSeverity, string> = {
  low: 'bg-sky-50 text-sky-700 border-sky-200',
  moderate: 'bg-amber-50 text-amber-700 border-amber-200',
  high: 'bg-orange-50 text-orange-700 border-orange-200',
  critical: 'bg-red-50 text-red-700 border-red-200',
};

export const RouteDisruptionCommandPanel: React.FC = () => {
  const [incidents, setIncidents] = useState<DisruptionIncident[]>(INITIAL_DISRUPTION_INCIDENTS);
  const [selectedIncidentId, setSelectedIncidentId] = useState<string>(INITIAL_DISRUPTION_INCIDENTS[0].id);
  const [advisoryLang, setAdvisoryLang] = useState<'en' | 'te' | 'hi'>('en');
  const [newCorridor, setNewCorridor] = useState('HYD-VJA');
  const [newCategory, setNewCategory] = useState<DisruptionCategory>('highway_closure');
  const [newSeverity, setNewSeverity] = useState<DisruptionSeverity>('moderate');
  const [newHeadline, setNewHeadline] = useState('');
  const [newClearMinutes, setNewClearMinutes] = useState(45);
  const [newTrips, setNewTrips] = useState(4);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const summary = useMemo(() => summarizeNetworkDisruptions(incidents), [incidents]);
  const selectedIncident = useMemo(
    () => incidents.find((i) => i.id === selectedIncidentId) ?? incidents[0],
    [incidents, selectedIncidentId]
  );
  const impact = useMemo(
    () => evaluateDisruptionImpact(selectedIncident),
    [selectedIncident]
  );
  const availableDetours = useMemo(
    () => getDetoursForCorridor(selectedIncident.corridorCode, false),
    [selectedIncident.corridorCode]
  );
  const advisoryBundle = useMemo(
    () => buildPassengerAdvisoryBundle(selectedIncident, impact.estimatedDelayMinutes),
    [selectedIncident, impact.estimatedDelayMinutes]
  );
  const roster = useMemo(
    () => generateBalancedRoster(SAMPLE_CREW_POOL, SAMPLE_DUTY_SLOTS),
    []
  );

  const handleAssignDetour = (detourId: string | null) => {
    setIncidents((prev) =>
      prev.map((item) =>
        item.id === selectedIncident.id ? { ...item, activeDetourId: detourId } : item
      )
    );
  };

  const handleToggleCleared = (id: string) => {
    setIncidents((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'cleared' ? 'active' : 'cleared' }
          : item
      )
    );
  };

  const handleAddIncident = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const created = createDisruptionIncident(incidents, {
        corridorCode: newCorridor,
        highwayRef: newCorridor === 'BLR-CHN' ? 'NH-44' : newCorridor === 'VJA-VSP' ? 'NH-16' : 'NH-65',
        category: newCategory,
        severity: newSeverity,
        headline: newHeadline,
        affectedKmMarker: 'KM 24 - KM 31',
        expectedClearMinutes: Number(newClearMinutes),
        affectedTripsCount: Number(newTrips),
        activeDetourId: null,
        reportedBy: 'Depot Dispatch Console',
      });
      setIncidents((prev) => [created, ...prev]);
      setSelectedIncidentId(created.id);
      setNewHeadline('');
      setErrorMessage(null);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to log disruption');
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-orange-600" />
              Route Disruption Playbook &amp; MTWA Roster Optimizer
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Coordinate highway detours, EN/TE/HI passenger delay advisories, and fatigue-safe crew assignments.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-lg font-bold text-slate-900">{summary.activeCount}</div>
              <div className="text-xs text-slate-500">Active Alerts</div>
            </div>
            <div className="px-3 py-2 rounded-xl bg-orange-50 border border-orange-200">
              <div className="text-lg font-bold text-orange-700">{summary.criticalCount}</div>
              <div className="text-xs text-orange-600">High / Critical</div>
            </div>
            <div className="px-3 py-2 rounded-xl bg-blue-50 border border-blue-200">
              <div className="text-lg font-bold text-blue-700">{summary.totalAffectedTrips}</div>
              <div className="text-xs text-blue-600">Impacted Trips</div>
            </div>
            <div className="px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200">
              <div className="text-lg font-bold text-emerald-700">{roster.fairnessScore}%</div>
              <div className="text-xs text-emerald-600">Roster Fairness</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-700">Corridor Incident Feed</h3>
            {incidents.map((inc) => (
              <button
                key={inc.id}
                type="button"
                onClick={() => setSelectedIncidentId(inc.id)}
                className={`w-full text-left p-3 rounded-xl border transition ${
                  inc.id === selectedIncident.id
                    ? 'border-blue-500 bg-blue-50/50'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-mono font-semibold text-slate-700">{inc.id}</span>
                  <span className={`text-[11px] px-2 py-0.5 rounded-full border font-medium ${SEVERITY_BADGE_CLASSES[inc.severity]}`}>
                    {inc.severity}
                  </span>
                </div>
                <div className="text-sm font-medium text-slate-900">{inc.headline}</div>
                <div className="mt-1 flex items-center justify-between text-xs text-slate-500">
                  <span>{inc.corridorCode} · {inc.highwayRef}</span>
                  <span>{inc.status === 'cleared' ? 'Cleared' : `${inc.affectedTripsCount} trips`}</span>
                </div>
              </button>
            ))}

            <form onSubmit={handleAddIncident} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                <Plus className="w-3.5 h-3.5" /> Log Corridor Disruption
              </div>
              <input
                type="text"
                placeholder="Incident summary..."
                value={newHeadline}
                onChange={(e) => setNewHeadline(e.target.value)}
                className="w-full px-2.5 py-1.5 text-sm border border-slate-300 rounded-lg bg-white"
              />
              <div className="grid grid-cols-3 gap-2">
                <select
                  value={newCorridor}
                  onChange={(e) => setNewCorridor(e.target.value)}
                  className="px-2 py-1 text-xs border border-slate-300 rounded-lg bg-white"
                >
                  <option value="HYD-VJA">HYD-VJA</option>
                  <option value="HYD-BLR">HYD-BLR</option>
                  <option value="BLR-CHN">BLR-CHN</option>
                  <option value="HYD-MUM">HYD-MUM</option>
                  <option value="VJA-VSP">VJA-VSP</option>
                </select>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as DisruptionCategory)}
                  className="px-2 py-1 text-xs border border-slate-300 rounded-lg bg-white"
                >
                  <option value="highway_closure">Closure</option>
                  <option value="monsoon_flood">Flood</option>
                  <option value="festival_gridlock">Gridlock</option>
                  <option value="cng_outage">CNG Outage</option>
                  <option value="dense_fog">Dense Fog</option>
                  <option value="vehicle_pileup">Pileup</option>
                </select>
                <select
                  value={newSeverity}
                  onChange={(e) => setNewSeverity(e.target.value as DisruptionSeverity)}
                  className="px-2 py-1 text-xs border border-slate-300 rounded-lg bg-white"
                >
                  <option value="low">Low</option>
                  <option value="moderate">Moderate</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min={5}
                  value={newClearMinutes}
                  onChange={(e) => setNewClearMinutes(Number(e.target.value))}
                  className="px-2 py-1 text-xs border border-slate-300 rounded-lg bg-white"
                  aria-label="Clearance minutes"
                />
                <input
                  type="number"
                  min={1}
                  value={newTrips}
                  onChange={(e) => setNewTrips(Number(e.target.value))}
                  className="px-2 py-1 text-xs border border-slate-300 rounded-lg bg-white"
                  aria-label="Affected trips"
                />
              </div>
              {errorMessage && <div className="text-xs text-red-600">{errorMessage}</div>}
              <button
                type="submit"
                className="w-full py-1.5 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800"
              >
                Add Alert to Feed
              </button>
            </form>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-base font-bold text-slate-900">{selectedIncident.headline}</div>
                  <div className="text-xs text-slate-600">
                    Tier {impact.escalationTier} escalation · {selectedIncident.affectedKmMarker} · Refund band: {impact.refundExposureBand}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleCleared(selectedIncident.id)}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-100"
                >
                  {selectedIncident.status === 'cleared' ? 'Reopen Incident' : 'Mark Cleared'}
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                <div className="p-2.5 rounded-lg bg-white border border-slate-200">
                  <div className="text-xs text-slate-500 flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Est. Delay</div>
                  <div className="font-bold text-slate-900">{impact.estimatedDelayMinutes} min</div>
                </div>
                <div className="p-2.5 rounded-lg bg-white border border-slate-200">
                  <div className="text-xs text-slate-500">Fuel Overhead</div>
                  <div className="font-bold text-slate-900">INR {impact.extraFuelCostInrTotal}</div>
                </div>
                <div className="p-2.5 rounded-lg bg-white border border-slate-200">
                  <div className="text-xs text-slate-500">Toll Delta</div>
                  <div className="font-bold text-slate-900">INR {impact.tollImpactInrTotal}</div>
                </div>
                <div className="p-2.5 rounded-lg bg-white border border-slate-200">
                  <div className="text-xs text-slate-500">Rescue Coach</div>
                  <div className="font-bold text-slate-900">{impact.rescueCoachRequired ? 'Required' : 'Standby'}</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                  <Navigation className="w-3.5 h-3.5 text-blue-600" /> Approved Detour Options
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleAssignDetour(null)}
                    className={`px-2.5 py-1 text-xs rounded-lg border ${
                      selectedIncident.activeDetourId === null
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-slate-700 border-slate-300'
                    }`}
                  >
                    Hold Primary Highway
                  </button>
                  {availableDetours.map((det) => (
                    <button
                      key={det.id}
                      type="button"
                      onClick={() => handleAssignDetour(det.id)}
                      className={`px-2.5 py-1 text-xs rounded-lg border ${
                        selectedIncident.activeDetourId === det.id
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-white text-slate-700 border-slate-300'
                      }`}
                    >
                      {det.id} (+{det.extraDistanceKm} km, {det.heavyCoachAllowed ? 'Heavy OK' : 'Restricted'})
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-slate-700">Playbook Actions</div>
                <ul className="space-y-1">
                  {impact.recommendedActions.map((act) => (
                    <li key={act} className="text-xs text-slate-700 flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
              <div className="flex items-center justify-between">
                <div className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                  <Send className="w-3.5 h-3.5 text-indigo-600" /> Passenger Advisory Broadcast
                </div>
                <div className="flex gap-1">
                  {(['en', 'te', 'hi'] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setAdvisoryLang(lang)}
                      className={`px-2 py-0.5 text-xs rounded font-semibold uppercase ${
                        advisoryLang === lang ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-sm text-slate-800 bg-indigo-50/60 border border-indigo-100 rounded-lg p-3">
                {advisoryBundle[advisoryLang]}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            MTWA Balanced Crew Roster ({roster.assignedCount} Assigned · {roster.utilizationPercent}% Utilization)
          </h3>
          <span className="text-xs font-medium text-slate-600 flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
            {roster.violationCount} advisories flagged
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <th className="py-2 pr-3">Slot</th>
                <th className="py-2 pr-3">Corridor</th>
                <th className="py-2 pr-3">Role</th>
                <th className="py-2 pr-3">Assigned Crew</th>
                <th className="py-2 pr-3">Duration</th>
                <th className="py-2 pr-3">Compliance</th>
                <th className="py-2">Notes</th>
              </tr>
            </thead>
            <tbody>
              {roster.assignments.map((row) => (
                <tr key={row.slotId} className="border-b border-slate-100">
                  <td className="py-2 pr-3 font-mono text-xs">{row.slotId}</td>
                  <td className="py-2 pr-3">{row.corridorCode}</td>
                  <td className="py-2 pr-3 capitalize">{row.requiredRole}</td>
                  <td className="py-2 pr-3 font-medium">{row.crewName}</td>
                  <td className="py-2 pr-3">{row.durationHours}h</td>
                  <td className="py-2 pr-3">
                    <span
                      className={`px-2 py-0.5 text-xs rounded-full font-semibold ${
                        row.complianceStatus === 'compliant'
                          ? 'bg-emerald-50 text-emerald-700'
                          : row.complianceStatus === 'warning'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-red-50 text-red-700'
                      }`}
                    >
                      {row.complianceStatus}
                    </span>
                  </td>
                  <td className="py-2 text-xs text-slate-600">
                    {row.violations.length > 0 ? row.violations.join('; ') : 'Within MTWA rest & duty limits'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
