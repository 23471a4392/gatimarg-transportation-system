import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { DriverSafetyScorecard as IDriverSafetyScorecard, DrivingBehaviorIncident, PreTripBreathalyzerLog } from '../../types/safety';
import { DriverSafetyEngine } from '../../services/safetyService';
import { 
  ShieldCheck, 
  Award, 
  AlertTriangle, 
  CheckCircle2, 
  UserCheck, 
  Activity, 
  Zap, 
  Clock, 
  Search,
  Filter,
  Camera,
  XCircle,
  TrendingUp
} from 'lucide-react';

const INITIAL_SCORECARDS: IDriverSafetyScorecard[] = [
  {
    driverId: 'usr-driver-1',
    driverName: 'Ramesh Kumar (Captain)',
    badgeNumber: 'TS-COMM-CAP-4412',
    totalInterstateKm: 14850,
    overallSafetyScore: 98.2,
    harshBrakingCount: 1,
    rapidAccelerationCount: 0,
    speedBreachCount: 0,
    corneringExcessCount: 1,
    fuelEfficiencyKmpl: 4.1,
    zeroDefectTripsCount: 42,
    monthlySafetyBonusEligible: true,
    bonusAmountInr: 5000,
  },
  {
    driverId: 'usr-driver-2',
    driverName: 'Mohd. Shabbir (Senior Captain)',
    badgeNumber: 'TS-COMM-CAP-3904',
    totalInterstateKm: 18200,
    overallSafetyScore: 96.5,
    harshBrakingCount: 2,
    rapidAccelerationCount: 1,
    speedBreachCount: 0,
    corneringExcessCount: 1,
    fuelEfficiencyKmpl: 3.95,
    zeroDefectTripsCount: 48,
    monthlySafetyBonusEligible: true,
    bonusAmountInr: 5000,
  },
  {
    driverId: 'usr-driver-3',
    driverName: 'G. Srinivas Rao',
    badgeNumber: 'TS-COMM-CAP-5011',
    totalInterstateKm: 9800,
    overallSafetyScore: 88.4,
    harshBrakingCount: 5,
    rapidAccelerationCount: 3,
    speedBreachCount: 1,
    corneringExcessCount: 2,
    fuelEfficiencyKmpl: 3.65,
    zeroDefectTripsCount: 24,
    monthlySafetyBonusEligible: true,
    bonusAmountInr: 3000,
  },
];

const INITIAL_INCIDENTS: DrivingBehaviorIncident[] = [
  {
    id: 'inc-1',
    timestamp: '2026-09-02T23:42:00Z',
    driverId: 'usr-driver-3',
    driverName: 'G. Srinivas Rao',
    busNumber: 'TS 07 UC 1122',
    tripCode: 'TRIP-HYD-VJA-004',
    incidentType: 'harsh_braking',
    speedKmph: 78,
    speedLimitKmph: 85,
    gForceRecorded: -4.2,
    landmark: 'NH-65 Panthangi Toll Approach (Km 54)',
    severity: 'moderate',
    reviewedBySafetyOfficer: true,
  },
  {
    id: 'inc-2',
    timestamp: '2026-09-02T01:15:00Z',
    driverId: 'usr-driver-1',
    driverName: 'Ramesh Kumar (Captain)',
    busNumber: 'TS 09 UA 7788',
    tripCode: 'TRIP-HYD-VJA-001',
    incidentType: 'cornering_g_force_excess',
    speedKmph: 62,
    speedLimitKmph: 60,
    gForceRecorded: 2.8,
    landmark: 'Choutuppal Bypass Flyover Curve',
    severity: 'minor',
    reviewedBySafetyOfficer: true,
  },
];

