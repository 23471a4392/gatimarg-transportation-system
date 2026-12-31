import React, { useMemo, useState } from 'react';
import { computeFleetKpis } from '../../analytics/fleetKpiEngine';
import { rankCorridorsByProfit } from '../../analytics/corridorProfitability';
import { evaluateDieselEfficiency, evaluateEvEfficiency } from '../../analytics/fuelEfficiencyAudit';
import { BarChart3, Fuel, TrendingUp } from 'lucide-react';

const SAMPLE_CORRIDORS = [
  { corridorCode: 'NH-65', name: 'Hyderabad - Vijayawada', distanceKm: 274, averageFareInr: 890, seatCapacity: 40, variableCostPerKmInr: 34, fixedCostPerTripInr: 4200, actualLoadFactorPct: 86 },
  { corridorCode: 'NH-44', name: 'Hyderabad - Bengaluru', distanceKm: 569, averageFareInr: 1450, seatCapacity: 40, variableCostPerKmInr: 36, fixedCostPerTripInr: 6800, actualLoadFactorPct: 79 },
  { corridorCode: 'NH-16', name: 'Vijayawada - Visakhapatnam', distanceKm: 350, averageFareInr: 980, seatCapacity: 40, variableCostPerKmInr: 33, fixedCostPerTripInr: 4500, actualLoadFactorPct: 68 },
];

export const FleetAnalyticsLab: React.FC = () => {
  const [seatsSold, setSeatsSold] = useState(1420);
  const [dieselLitres, setDieselLitres] = useState(1850);
  const [distanceKm, setDistanceKm] = useState(8200);
  const [evKwh, setEvKwh] = useState(1920);

  const kpis = useMemo(
    () =>
      computeFleetKpis({
        totalSeatsOffered: 1760,
        seatsSold,
        totalRevenueInr: seatsSold * 960,
        totalOperatingCostInr: distanceKm * 39 + 145000,
        totalKmOperated: distanceKm,
        totalFleetBuses: 48,
        busesInService: 42,
        tripsTotal: 44,
        tripsOnTime: 40,
      }),
    [seatsSold, distanceKm]
  );

  const ranked = useMemo(() => rankCorridorsByProfit(SAMPLE_CORRIDORS), []);
  const diesel = useMemo(() => evaluateDieselEfficiency(distanceKm, dieselLitres), [distanceKm, dieselLitres]);
  const ev = useMemo(() => evaluateEvEfficiency(1800, evKwh), [evKwh]);

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      <div className="border-b border-charcoal-800 pb-4 flex items-center justify-between flex-wrap gap-3">
        <div>
          <div className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold">Executive Fleet KPI &amp; Corridor Profitability Lab</h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Live EPKM / CPKM operating ratio, diesel vs EV CO2 efficiency &amp; break-even corridor rankings
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 font-mono text-xs">
        <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800"><span className="text-[10px] text-charcoal-400 block">Load Factor</span><strong className="text-xl text-emerald-400">{kpis.loadFactorPct}%</strong></div>
        <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800"><span className="text-[10px] text-charcoal-400 block">EPKM / CPKM</span><strong className="text-xl text-gold-400">₹{kpis.epkmInr} / ₹{kpis.cpkmInr}</strong></div>
        <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800"><span className="text-[10px] text-charcoal-400 block">Fleet Utilization</span><strong className="text-xl text-ivory-100">{kpis.fleetUtilizationPct}%</strong></div>
        <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800"><span className="text-[10px] text-charcoal-400 block">Operating Ratio</span><strong className={`text-xl ${kpis.operatingRatio <= 85 ? 'text-emerald-400' : 'text-amber-400'}`}>{kpis.operatingRatio}%</strong></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 font-mono text-xs bg-charcoal-950 border border-charcoal-800 p-4 rounded-2xl">
        <label className="space-y-1"><span className="text-charcoal-400">Seats Sold ({seatsSold})</span><input type="range" min={800} max={1760} value={seatsSold} onChange={(e) => setSeatsSold(Number(e.target.value))} className="w-full" /></label>
        <label className="space-y-1"><span className="text-charcoal-400">Daily KM ({distanceKm})</span><input type="range" min={4000} max={14000} step={200} value={distanceKm} onChange={(e) => setDistanceKm(Number(e.target.value))} className="w-full" /></label>
        <label className="space-y-1"><span className="text-charcoal-400">Diesel Litres ({dieselLitres})</span><input type="range" min={900} max={3500} step={50} value={dieselLitres} onChange={(e) => setDieselLitres(Number(e.target.value))} className="w-full" /></label>
        <label className="space-y-1"><span className="text-charcoal-400">EV kWh ({evKwh})</span><input type="range" min={1000} max={3000} step={50} value={evKwh} onChange={(e) => setEvKwh(Number(e.target.value))} className="w-full" /></label>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 font-mono text-xs">
        <div className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-2">
          <div className="flex items-center gap-2 text-gold-400 font-bold"><TrendingUp className="w-4 h-4" /> Corridor Contribution Ranking</div>
          {ranked.map((r) => (
            <div key={r.corridorCode} className="flex justify-between items-center py-2 border-b border-charcoal-800/70 last:border-0">
              <div><strong className="text-ivory-100">{r.corridorCode}</strong> <span className="text-charcoal-400">{r.name}</span><div className="text-[10px] text-charcoal-500">Break-even: {r.breakEvenOccupancyPct}%</div></div>
              <strong className={r.profitable ? 'text-emerald-400' : 'text-red-400'}>₹{r.profitPerTripInr.toLocaleString()}/trip</strong>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
          <div className="flex items-center gap-2 text-gold-400 font-bold"><Fuel className="w-4 h-4" /> Powertrain Efficiency Audit</div>
          <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 flex justify-between"><span>Diesel Fleet ({diesel.rating}):</span><strong>{diesel.kmpl} km/L &bull; ₹{diesel.costPerKmInr}/km &bull; {diesel.co2KgEmitted} kg CO2</strong></div>
          <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 flex justify-between"><span>EV Olectra Fleet:</span><strong className="text-emerald-400">{ev.kwhPerKm} kWh/km &bull; ₹{ev.energyCostPerKmInr}/km &bull; -{ev.co2SavedVsDieselKg} kg CO2</strong></div>
        </div>
      </div>
    </div>
  );
};
