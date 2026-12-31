import React from 'react';
import { useStore } from '../../hooks/useStore';
import { 
  TrendingUp, 
  Award, 
  Bus, 
  Users, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  MapPin,
  ShieldCheck,
  Zap
} from 'lucide-react';

export const ExecutiveBIView: React.FC = () => {
  const { buses, trips, bookings } = useStore();

  const confirmedBookings = bookings.filter((b) => b.bookingStatus === 'confirmed');
  const grossSales = confirmedBookings.reduce((sum, b) => sum + b.fareBreakdown.totalAmount, 0);
  const totalFleetActive = buses.filter((b) => b.status === 'active').length;
  const fleetAvailabilityRate = Math.round((totalFleetActive / Math.max(1, buses.length)) * 100);

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Executive Business Intelligence & Fleet Unit Economics
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Enterprise metrics: Revenue per Available Seat-Km (RASK), Fleet Availability & CSAT
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="px-3 py-1 rounded-xl bg-gold-950 text-gold-300 border border-gold-700 text-xs font-mono font-bold">
            FY 2026-27 Interstate Network
          </span>
        </div>
      </div>

      {/* Top 4 KPI Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-1">
          <div className="text-[10px] uppercase font-mono text-charcoal-400">Total Ticket Collections</div>
          <div className="text-2xl font-black text-gold-400 font-mono">
            ₹{grossSales.toLocaleString('en-IN')}
          </div>
          <div className="text-[10px] text-emerald-400 font-mono">+18.4% vs last month</div>
        </div>

        <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-1">
          <div className="text-[10px] uppercase font-mono text-charcoal-400">Fleet Availability %</div>
          <div className="text-2xl font-black text-emerald-400 font-mono">
            {fleetAvailabilityRate}%
          </div>
          <div className="text-[10px] text-charcoal-400 font-mono">{totalFleetActive} of {buses.length} buses operational</div>
        </div>

        <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-1">
          <div className="text-[10px] uppercase font-mono text-charcoal-400">RASK Unit Spread</div>
          <div className="text-2xl font-black text-ivory-100 font-mono">
            ₹4.38 <span className="text-xs font-normal text-charcoal-400">/ seat-km</span>
          </div>
          <div className="text-[10px] text-emerald-400 font-mono">CASK: ₹1.12 &bull; Spread: +₹3.26</div>
        </div>

        <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-1">
          <div className="text-[10px] uppercase font-mono text-charcoal-400">On-Time Performance</div>
          <div className="text-2xl font-black text-gold-400 font-mono">
            94.2%
          </div>
          <div className="text-[10px] text-charcoal-400 font-mono">AIS-018 Telematics verified</div>
        </div>
      </div>

      {/* Corridor Profitability Heatmap Matrix */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono flex items-center space-x-1.5">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Interstate Corridor Route Profitability & Occupancy Ranking</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-ivory-100">NH-65: Hyderabad → Vijayawada Express</h4>
                <div className="text-[10px] text-charcoal-400 font-mono">274 km &bull; 14 Trips/day &bull; Multi-Axle Sleeper</div>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-mono font-bold">
                88.9% Occupancy
              </span>
            </div>

            <div className="space-y-1.5 text-xs font-mono">
              <div className="flex justify-between text-charcoal-300">
                <span>Daily Gross Run:</span>
                <span className="text-ivory-100 font-bold">₹1,82,400</span>
              </div>
              <div className="flex justify-between text-charcoal-300">
                <span>Fuel & Toll Operating Cost:</span>
                <span className="text-charcoal-400">₹42,800 (23.4%)</span>
              </div>
              <div className="flex justify-between text-emerald-400 font-bold pt-1 border-t border-charcoal-800">
                <span>Net Daily Route Contribution:</span>
                <span>+₹1,39,600 (76.5% Margin)</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-ivory-100">NH-44: Hyderabad → Bengaluru Grand Trunk</h4>
                <div className="text-[10px] text-charcoal-400 font-mono">568 km &bull; 18 Trips/day &bull; Volvo 9600 Multi-Axle</div>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-mono font-bold">
                92.4% Occupancy
              </span>
            </div>

            <div className="space-y-1.5 text-xs font-mono">
              <div className="flex justify-between text-charcoal-300">
                <span>Daily Gross Run:</span>
                <span className="text-ivory-100 font-bold">₹3,42,800</span>
              </div>
              <div className="flex justify-between text-charcoal-300">
                <span>Fuel & Toll Operating Cost:</span>
                <span className="text-charcoal-400">₹98,400 (28.7%)</span>
              </div>
              <div className="flex justify-between text-emerald-400 font-bold pt-1 border-t border-charcoal-800">
                <span>Net Daily Route Contribution:</span>
                <span>+₹2,44,400 (71.3% Margin)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