export const DriverSafetyScorecard: React.FC = () => {
  const { buses } = useStore();
  const [scorecards, setScorecards] = useState<IDriverSafetyScorecard[]>(INITIAL_SCORECARDS);
  const [incidents, setIncidents] = useState<DrivingBehaviorIncident[]>(INITIAL_INCIDENTS);
  const [activeTab, setActiveTab] = useState<'leaderboard' | 'breathalyzer' | 'incidents'>('leaderboard');

  // Breathalyzer Screening State
  const [testedDriver, setTestedDriver] = useState('Ramesh Kumar (Captain)');
  const [testedBus, setTestedBus] = useState('TS 09 UA 7788');
  const [bacReading, setBacReading] = useState('0.00');
  const [faceMatch, setFaceMatch] = useState(98.5);
  const [screeningSuccess, setScreeningSuccess] = useState<PreTripBreathalyzerLog | null>(null);

  const handleRunBreathalyzer = (e: React.FormEvent) => {
    e.preventDefault();
    const bacNum = parseFloat(bacReading) || 0.0;
    const audit = DriverSafetyEngine.evaluateBreathalyzer(bacNum, faceMatch);

    const log: PreTripBreathalyzerLog = {
      id: `bac-${Date.now()}`,
      testTimestamp: new Date().toISOString(),
      driverId: 'usr-driver-1',
      driverName: testedDriver,
      busNumber: testedBus,
      deviceSerialNumber: 'DRAGER-ALCO-7510-IND-8821',
      bacReadingMgPer100Ml: bacNum,
      faceVerificationMatchPercent: faceMatch,
      testResult: audit.result,
      gatePassAuthorized: audit.passed,
      supervisorName: 'K. Venkatesh (Depot Dispatch Supervisor)',
      deviceCalibrationExpiry: '2027-01-15',
    };

    setScreeningSuccess(log);
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-5 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Commercial Driver Telematics, ADAS Safety & Alcohol BAC Screening
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Motor Vehicles Act Section 185 compliance, zero-tolerance pre-trip breathalyzer audit & safe driver incentive ledger
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('leaderboard'); setScreeningSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'leaderboard'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Captains Safety Leaderboard
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('breathalyzer'); setScreeningSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1.5 ${
              activeTab === 'breathalyzer'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Activity className="w-3.5 h-3.5 text-gold-400" />
            <span>Pre-Trip Breathalyzer Gate Pass</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('incidents'); setScreeningSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'incidents'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            ADAS Sensor Alerts ({incidents.length})
          </button>
        </div>
      </div>

      {/* TAB 1: Captains Safety Leaderboard */}
      {activeTab === 'leaderboard' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {scorecards.map((sc, idx) => (
              <div
                key={sc.driverId}
                className="p-5 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="w-5 h-5 rounded-full bg-gold-500 text-charcoal-950 font-black text-xs flex items-center justify-center font-mono">
                        {idx + 1}
                      </span>
                      <h4 className="text-sm font-bold text-ivory-100">{sc.driverName}</h4>
                    </div>
                    <div className="text-[10px] text-charcoal-400 font-mono mt-0.5">
                      Badge: {sc.badgeNumber} &bull; {sc.totalInterstateKm.toLocaleString('en-IN')} km driven
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-xl font-black text-gold-400 font-mono">{sc.overallSafetyScore}</div>
                    <div className="text-[10px] text-emerald-400 font-mono">Safety Score</div>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="grid grid-cols-3 gap-2 p-2.5 rounded-lg bg-charcoal-900 border border-charcoal-800 text-xs font-mono">
                  <div>
                    <span className="text-[10px] text-charcoal-500 block">Harsh Brakes</span>
                    <span className="font-bold text-ivory-100">{sc.harshBrakingCount}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-charcoal-500 block">Speed Breaches</span>
                    <span className={`font-bold ${sc.speedBreachCount === 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {sc.speedBreachCount}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-charcoal-500 block">Fuel Mileage</span>
                    <span className="font-bold text-ivory-100">{sc.fuelEfficiencyKmpl} km/L</span>
                  </div>
                </div>

                {/* Monthly Safety Bonus Strip */}
                <div className="flex items-center justify-between pt-2 border-t border-charcoal-850 text-xs font-mono">
                  <span className="text-charcoal-400">Monthly Safety Bonus:</span>
                  {sc.monthlySafetyBonusEligible ? (
                    <span className="text-emerald-400 font-bold flex items-center space-x-1">
                      <Award className="w-3.5 h-3.5" />
                      <span>Eligible (+₹{sc.bonusAmountInr.toLocaleString('en-IN')})</span>
                    </span>
                  ) : (
                    <span className="text-charcoal-500">Ineligible</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: Pre-Trip Breathalyzer Gate Pass Desk */}
      {activeTab === 'breathalyzer' && (
        <form onSubmit={handleRunBreathalyzer} className="space-y-4">
          {screeningSuccess && (
            <div className={`p-4 rounded-xl border text-xs space-y-2 animate-in zoom-in-95 ${
              screeningSuccess.gatePassAuthorized
                ? 'bg-emerald-950 border-emerald-700 text-emerald-300'
                : 'bg-red-950 border-red-700 text-red-200'
            }`}>
              <div className="flex items-center space-x-2 font-bold text-sm">
                {screeningSuccess.gatePassAuthorized ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span>BREATHALYZER AUDIT PASSED: 0.00 BAC (ZERO ALCOHOL)</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-red-400" />
                    <span>BREATHALYZER AUDIT FAILED — GATE PASS REFUSED</span>
                  </>
                )}
              </div>
              <p>
                Driver: <strong>{screeningSuccess.driverName}</strong> &bull; Bus: <strong>{screeningSuccess.busNumber}</strong> &bull; Device: {screeningSuccess.deviceSerialNumber} &bull; Biometric Facial Match: <strong>{screeningSuccess.faceVerificationMatchPercent}%</strong>.
              </p>
              <div className="text-[11px] font-mono pt-1 border-t border-emerald-800">
                Authorized Gate Pass Reference: {screeningSuccess.gatePassAuthorized ? `GATE-AUTH-${screeningSuccess.id}` : 'BLOCKED UNDER SECTION 185'}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Driver & Vehicle Assignment
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Select Reporting Driver</label>
                <input
                  type="text"
                  value={testedDriver}
                  onChange={(e) => setTestedDriver(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Assigned Commercial Bus</label>
                <input
                  type="text"
                  value={testedBus}
                  onChange={(e) => setTestedBus(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono focus:outline-none focus:border-gold-500"
                />
              </div>

              <div className="p-3 rounded-lg bg-charcoal-900 border border-charcoal-800 text-[11px] font-mono text-charcoal-400">
                Connected Hardware: <strong>Dräger Alcotest 7510 Fuel-Cell Sensor</strong> &bull; Calibrated: OK &bull; Pre-test Purge: Complete
              </div>
            </div>

            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Biometric Face Verification & Sensor Readings
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">
                  Recorded BAC (Blood Alcohol Concentration mg/100ml)
                </label>
                <input
                  type="text"
                  value={bacReading}
                  onChange={(e) => setBacReading(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono font-bold"
                />
                <span className="text-[10px] text-charcoal-500 font-mono mt-0.5 block">
                  Commercial limit is strictly 0.00 mg/100ml. Any value &gt; 0 triggers immediate de-rostering.
                </span>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">
                  Biometric Optical Facial Match (% Confidence)
                </label>
                <input
                  type="number"
                  min={80}
                  max={100}
                  value={faceMatch}
                  onChange={(e) => setFaceMatch(Number(e.target.value))}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-2"
            >
              <Activity className="w-4 h-4 text-gold-400" />
              <span>Record Breathalyzer Test & Print Gate Pass</span>
            </button>
          </div>
        </form>
      )}

      {/* TAB 3: ADAS Telematics Alerts */}
      {activeTab === 'incidents' && (
        <div className="space-y-3">
          {incidents.map((inc) => (
            <div
              key={inc.id}
              className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-2 text-xs font-mono"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-gold-400 uppercase">{inc.incidentType.replace(/_/g, ' ')}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-charcoal-900 text-ivory-200">
                    {inc.busNumber}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    inc.severity === 'critical' ? 'bg-red-950 text-red-400' : 'bg-amber-950 text-amber-400'
                  }`}>
                    {inc.severity}
                  </span>
                </div>

                <span className="text-[10px] text-charcoal-500">
                  {new Date(inc.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between text-charcoal-300 gap-2">
                <div>Captain: <strong className="text-ivory-100 font-sans">{inc.driverName}</strong></div>
                <div>Speed: <strong className="text-gold-400">{inc.speedKmph} km/h</strong> (Limit: {inc.speedLimitKmph} km/h)</div>
                <div>G-Force: <strong className="text-ivory-100">{inc.gForceRecorded} G</strong></div>
              </div>

              <div className="text-[11px] text-charcoal-400 border-t border-charcoal-850 pt-1.5 flex items-center justify-between">
                <span>Location: {inc.landmark}</span>
                <span className="text-emerald-400">✓ Safety Officer Reviewed</span>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
