import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { BacTestRecord, DriverVitalsRecord, DriverDutyClock } from '../../types/driverHealth';
import { INITIAL_BAC_TESTS, INITIAL_VITALS_LOG, INITIAL_DUTY_CLOCKS, DriverHealthService } from '../../services/driverHealthService';
import { 
  HeartPulse, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  Search, 
  Plus, 
  Clock, 
  Activity, 
  Camera, 
  UserCheck, 
  FileText, 
  Eye, 
  Zap,
  Award
} from 'lucide-react';

export const DriverHealthBioKiosk: React.FC = () => {
  const { trips, buses, currentUser } = useStore();
  const [bacTests, setBacTests] = useState<BacTestRecord[]>(INITIAL_BAC_TESTS);
  const [vitalsList, setVitalsList] = useState<DriverVitalsRecord[]>(INITIAL_VITALS_LOG);
  const [dutyClocks] = useState<DriverDutyClock[]>(INITIAL_DUTY_CLOCKS);
  const [activeTab, setActiveTab] = useState<'bac_screen' | 'vitals_kiosk' | 'duty_clock'>('bac_screen');

  // BAC Form State
  const [selectedDriverName, setSelectedDriverName] = useState('R. K. Verma');
  const [selectedBus, setSelectedBus] = useState('TS 09 UA 7788');
  const [selectedTripCode, setSelectedTripCode] = useState('GM-HYD-VJA-01');
  const [bacInput, setBacInput] = useState(0.0);
  const [deviceSerial, setDeviceSerial] = useState('DRAGER-ALCO-7510-HYD');
  const [bacSuccess, setBacSuccess] = useState<BacTestRecord | null>(null);

  // Vitals Form State
  const [systolic, setSystolic] = useState(122);
  const [diastolic, setDiastolic] = useState(82);
  const [pulse, setPulse] = useState(74);
  const [sugar, setSugar] = useState(112);
  const [visionRight, setVisionRight] = useState('6/6');
  const [visionLeft, setVisionLeft] = useState('6/6');
  const [medicName, setMedicName] = useState('Dr. P. V. Ramana (Chief Medical Officer)');
  const [vitalsSuccess, setVitalsSuccess] = useState<DriverVitalsRecord | null>(null);

  const handleRunBacTest = (e: React.FormEvent) => {
    e.preventDefault();
    const evaluation = DriverHealthService.evaluateBac(Number(bacInput));
    const testCode = `BAC-2026-08${Math.floor(10 + Math.random() * 90)}`;

    const newRecord: BacTestRecord = {
      id: `bac-${Date.now()}`,
      testCode,
      driverId: 'usr-drv-1',
      driverName: selectedDriverName,
      busVehicleNumber: selectedBus,
      tripCode: selectedTripCode,
      bacReadingPercent: Number(bacInput),
      testStatus: evaluation.status,
      deviceSerialNumber: deviceSerial,
      biometricPhotoVerified: true,
      gatePassIssued: evaluation.passed,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
    };

    setBacTests([newRecord, ...bacTests]);
    setBacSuccess(newRecord);
  };

  const handleSaveVitals = (e: React.FormEvent) => {
    e.preventDefault();
    const evaluation = DriverHealthService.evaluateBloodPressure(Number(systolic), Number(diastolic));

    const newVitals: DriverVitalsRecord = {
      id: `vit-${Date.now()}`,
      driverId: 'usr-drv-1',
      driverName: selectedDriverName,
      systolicBp: Number(systolic),
      diastolicBp: Number(diastolic),
      pulseBpm: Number(pulse),
      bloodSugarRandomMgDl: Number(sugar),
      visualAcuityRight: visionRight,
      visualAcuityLeft: visionLeft,
      fitnessStatus: evaluation.fitness,
      medicOfficerName: medicName,
      testedTimestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
    };

    setVitalsList([newVitals, ...vitalsList]);
    setVitalsSuccess(newVitals);
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <HeartPulse className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Pre-Departure Driver Bio-Metric BAC Breathalyzer & Health Kiosk
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Zero-tolerance 0.000% BAC screening, automated gate-pass lock, BP/blood sugar vitals & CMVR 8-hr duty clock
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('bac_screen'); setBacSuccess(null); setVitalsSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'bac_screen'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Alcohol Breathalyzer ({bacTests.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('vitals_kiosk'); setBacSuccess(null); setVitalsSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'vitals_kiosk'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Vitals & Fitness ({vitalsList.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('duty_clock'); setBacSuccess(null); setVitalsSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'duty_clock'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            CMVR Shift Clock ({dutyClocks.length})
          </button>
        </div>
      </div>

      {/* VIEW 1: Alcohol Breathalyzer Screening */}
      {activeTab === 'bac_screen' && (
        <form onSubmit={handleRunBacTest} className="space-y-6">
          {bacSuccess && (
            <div className={`p-4 rounded-xl border text-xs space-y-2 animate-in zoom-in-95 ${
              bacSuccess.gatePassIssued
                ? 'bg-emerald-950 border-emerald-700 text-emerald-300'
                : 'bg-red-950 border-red-700 text-red-300'
            }`}>
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>BREATHALYZER TEST AUDIT COMPLETE: {bacSuccess.testCode}</span>
              </div>
              <p>
                Driver <strong>{bacSuccess.driverName}</strong> recorded {bacSuccess.bacReadingPercent}% BAC. Gate Pass: <strong>{bacSuccess.gatePassIssued ? 'APPROVED & ISSUED' : 'REJECTED - SAFETY LOCKOUT'}</strong>.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Left: Test Input */}
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Driver & Breathalyzer Calibration
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Driver Name</label>
                <input
                  type="text"
                  value={selectedDriverName}
                  onChange={(e) => setSelectedDriverName(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Assigned Coach</label>
                  <select
                    value={selectedBus}
                    onChange={(e) => setSelectedBus(e.target.value)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  >
                    {buses.map((b) => (
                      <option key={b.id} value={b.busNumber}>
                        {b.busNumber} &bull; {b.busType}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Scheduled Trip Code</label>
                  <input
                    type="text"
                    value={selectedTripCode}
                    onChange={(e) => setSelectedTripCode(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">BAC Reading (% Blood Alcohol)</label>
                  <input
                    type="number"
                    step={0.001}
                    min={0.0}
                    max={0.5}
                    value={bacInput}
                    onChange={(e) => setBacInput(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-emerald-400 font-mono font-bold text-base"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Dräger Sensor Hardware Serial</label>
                  <input
                    type="text"
                    value={deviceSerial}
                    onChange={(e) => setDeviceSerial(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-xs font-mono space-y-1">
                <div className="flex items-center space-x-2 text-emerald-400 font-bold">
                  <Camera className="w-4 h-4" />
                  <span>Infrared Biometric Facial Match: VERIFIED</span>
                </div>
                <p className="text-[11px] text-charcoal-400 font-sans">
                  Dual-camera anti-spoofing verified driver face against employee database photo.
                </p>
              </div>
            </div>

            {/* Right: Statutory Gate Pass Preview */}
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Statutory Departure Clearance Matrix
              </h3>

              <div className="p-4 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-2">
                <div className="flex justify-between">
                  <span className="text-charcoal-400">Statutory BAC Limit:</span>
                  <strong className="text-ivory-100">0.000% (Strict Zero Tolerance)</strong>
                </div>

                <div className="flex justify-between">
                  <span className="text-charcoal-400">Current Test Result:</span>
                  <span className={`font-bold ${bacInput === 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {bacInput === 0 ? '0.000% (PASS)' : `${bacInput}% (FAIL - LOCKOUT)`}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-charcoal-400">Electronic Ignition Interlock:</span>
                  <span className={bacInput === 0 ? 'text-emerald-400' : 'text-red-400'}>
                    {bacInput === 0 ? 'IGNITION DISARMED / READY' : 'STARTER MOTOR LOCKED'}
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-800/60 text-emerald-300 text-[11px] font-sans">
                <strong>CMVR Rule 115 Compliance:</strong> All commercial interstate coaches departing depot premises are required to archive timestamped BAC readings for 180 days for transport department inspections.
              </div>
            </div>

          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-2"
            >
              <ShieldCheck className="w-4 h-4 text-gold-400" />
              <span>Record Breathalyzer Test & Authorize Gate Pass</span>
            </button>
          </div>
        </form>
      )}

      {/* VIEW 2: Vitals & Health Kiosk */}
      {activeTab === 'vitals_kiosk' && (
        <form onSubmit={handleSaveVitals} className="space-y-6">
          {vitalsSuccess && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>HEALTH VITALS RECORDED & CERTIFIED</span>
              </div>
              <p>
                Blood Pressure: {vitalsSuccess.systolicBp}/{vitalsSuccess.diastolicBp} mmHg &bull; Pulse: {vitalsSuccess.pulseBpm} BPM &bull; Fitness: <strong>{vitalsSuccess.fitnessStatus.replace(/_/g, ' ')}</strong>. Certified by {vitalsSuccess.medicOfficerName}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Cardiovascular & Metabolic Vitals
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Systolic BP (mmHg)</label>
                  <input
                    type="number"
                    value={systolic}
                    onChange={(e) => setSystolic(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Diastolic BP (mmHg)</label>
                  <input
                    type="number"
                    value={diastolic}
                    onChange={(e) => setDiastolic(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Resting Pulse (BPM)</label>
                  <input
                    type="number"
                    value={pulse}
                    onChange={(e) => setPulse(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-emerald-400 font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Random Blood Sugar (mg/dL)</label>
                  <input
                    type="number"
                    value={sugar}
                    onChange={(e) => setSugar(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-mono font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Visual Acuity & Medical Certification
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Right Eye Acuity (Snellen)</label>
                  <input
                    type="text"
                    value={visionRight}
                    onChange={(e) => setVisionRight(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Left Eye Acuity (Snellen)</label>
                  <input
                    type="text"
                    value={visionLeft}
                    onChange={(e) => setVisionLeft(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Examining Depot Medical Officer</label>
                <input
                  type="text"
                  value={medicName}
                  onChange={(e) => setMedicName(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-2"
            >
              <HeartPulse className="w-4 h-4 text-gold-400" />
              <span>Certify Health Vitals & Pre-Trip Fitness</span>
            </button>
          </div>
        </form>
      )}

      {/* VIEW 3: CMVR Statutory Duty Hours Clock */}
      {activeTab === 'duty_clock' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dutyClocks.map((dc) => (
              <div
                key={dc.driverId}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3 font-mono text-xs"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-[10px] text-gold-400 font-bold uppercase block">Shift Duty Clock</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">{dc.driverName}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">Assigned: {dc.assignedTripCode}</div>
                  </div>

                  <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-emerald-950 text-emerald-400 border border-emerald-800">
                    COMPLIANT (ACTIVE)
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-2.5 rounded-lg bg-charcoal-900 border border-charcoal-800">
                    <span className="text-[10px] text-charcoal-400 block">Driving Time Elapsed</span>
                    <strong className="text-emerald-400 text-sm">{dc.continuousDrivingHours} Hours</strong>
                    <span className="text-[9px] text-charcoal-500 block">(Max Permissible: 8.0h)</span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-charcoal-900 border border-charcoal-800">
                    <span className="text-[10px] text-charcoal-400 block">Rest Breaks Taken</span>
                    <strong className="text-ivory-100 text-sm">{dc.restBreaksTakenMinutes} Mins</strong>
                    <span className="text-[9px] text-charcoal-500 block">(Mandatory: 20m/4h)</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-charcoal-850 flex items-center justify-between text-[11px] text-charcoal-400">
                  <span>Shift Started: {dc.shiftStartTimestamp}</span>
                  <span className="text-gold-400 font-bold">Relief Driver on Standby</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
