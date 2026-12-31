import React, { useMemo, useState } from 'react';
import {
  NATIONAL_CORRIDOR_DIRECTORY,
  computeTotalNetworkDistanceKm,
  findCorridorsByState,
} from '../../services/corridorDirectory';
import { STATE_RTO_DIRECTORY, estimateInterstatePermitTax } from '../../services/stateRtoDirectory';
import { COACH_FLEET_CATALOG, getTotalPassengerCapacity } from '../../services/coachCatalog';
import { HIGHWAY_EMERGENCY_DIRECTORY } from '../../services/emergencyDirectory';
import { NH65_TOLL_PLAZA_DIRECTORY, computeCorridorTollTotal } from '../../services/tollPlazaDirectory';
import { STATUTORY_COMPLIANCE_RULES, getMandatoryComplianceRules } from '../../services/complianceChecklist';
import { REGIONAL_DEPOT_DIRECTORY, summarizeDepotCapacity } from '../../services/depotDirectory';
import { quoteDynamicSeatFare, type PricingSeason } from '../../services/seasonalFareRules';
import { Compass, MapPin, ShieldAlert, Landmark, Building2, Calculator } from 'lucide-react';

export const NationalNetworkCommandHub: React.FC = () => {
  const [selectedState, setSelectedState] = useState('Telangana');
  const [tripDays, setTripDays] = useState(2);
  const [season, setSeason] = useState<PricingSeason>('WEEKEND');
  const [occupancy, setOccupancy] = useState(78);
  const [activeSection, setActiveSection] = useState<'corridors' | 'depots' | 'compliance' | 'pricing'>('corridors');

  const stateCorridors = useMemo(() => findCorridorsByState(selectedState), [selectedState]);
  const totalNetworkKm = useMemo(() => computeTotalNetworkDistanceKm(), []);
  const depotSummary = useMemo(() => summarizeDepotCapacity(REGIONAL_DEPOT_DIRECTORY), []);
  const permitEstimate = useMemo(() => estimateInterstatePermitTax(['TS', 'AP', 'KA'], tripDays), [tripDays]);
  const mandatoryRules = useMemo(() => getMandatoryComplianceRules(), []);
  const nh65TollOneWay = useMemo(() => computeCorridorTollTotal(NH65_TOLL_PLAZA_DIRECTORY, false), []);
  const nh65TollRound = useMemo(() => computeCorridorTollTotal(NH65_TOLL_PLAZA_DIRECTORY, true), []);
  const dynamicQuote = useMemo(() => quoteDynamicSeatFare(950, season, occupancy), [season, occupancy]);

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Compass className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold">National Intercity Network, RTO Tax &amp; Fleet Planning Hub</h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            {NATIONAL_CORRIDOR_DIRECTORY.length} corridors ({totalNetworkKm.toLocaleString()} km) &bull; {REGIONAL_DEPOT_DIRECTORY.length} depots &bull; {COACH_FLEET_CATALOG.length} coach classes
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          {(['corridors', 'depots', 'compliance', 'pricing'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveSection(tab)}
              className={`px-3 py-1.5 rounded-lg font-bold capitalize transition ${
                activeSection === tab ? 'bg-burgundy-800 text-ivory-100' : 'text-charcoal-400 hover:text-ivory-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Top KPI strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 font-mono text-xs">
        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800">
          <span className="text-[10px] text-charcoal-400 block">Total Network Span</span>
          <strong className="text-lg text-gold-400">{totalNetworkKm.toLocaleString()} km</strong>
        </div>
        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800">
          <span className="text-[10px] text-charcoal-400 block">Depot Parking Bays</span>
          <strong className="text-lg text-ivory-100">{depotSummary.totalBays} bays</strong>
        </div>
        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800">
          <span className="text-[10px] text-charcoal-400 block">240kW EV Chargers</span>
          <strong className="text-lg text-emerald-400">{depotSummary.totalChargers} guns</strong>
        </div>
        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800">
          <span className="text-[10px] text-charcoal-400 block">Mandatory Rules</span>
          <strong className="text-lg text-ivory-100">{mandatoryRules.length}/{STATUTORY_COMPLIANCE_RULES.length}</strong>
        </div>
      </div>

      {activeSection === 'corridors' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <label className="text-charcoal-400">Filter by State:</label>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="bg-charcoal-950 border border-charcoal-700 rounded-lg px-3 py-1.5 text-ivory-100"
            >
              {STATE_RTO_DIRECTORY.map((s) => (
                <option key={s.stateCode} value={s.stateName}>{s.stateName} ({s.capitalRto})</option>
              ))}
            </select>
            <span className="text-gold-400 font-bold">{stateCorridors.length} matching corridor(s)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stateCorridors.map((c) => (
              <div key={c.code} className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-gold-400 font-bold">{c.code} &bull; {c.highwayNumber}</span>
                    <h4 className="text-sm font-bold text-ivory-100 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                      {c.originCity} &rarr; {c.destinationCity}
                    </h4>
                  </div>
                  <span className="text-ivory-300">{c.distanceKm} km</span>
                </div>
                <div className="text-[11px] text-charcoal-300">
                  Class: {c.recommendedCoachClass} &bull; Sleeper ₹{c.baseSleeperFareInr} / Seater ₹{c.baseSeaterFareInr}
                </div>
                <div className="text-[10px] text-charcoal-400">
                  Halts: {c.majorHalts.join(' • ')}
                </div>
                <div className="text-[10px] text-emerald-400">
                  EV Midpoints: {c.evChargerMidpoints.join(', ')}
                </div>
                <div className="text-[10px] text-amber-400">
                  Risk Zones: {c.riskZones.join(', ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSection === 'depots' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {REGIONAL_DEPOT_DIRECTORY.map((d) => (
              <div key={d.depotCode} className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gold-400 font-bold flex items-center gap-1.5"><Building2 className="w-3.5 h-3.5" /> {d.depotCode}</span>
                  <span className={d.etpPlantActive ? 'text-emerald-400' : 'text-amber-400'}>{d.etpPlantActive ? 'ETP ACTIVE' : 'ETP PENDING'}</span>
                </div>
                <h4 className="text-sm font-bold">{d.depotName}</h4>
                <div className="text-charcoal-300 text-[11px]">
                  {d.city}, {d.state} &bull; Bays: {d.parkingBays} &bull; Workshop Lifts: {d.workshopLiftBays}
                </div>
                <div className="text-charcoal-400 text-[11px]">
                  EV: {d.evFastChargers240Kw} guns &bull; Solar: {d.solarCapacityKwp} kWp &bull; Diesel: {d.undergroundDieselLitres.toLocaleString()} L
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-2">
            <h4 className="text-gold-400 font-bold">Approved Intercity Coach Catalog</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {COACH_FLEET_CATALOG.map((coach) => (
                <div key={coach.modelCode} className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-[11px] space-y-1">
                  <div className="font-bold text-ivory-100">{coach.displayName}</div>
                  <div className="text-charcoal-400">{coach.powertrain} &bull; {getTotalPassengerCapacity(coach)} pax &bull; {coach.rangeKm} km</div>
                  <div className="text-[10px] text-emerald-400">{coach.tankOrBatterySpec}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeSection === 'compliance' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 font-mono text-xs">
          <div className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-2">
            <h4 className="text-gold-400 font-bold flex items-center gap-1.5"><Landmark className="w-4 h-4" /> Statutory Checklist</h4>
            {STATUTORY_COMPLIANCE_RULES.map((r) => (
              <div key={r.ruleId} className="flex justify-between items-center py-1.5 border-b border-charcoal-800/60 last:border-0">
                <div><strong className="text-ivory-100">{r.authority}</strong> <span className="text-charcoal-300">{r.title}</span></div>
                <span className={`text-[10px] font-bold ${r.mandatory ? 'text-emerald-400' : 'text-charcoal-400'}`}>{r.frequency}</span>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
            <h4 className="text-gold-400 font-bold flex items-center gap-1.5"><ShieldAlert className="w-4 h-4" /> Emergency Helplines</h4>
            {HIGHWAY_EMERGENCY_DIRECTORY.map((h) => (
              <div key={h.code} className="flex justify-between items-center py-1.5 border-b border-charcoal-800/60 last:border-0">
                <div><strong className="text-red-400">{h.dialNumber}</strong> <span className="text-ivory-100">{h.agency}</span></div>
                <span className="text-[10px] text-charcoal-400">SLA {h.responseTargetMin}m</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSection === 'pricing' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 font-mono text-xs">
          <div className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
            <h4 className="text-gold-400 font-bold flex items-center gap-1.5"><Calculator className="w-4 h-4" /> Dynamic Seasonal Fare Calculator</h4>
            <div className="grid grid-cols-2 gap-3">
              <select value={season} onChange={(e) => setSeason(e.target.value as PricingSeason)} className="bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-2 text-ivory-100">
                <option value="STANDARD">Standard</option>
                <option value="WEEKEND">Weekend (+15%)</option>
                <option value="FESTIVAL_PEAK">Festival Peak (+45%)</option>
                <option value="MONSOON_OFFPEAK">Monsoon Off-Peak (-12%)</option>
              </select>
              <input type="number" min={0} max={100} value={occupancy} onChange={(e) => setOccupancy(Number(e.target.value))} className="bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-2 text-ivory-100" />
            </div>
            <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1">
              <div className="flex justify-between"><span>Multiplier:</span><strong className="text-gold-400">{dynamicQuote.multiplier}x</strong></div>
              <div className="flex justify-between"><span>Fare Before GST:</span><span>₹{dynamicQuote.finalFareBeforeGstInr}</span></div>
              <div className="flex justify-between"><span>GST (5% SAC 9964):</span><span>₹{dynamicQuote.gst5PctInr}</span></div>
              <div className="flex justify-between font-bold text-emerald-400 pt-1 border-t border-charcoal-800"><span>Payable Total:</span><span>₹{dynamicQuote.payableTotalInr}</span></div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
            <h4 className="text-gold-400 font-bold">NH-65 Tolls &amp; Multi-State AITP Tax</h4>
            <div className="flex justify-between"><span>NH-65 One-Way Bus Tolls:</span><strong>₹{nh65TollOneWay}</strong></div>
            <div className="flex justify-between"><span>NH-65 24h Return Tolls:</span><strong>₹{nh65TollRound}</strong></div>
            <div className="flex items-center gap-3 pt-2 border-t border-charcoal-800">
              <span>TS+AP+KA Permit Days:</span>
              <input type="number" min={1} max={30} value={tripDays} onChange={(e) => setTripDays(Number(e.target.value))} className="w-20 bg-charcoal-900 border border-charcoal-700 rounded px-2 py-1 text-ivory-100" />
              <strong className="text-emerald-400">₹{permitEstimate.toLocaleString()}</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
