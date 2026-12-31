import React, { useState } from 'react';
import { DynamicPricingRule, HolidayPeakDate } from '../../types/pricing';
import { YieldManagementEngine, DEFAULT_PEAK_HOLIDAYS } from '../../services/yieldManagement';
import { 
  TrendingUp, 
  Percent, 
  Calendar, 
  Clock, 
  AlertCircle, 
  Sparkles, 
  DollarSign, 
  Sliders, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

const DEFAULT_RULE: DynamicPricingRule = {
  id: 'rule-nh65-hyd-vja',
  corridorId: 'corridor-nh65-hyd-vja',
  corridorName: 'NH-65: Hyderabad → Vijayawada Express',
  busType: 'Volvo 9600 Multi-Axle Sleeper',
  statutoryBaseFareInr: 850,
  occupancySurgeSteps: [
    { minOccupancyPercent: 0, maxOccupancyPercent: 50, surgeMultiplier: 1.0, description: 'Base Fare Standard' },
    { minOccupancyPercent: 50, maxOccupancyPercent: 75, surgeMultiplier: 1.15, description: 'Moderate Demand (+15%)' },
    { minOccupancyPercent: 75, maxOccupancyPercent: 90, surgeMultiplier: 1.30, description: 'High Demand Surge (+30%)' },
    { minOccupancyPercent: 90, maxOccupancyPercent: 101, surgeMultiplier: 1.50, description: 'Peak Capacity Surge (+50%)' },
  ],
  weekendSurgeMultiplier: 1.20,
  nightDepartureMultiplier: 1.10,
  lastMinuteDistressDiscountPercent: 20,
  activeHolidays: DEFAULT_PEAK_HOLIDAYS,
};

export const YieldManagementView: React.FC = () => {
  const [rule, setRule] = useState<DynamicPricingRule>(DEFAULT_RULE);
  const [simOccupancy, setSimOccupancy] = useState(82);
  const [simDate, setSimDate] = useState('2026-11-08'); // Diwali date
  const [simTime, setSimTime] = useState('22:30');
  const [hoursToDeparture, setHoursToDeparture] = useState(14);

  const result = YieldManagementEngine.calculateDynamicPrice({
    rule,
    currentOccupancyPercent: simOccupancy,
    travelDate: simDate,
    departureTime: simTime,
    hoursUntilDeparture: hoursToDeparture,
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Dynamic Yield Management & Algorithmic Fare Surge Engine
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Automated seat occupancy curves, festival holiday multipliers, time-to-departure decay & revenue maximization
          </p>
        </div>

        <div className="px-3 py-1.5 rounded-xl bg-charcoal-950 border border-charcoal-700 text-xs font-mono text-emerald-400 font-bold">
          Corridor: {rule.corridorName}
        </div>
      </div>

      {/* Simulator Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Controls Column */}
        <div className="lg:col-span-2 p-5 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-4">
          <div className="flex items-center justify-between border-b border-charcoal-800 pb-2">
            <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono flex items-center space-x-1.5">
              <Sliders className="w-3.5 h-3.5" />
              <span>Interactive Yield Simulation Controls</span>
            </h3>
            <span className="text-xs font-mono text-charcoal-400">Real-time Response Curve</span>
          </div>

          {/* Occupancy Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-charcoal-300">Live Seat Occupancy Rate:</span>
              <strong className="text-gold-400 text-sm">{simOccupancy}% Booked</strong>
            </div>
            <input
              type="range"
              min={10}
              max={100}
              value={simOccupancy}
              onChange={(e) => setSimOccupancy(Number(e.target.value))}
              className="w-full accent-gold-500 bg-charcoal-800 h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-charcoal-500">
              <span>10% (Distress Zone)</span>
              <span>50% (Break-even)</span>
              <span>80% (Surge Tier)</span>
              <span>100% (Sold Out)</span>
            </div>
          </div>

          {/* Travel Date & Holiday Switcher */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div>
              <label className="block text-[11px] text-charcoal-400 mb-1 font-mono">Simulation Travel Date</label>
              <input
                type="date"
                value={simDate}
                onChange={(e) => setSimDate(e.target.value)}
                className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono focus:outline-none focus:border-gold-500"
              />
            </div>

            <div>
              <label className="block text-[11px] text-charcoal-400 mb-1 font-mono">Departure Time</label>
              <input
                type="time"
                value={simTime}
                onChange={(e) => setSimTime(e.target.value)}
                className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono focus:outline-none focus:border-gold-500"
              />
            </div>

            <div>
              <label className="block text-[11px] text-charcoal-400 mb-1 font-mono">Hours Until Departure</label>
              <input
                type="number"
                min={0}
                max={72}
                value={hoursToDeparture}
                onChange={(e) => setHoursToDeparture(Number(e.target.value))}
                className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono focus:outline-none focus:border-gold-500"
              />
            </div>
          </div>

          {/* Quick Festival Preset Buttons */}
          <div className="space-y-1.5 pt-2 border-t border-charcoal-850">
            <span className="text-[10px] uppercase font-mono text-charcoal-400 block">Quick Festival Rush Presets:</span>
            <div className="flex flex-wrap gap-1.5">
              {DEFAULT_PEAK_HOLIDAYS.map((h) => (
                <button
                  key={h.date}
                  type="button"
                  onClick={() => setSimDate(h.date)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition ${
                    simDate === h.date
                      ? 'bg-burgundy-800 text-ivory-100 border border-gold-400'
                      : 'bg-charcoal-900 text-charcoal-400 border border-charcoal-800 hover:text-ivory-100'
                  }`}
                >
                  {h.festivalName.split(' ')[0]} ({h.date})
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Fare Output Card */}
        <div className="p-5 rounded-xl bg-gradient-to-br from-charcoal-950 via-charcoal-950 to-burgundy-950/40 border border-gold-500/40 space-y-4">
          <div className="text-xs uppercase font-mono text-gold-400 font-bold tracking-wider">
            Optimized Dynamic Ticket Fare
          </div>

          <div className="text-center py-2 border-b border-charcoal-800">
            <div className="text-4xl font-black text-ivory-100 font-mono">
              ₹{result.finalDynamicFare.toLocaleString('en-IN')}
            </div>
            <div className="text-xs text-emerald-400 font-mono mt-1">
              Base Fare: ₹{result.baseFare} &bull; Surge: +{Math.round(((result.finalDynamicFare - result.baseFare) / result.baseFare) * 100)}%
            </div>
          </div>

          {/* Active Surge Breakdown */}
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-mono text-charcoal-400 block">Applied Algorithmic Factors:</span>
            {result.surgeFactorsApplied.length === 0 ? (
              <div className="text-xs text-charcoal-400 italic">No surge applied (standard base fare rate)</div>
            ) : (
              result.surgeFactorsApplied.map((factor, idx) => (
                <div key={idx} className="p-2 rounded bg-charcoal-900/80 border border-charcoal-800 text-xs font-mono text-ivory-200 flex items-center space-x-1.5">
                  <Sparkles className="w-3 h-3 text-gold-400 shrink-0" />
                  <span>{factor}</span>
                </div>
              ))
            )}
          </div>

          {/* Projected Trip Revenue */}
          <div className="pt-2 border-t border-charcoal-800 space-y-1 font-mono text-xs">
            <div className="flex justify-between text-charcoal-400">
              <span>Projected Trip Revenue:</span>
              <strong className="text-gold-400 text-sm">₹{result.projectedTripRevenue.toLocaleString('en-IN')}</strong>
            </div>
            <div className="text-[10px] text-charcoal-500">
              Based on {Math.round((simOccupancy / 100) * 40)} seats sold at dynamic rate
            </div>
          </div>
        </div>

      </div>

      {/* Competitor Benchmarking Matrix */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono flex items-center space-x-1.5">
          <DollarSign className="w-3.5 h-3.5" />
          <span>Interstate Competitor Rate Benchmarking (NH-65 Corridor)</span>
        </h3>

        <div className="overflow-x-auto rounded-xl border border-charcoal-800">
          <table className="min-w-full divide-y divide-charcoal-800 text-xs font-mono">
            <thead className="bg-charcoal-950 text-charcoal-400 uppercase text-[10px]">
              <tr>
                <th className="p-3 text-left">Operator</th>
                <th className="p-3 text-left">Coach Category</th>
                <th className="p-3 text-right">Standard Fare</th>
                <th className="p-3 text-right">Festival Surge Fare</th>
                <th className="p-3 text-center">GatiMarg Price Advantage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal-800 bg-charcoal-900/60">
              <tr className="bg-burgundy-950/30 font-bold">
                <td className="p-3 text-gold-400">GatiMarg Transways (Our Fleet)</td>
                <td className="p-3 text-ivory-100 font-sans">Volvo 9600 Multi-Axle Luxury Sleeper</td>
                <td className="p-3 text-right text-ivory-100">₹{result.baseFare}</td>
                <td className="p-3 text-right text-gold-400">₹{result.finalDynamicFare}</td>
                <td className="p-3 text-center text-emerald-400 font-sans">Algorithmic Best Value</td>
              </tr>
              <tr>
                <td className="p-3 text-ivory-200">Orange Tours & Travels</td>
                <td className="p-3 text-charcoal-300 font-sans">Scania Multi-Axle AC Sleeper</td>
                <td className="p-3 text-right text-charcoal-300">₹950</td>
                <td className="p-3 text-right text-amber-400">₹1,600</td>
                <td className="p-3 text-center text-charcoal-400">+₹150 to +₹250 higher</td>
              </tr>
              <tr>
                <td className="p-3 text-ivory-200">VRL Logistics Travel Division</td>
                <td className="p-3 text-charcoal-300 font-sans">I-Shift B11R Sleeper</td>
                <td className="p-3 text-right text-charcoal-300">₹920</td>
                <td className="p-3 text-right text-amber-400">₹1,550</td>
                <td className="p-3 text-center text-charcoal-400">+₹100 higher</td>
              </tr>
              <tr>
                <td className="p-3 text-ivory-200">TSRTC Garuda Plus</td>
                <td className="p-3 text-charcoal-300 font-sans">Volvo B9R Semi-Sleeper (State RTC)</td>
                <td className="p-3 text-right text-charcoal-300">₹680</td>
                <td className="p-3 text-right text-charcoal-300">₹1,020 (Fixed RTC Flexi)</td>
                <td className="p-3 text-center text-charcoal-400">Seater only (No sleeper berths)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
