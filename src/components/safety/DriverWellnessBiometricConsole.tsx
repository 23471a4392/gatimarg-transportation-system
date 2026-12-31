import React, { useState } from 'react';
import {
  DriverBiometricKioskSession,
  DriverBiometricVitals,
  DriverCircadianFitnessStatus,
} from '../../types/driverWellnessBio';
import {
  INITIAL_KIOSK_SESSIONS,
  DriverWellnessBioService,
} from '../../services/driverWellnessBioService';
import {
  Heart,
  Moon,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Search,
  UserCheck,
  ShieldCheck,
  UserX,
  Gauge,
  Clock,
} from 'lucide-react';

export const DriverWellnessBiometricConsole: React.FC = () => {
  const [sessions, setSessions] = useState<DriverBiometricKioskSession[]>(INITIAL_KIOSK_SESSIONS);
  const [activeTab, setActiveTab] = useState<'sessions' | 'new_checkin'>('sessions');
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [driverName, setDriverName] = useState('M. Chenna Kesavulu');
  const [badge, setBadge] = useState('EMP-CAP-881');
  const [tripCode, setTripCode] = useState('HYD-VJA-EXP-05');
  const [kioskLocation, setKioskLocation] = useState('Hyderabad MGBS Crew Wellness Kiosk 1');
  const [sleepHours, setSleepHours] = useState(7.5);
  const [hrv, setHrv] = useState(58);
  const [heartRate, setHeartRate] = useState(72);
  const [systolic, setSystolic] = useState(124);
  const [diastolic, setDiastolic] = useState(80);
  const [spo2, setSpo2] = useState(99);
  const [notes, setNotes] = useState('Driver reports sound restorative sleep. Normal autonomic vagal tone. Cleared.');
  const [createdSession, setCreatedSession] = useState<DriverBiometricKioskSession | null>(null);

  const fitness = DriverWellnessBioService.evaluateFitness(
    Number(sleepHours),
    Number(hrv),
    Number(heartRate),
    Number(systolic)
  );

  const handleCreateSession = (e: React.FormEvent) => {
    e.preventDefault();
    const sessId = `BIO-KSK-2026-08${Math.floor(20 + Math.random() * 80)}`;
    const hash = `SHA256-${fitness === 'FIT_FOR_HIGHWAY_DISPATCH' ? 'AUTH' : 'DENY'}-${Math.floor(10000000 + Math.random() * 90000000)}`;

    const newSess: DriverBiometricKioskSession = {
      sessionId: sessId,
      driverId: `drv-${Date.now()}`,
      driverName,
      employeeBadgeNumber: badge,
      assignedTripCode: tripCode,
      depotKioskLocation: kioskLocation,
      vitals: {
        restingHeartRateBpm: Number(heartRate),
        heartRateVariabilityHrvMs: Number(hrv),
        sleepDurationHoursLast24h: Number(sleepHours),
        systolicBp: Number(systolic),
        diastolicBp: Number(diastolic),
        spo2OxygenPercent: Number(spo2),
        bodyTemperatureCelsius: 36.5,
      },
      fitnessStatus: fitness,
      medicalOfficerNotes: notes,
      reliefCaptainAssigned: fitness === 'HIGH_FATIGUE_DUTY_DISQUALIFIED' ? 'Standby Pilot 01' : undefined,
      gatePassAuthorizationHash: hash,
      sessionTimestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
    };

    setSessions([newSess, ...sessions]);
    setCreatedSession(newSess);
  };

  const filteredSessions = sessions.filter((s) => {
    const q = searchQuery.toLowerCase();
    return (
      s.sessionId.toLowerCase().includes(q) ||
      s.driverName.toLowerCase().includes(q) ||
      s.employeeBadgeNumber.toLowerCase().includes(q) ||
      s.assignedTripCode.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Heart className="w-5 h-5 text-red-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Driver Biometric Wellness Sleep Kiosk, Resting Heart Rate & HRV Autonomic Audit
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Circadian 7-hour sleep verification, Heart-Rate Variability (HRV ms) stress scoring & biometric gate clearance
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('sessions'); setCreatedSession(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'sessions'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Kiosk Sessions ({sessions.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_checkin'); setCreatedSession(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_checkin'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Conduct Pre-Trip Biometric Audit</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Sessions Registry */}
      {activeTab === 'sessions' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Session ID, Driver Name, Badge #, Trip..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            {filteredSessions.map((sess) => (
              <div
                key={sess.sessionId}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{sess.sessionId}</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">{sess.driverName} ({sess.employeeBadgeNumber})</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      Assigned: <strong className="text-ivory-200">{sess.assignedTripCode}</strong> &bull; {sess.depotKioskLocation}
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    sess.fitnessStatus === 'FIT_FOR_HIGHWAY_DISPATCH'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : 'bg-red-950 text-red-400 border border-red-800 animate-pulse'
                  }`}>
                    {sess.fitnessStatus.replace(/_/g, ' ')}
                  </span>
                </div>

                {/* Vitals Grid */}
                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-2">
                  <div className="grid grid-cols-4 gap-2 text-center text-[10px]">
                    <div className="p-1.5 rounded bg-charcoal-950 border border-charcoal-850">
                      <span className="text-charcoal-400 block text-[9px]">Sleep</span>
                      <strong className={sess.vitals.sleepDurationHoursLast24h < 6.0 ? 'text-red-400 font-bold' : 'text-emerald-400'}>
                        {sess.vitals.sleepDurationHoursLast24h}h
                      </strong>
                    </div>
                    <div className="p-1.5 rounded bg-charcoal-950 border border-charcoal-850">
                      <span className="text-charcoal-400 block text-[9px]">HRV (ms)</span>
                      <strong className={sess.vitals.heartRateVariabilityHrvMs < 35 ? 'text-red-400 font-bold' : 'text-ivory-100'}>
                        {sess.vitals.heartRateVariabilityHrvMs} ms
                      </strong>
                    </div>
                    <div className="p-1.5 rounded bg-charcoal-950 border border-charcoal-850">
                      <span className="text-charcoal-400 block text-[9px]">Resting HR</span>
                      <strong className="text-ivory-100">{sess.vitals.restingHeartRateBpm} BPM</strong>
                    </div>
                    <div className="p-1.5 rounded bg-charcoal-950 border border-charcoal-850">
                      <span className="text-charcoal-400 block text-[9px]">BP</span>
                      <strong className="text-ivory-100">{sess.vitals.systolicBp}/{sess.vitals.diastolicBp}</strong>
                    </div>
                  </div>

                  <p className="text-[11px] text-charcoal-300 font-sans pt-1">
                    <strong className="text-ivory-100">Medical Notes: </strong>{sess.medicalOfficerNotes}
                  </p>

                  {sess.reliefCaptainAssigned && (
                    <div className="text-[10px] text-amber-400 font-bold pt-1 border-t border-charcoal-850">
                      &bull; Relief Captain Replaced: {sess.reliefCaptainAssigned}
                    </div>
                  )}

                  <div className="text-[9px] text-charcoal-500 pt-1 flex justify-between border-t border-charcoal-850">
                    <span>Gate Pass Hash: {sess.gatePassAuthorizationHash}</span>
                    <span>{sess.sessionTimestamp}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Conduct Check-In Form */}
      {activeTab === 'new_checkin' && (
        <form onSubmit={handleCreateSession} className="space-y-6">
          {createdSession && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>KIOSK CHECK-IN RECORDED: {createdSession.sessionId}</span>
              </div>
              <p>
                Driver {createdSession.driverName} evaluated. Sleep: {createdSession.vitals.sleepDurationHoursLast24h}h, HRV: {createdSession.vitals.heartRateVariabilityHrvMs} ms. Fitness Status: {createdSession.fitnessStatus}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Driver Credential & Duty Sector
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Driver Name</label>
                <input
                  type="text"
                  value={driverName}
                  onChange={(e) => setDriverName(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Badge Number</label>
                  <input
                    type="text"
                    value={badge}
                    onChange={(e) => setBadge(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Assigned Trip</label>
                  <input
                    type="text"
                    value={tripCode}
                    onChange={(e) => setTripCode(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Kiosk Location</label>
                <select
                  value={kioskLocation}
                  onChange={(e) => setKioskLocation(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="Hyderabad MGBS Crew Wellness Kiosk 1">Hyderabad MGBS Crew Wellness Kiosk 1</option>
                  <option value="Hyderabad MGBS Crew Wellness Kiosk 2">Hyderabad MGBS Crew Wellness Kiosk 2</option>
                  <option value="Vijayawada PNBS Driver Rest Dorm Kiosk">Vijayawada PNBS Driver Rest Dorm Kiosk</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Medical Officer Notes</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 font-sans"
                />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Circadian & Biometric Measurements
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Sleep Duration (Hours)</label>
                  <input
                    type="number"
                    step={0.1}
                    value={sleepHours}
                    onChange={(e) => setSleepHours(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-emerald-400 font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">HRV SDNN (ms)</label>
                  <input
                    type="number"
                    value={hrv}
                    onChange={(e) => setHrv(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Resting Heart Rate (BPM)</label>
                  <input
                    type="number"
                    value={heartRate}
                    onChange={(e) => setHeartRate(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Systolic BP</label>
                  <input
                    type="number"
                    value={systolic}
                    onChange={(e) => setSystolic(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 flex justify-between items-center">
                <span className="text-charcoal-400">Circadian Fitness Assessment:</span>
                <strong className={fitness === 'FIT_FOR_HIGHWAY_DISPATCH' ? 'text-emerald-400' : 'text-red-400'}>
                  {fitness.replace(/_/g, ' ')}
                </strong>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
              >
                <ShieldCheck className="w-4 h-4 text-gold-400" />
                <span>Verify Biometrics & Issue Digital Gate Pass</span>
              </button>
            </div>
          </div>
        </form>
      )}

    </div>
  );
};
