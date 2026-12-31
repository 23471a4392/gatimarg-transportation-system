import React, { useState } from 'react';
import { simulateFareElasticity } from '../../analytics/fareElasticity';
import { TrendingUp } from 'lucide-react';

export const FareElasticitySimulator: React.FC = () => {
  const [baseFare, setBaseFare] = useState(900);
  const [priceShift, setPriceShift] = useState(10);
  const [baseSeats, setBaseSeats] = useState(34);
  const result = simulateFareElasticity({ baseFareInr: baseFare, baseDemandSeats: baseSeats, priceChangePct: priceShift, seatCapacity: 40 });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-4 text-ivory-100 font-mono text-xs">
      <div className="flex items-center gap-2 border-b border-charcoal-800 pb-3">
        <TrendingUp className="w-5 h-5 text-gold-400" />
        <h2 className="text-base font-bold font-sans">Dynamic Fare Elasticity &amp; Surge Revenue Simulator</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <label className="space-y-1"><span className="text-charcoal-400">Base Fare (₹{baseFare})</span><input type="range" min={400} max={2000} step={50} value={baseFare} onChange={(e) => setBaseFare(Number(e.target.value))} className="w-full" /></label>
        <label className="space-y-1"><span className="text-charcoal-400">Price Shift ({priceShift > 0 ? '+' : ''}{priceShift}%)</span><input type="range" min={-30} max={40} step={5} value={priceShift} onChange={(e) => setPriceShift(Number(e.target.value))} className="w-full" /></label>
        <label className="space-y-1"><span className="text-charcoal-400">Baseline Demand ({baseSeats} seats)</span><input type="range" min={15} max={40} value={baseSeats} onChange={(e) => setBaseSeats(Number(e.target.value))} className="w-full" /></label>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="p-3 rounded-xl bg-charcoal-950 border border-charcoal-800"><span className="text-[10px] text-charcoal-400 block">Adjusted Fare</span><strong className="text-base text-gold-400">₹{result.adjustedFareInr}</strong></div>
        <div className="p-3 rounded-xl bg-charcoal-950 border border-charcoal-800"><span className="text-[10px] text-charcoal-400 block">Projected Seats</span><strong className="text-base">{result.projectedSeatsSold}/40 ({result.occupancyPct}%)</strong></div>
        <div className="p-3 rounded-xl bg-charcoal-950 border border-charcoal-800"><span className="text-[10px] text-charcoal-400 block">Projected Revenue</span><strong className="text-base text-emerald-400">₹{result.projectedRevenueInr.toLocaleString()}</strong></div>
        <div className="p-3 rounded-xl bg-charcoal-950 border border-charcoal-800"><span className="text-[10px] text-charcoal-400 block">Revenue Delta</span><strong className={`text-base ${result.revenueDeltaInr >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>{result.revenueDeltaInr >= 0 ? '+' : ''}₹{result.revenueDeltaInr.toLocaleString()}</strong></div>
      </div>
    </div>
  );
};
