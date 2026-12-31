import React, { useState } from 'react';
import {
  DriverEcoTripTelemetry,
  DepotFleetCarbonSummary,
  EcoDriveRating,
} from '../../types/ecoDriving';
import {
  INITIAL_ECO_TELEMETRY,
  INITIAL_DEPOT_CARBON_SUMMARY,
  EcoDrivingService,
} from '../../services/ecoDrivingService';
import {
  Leaf,
  Gauge,
  Award,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Flame,
  ShieldCheck,
  TrendingUp,
  DollarSign,
  Search,
} from 'lucide-react';

export const EcoDrivingTelematicsConsole: React.FC = () => {
  const [telemetryList, setTelemetryList] = useState<DriverEcoTripTelemetry[]>(INITIAL_ECO_TELEMETRY);
  const [carbonSummary] = useState<DepotFleetCarbonSummary>(INITIAL_DEPOT_CARBON_SUMMARY);
  const [activeTab, setActiveTab] = useState<'leaderboard' | 'esg_report'>('leaderboard');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTelemetry = telemetryList.filter((t) => {
    const q = searchQuery.toLowerCase();
    return (
      t.driverName.toLowerCase().includes(q) ||
      t.busVehicleNumber.toLowerCase().includes(q) ||
      t.tripCode.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Leaf className="w-5 h-5 text-emerald-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Eco-Drive Fuel Coaching Telematics & Green Carbon Credits
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            CAN-bus J1939 RPM sweet-spot coaching, aerodynamic fuel savings, CO2 abatement & driver green cash bonuses
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('leaderboard')}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'leaderboard'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Driver Eco Scorecard ({telemetryList.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('esg_report')}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'esg_report'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Fleet ESG Carbon Audit
          </button>
        </div>
      </div>

      {/* VIEW 1: Driver Eco Telemetry Matrix */}
      {activeTab === 'leaderboard' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Driver Name, Coach Number, Trip Code..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
            {filteredTelemetry.map((t) => (
              <div
                key={t.driverId}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-emerald-400">Score: {t.ecoScoreIndex} / 100</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">{t.driverName}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      Coach: {t.busVehicleNumber} &bull; {t.tripCode}
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    t.rating === 'PLATINUM_ECO_MASTER'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : t.rating === 'GOLD_EFFICIENT'
                      ? 'bg-amber-950 text-amber-400 border border-amber-800'
                      : 'bg-charcoal-800 text-charcoal-300'
                  }`}>
                    {t.rating.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1.5 text-[11px]">
                  <div className="flex justify-between text-charcoal-400">
                    <span>Average Fuel Mileage:</span>
                    <strong className="text-emerald-400 text-sm">{t.averageFuelEconomyKmpl} KM/L (Target: 4.20)</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Green RPM Band (1100-1500):</span>
                    <span className="text-ivory-100 font-bold">{t.greenRpmBandPercentage}%</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Retarder Coasting Usage:</span>
                    <span className="text-ivory-100">{t.retarderBrakeUsagePercentage}%</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Excessive Idling Halt:</span>
                    <span className={t.excessiveIdlingDurationMinutes > 10 ? 'text-amber-400 font-bold' : 'text-charcoal-300'}>
                      {t.excessiveIdlingDurationMinutes} Mins
                    </span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Harsh Braking/Acc Events:</span>
                    <span className="text-ivory-200">{t.harshBrakingIncidents + t.harshAccelerationIncidents} Recorded</span>
                  </div>
                  <div className="pt-1.5 border-t border-charcoal-800 flex justify-between text-emerald-400 font-bold">
                    <span>CO2 Abated This Trip:</span>
                    <span>+{t.co2AbatedKg} KG CO2</span>
                  </div>
                  <div className="flex justify-between text-gold-400 font-bold">
                    <span>Driver Green Cash Bonus:</span>
                    <span>₹{t.driverGreenBonusInr} Paid</span>
                  </div>
                </div>

                <div className="text-[10px] text-charcoal-500 pt-1">
                  Evaluated on CAN-bus: {t.evaluationTimestamp}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Fleet ESG Carbon Audit */}
      {activeTab === 'esg_report' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-1">
              <span className="text-[10px] text-charcoal-400 uppercase">Fleet Distance Tracked</span>
              <div className="text-xl font-bold text-ivory-100">{carbonSummary.totalFleetDistanceKm.toLocaleString()} KM</div>
              <span className="text-[10px] text-charcoal-500 font-sans">{carbonSummary.reportingPeriod}</span>
            </div>

            <div className="p-4 rounded-xl bg-charcoal-950 border border-emerald-800/60 space-y-1">
              <span className="text-[10px] text-emerald-400 uppercase">Diesel Fuel Saved</span>
              <div className="text-xl font-bold text-emerald-400">{carbonSummary.totalDieselSavedLitres.toLocaleString()} Litres</div>
              <span className="text-[10px] text-charcoal-400 font-sans">Over 4.2 km/L standard baseline</span>
            </div>

            <div className="p-4 rounded-xl bg-charcoal-950 border border-emerald-800/60 space-y-1">
              <span className="text-[10px] text-emerald-400 uppercase">Gross CO2 Avoided</span>
              <div className="text-xl font-bold text-emerald-400">{carbonSummary.totalCo2AvoidedTonnes} Metric Tonnes</div>
              <span className="text-[10px] text-charcoal-400 font-sans">BEE / VCS Verified Abatement</span>
            </div>

            <div className="p-4 rounded-xl bg-charcoal-950 border border-gold-500/30 space-y-1">
              <span className="text-[10px] text-gold-400 uppercase">Carbon Credits Value</span>
              <div className="text-xl font-bold text-gold-400">₹{carbonSummary.monetaryCarbonCreditValueInr.toLocaleString()}</div>
              <span className="text-[10px] text-charcoal-400 font-sans">{carbonSummary.totalCarbonCreditsIssued} Certified Credits</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-2">
            <h4 className="text-xs font-bold text-gold-400 uppercase font-mono">BEE Green Fleet Certification Details</h4>
            <p className="text-[11px] text-charcoal-300 font-sans">
              Under Bureau of Energy Efficiency (BEE) PAT Scheme guidelines, GatiMarg intercity coach operations have achieved a fleet-wide specific fuel consumption efficiency score of 4.62 km/L across the NH-65 corridor, offsetting over 12.9 tonnes of carbon dioxide in the current operating period.
            </p>
          </div>
        </div>
      )}

    </div>
  );
};
