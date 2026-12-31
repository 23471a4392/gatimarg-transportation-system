import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { DvirInspectionCheck, DvirReport, ShiftHandoverLog } from '../../types/dvir';
import { STANDARD_DVIR_CHECKS, DvirInspectionService } from '../../services/dvirService';
import { 
  ClipboardCheck, 
  CheckCircle2, 
  AlertTriangle, 
  Search, 
  Plus, 
  Gauge, 
  Fuel, 
  ShieldCheck, 
  Wrench, 
  Clock, 
  ArrowRight, 
  UserCheck, 
  FileText, 
  Zap,
  Activity,
  AlertCircle
} from 'lucide-react';

const INITIAL_REPORTS: DvirReport[] = [
  {
    id: 'rep-1',
    reportNumber: 'DVIR-2026-0811',
    busVehicleNumber: 'TS 09 UA 7788',
    driverId: 'usr-drv-1',
    driverName: 'R. K. Verma',
    inspectionType: 'PRE_TRIP_DISPATCH',
    odometerKm: 184520,
    fuelGaugePercent: 95,
    defGaugePercent: 88,
    airPressureBar: 8.8,
    overallStatus: 'SAFE_FOR_OPERATION',
    criticalDefectsCount: 0,
    checks: STANDARD_DVIR_CHECKS,
    timestamp: '2026-09-03 14:00 IST',
  },
  {
    id: 'rep-2',
    reportNumber: 'DVIR-2026-0812',
    busVehicleNumber: 'TS 08 UB 9900',
    driverId: 'usr-drv-2',
    driverName: 'S. N. Reddy',
    inspectionType: 'PRE_TRIP_DISPATCH',
    odometerKm: 210400,
    fuelGaugePercent: 80,
    defGaugePercent: 65,
    airPressureBar: 8.5,
    overallStatus: 'MECHANIC_CLEARED',
    criticalDefectsCount: 1,
    checks: STANDARD_DVIR_CHECKS.map((c) =>
      c.id === 'chk-10'
        ? { ...c, passed: false, severity: 'MINOR_MONITOR', notes: 'Left side indicator bulb replaced by electrician' }
        : c
    ),
    timestamp: '2026-09-03 13:30 IST',
    mechanicSignoffName: 'P. Balakrishna (Lead Depot Tech)',
    mechanicNotes: 'Indicator bulb socket re-soldered and bench tested. Cleared for highway dispatch.',
  },
];

const INITIAL_HANDOVERS: ShiftHandoverLog[] = [
  {
    id: 'shf-1',
    handoverCode: 'SHIFT-2026-0814',
    busVehicleNumber: 'TS 09 UA 7788',
    outgoingDriverName: 'R. K. Verma',
    incomingDriverName: 'S. N. Reddy',
    startOdometerKm: 184245,
    endOdometerKm: 184520,
    distanceCoveredKm: 275,
    fuelConsumedLitres: 72.5,
    tollPassageCount: 5,
    cashEnrouteInr: 4500,
    handoverRemarks: 'Smooth corridor run along NH-65. AC cooling optimal at 22C throughout night.',
    timestamp: '2026-09-03 06:15 IST',
  },
];

export const DriverLogbookView: React.FC = () => {
  const { currentUser, buses } = useStore();
  const [reports, setReports] = useState<DvirReport[]>(INITIAL_REPORTS);
  const [handovers, setHandovers] = useState<ShiftHandoverLog[]>(INITIAL_HANDOVERS);
  const [activeTab, setActiveTab] = useState<'new_dvir' | 'reports_log' | 'shift_handover'>('new_dvir');

  // Inspection Form State
  const [selectedBus, setSelectedBus] = useState('TS 09 UA 7788');
  const [odometer, setOdometer] = useState(184520);
  const [fuelPercent, setFuelPercent] = useState(90);
  const [defPercent, setDefPercent] = useState(85);
  const [airPressure, setAirPressure] = useState(8.6);
  const [checklist, setChecklist] = useState<DvirInspectionCheck[]>(STANDARD_DVIR_CHECKS);
  const [dvirSuccess, setDvirSuccess] = useState<DvirReport | null>(null);

  // Shift Handover Form State
  const [handoverBus, setHandoverBus] = useState('TS 09 UA 7788');
  const [outgoingDriver, setOutgoingDriver] = useState('R. K. Verma');
  const [incomingDriver, setIncomingDriver] = useState('S. N. Reddy');
  const [startKm, setStartKm] = useState(184245);
  const [endKm, setEndKm] = useState(184520);
  const [fuelLitres, setFuelLitres] = useState(72);
  const [cashCollected, setCashCollected] = useState(3800);
  const [remarks, setRemarks] = useState('Clean handover. All tools, jack, and stepney accounted for.');
  const [handoverSuccess, setHandoverSuccess] = useState<ShiftHandoverLog | null>(null);

  const toggleCheckItem = (checkId: string) => {
    setChecklist(
      checklist.map((c) =>
        c.id === checkId
          ? {
              ...c,
              passed: !c.passed,
              severity: !c.passed ? 'NO_DEFECT' : 'CRITICAL_GROUND_BUS',
            }
          : c
      )
    );
  };

  const handleMarkAllPassed = () => {
    setChecklist(
      checklist.map((c) => ({
        ...c,
        passed: true,
        severity: 'NO_DEFECT',
      }))
    );
  };

  const handleSubmitDvir = (e: React.FormEvent) => {
    e.preventDefault();
    const evaluation = DvirInspectionService.evaluateFitness(checklist, Number(airPressure));

    const repNumber = `DVIR-2026-08${Math.floor(10 + Math.random() * 90)}`;
    const newRep: DvirReport = {
      id: `dvir-${Date.now()}`,
      reportNumber: repNumber,
      busVehicleNumber: selectedBus,
      driverId: currentUser?.id || 'usr-drv-1',
      driverName: currentUser?.name || 'R. K. Verma',
      inspectionType: 'PRE_TRIP_DISPATCH',
      odometerKm: Number(odometer),
      fuelGaugePercent: Number(fuelPercent),
      defGaugePercent: Number(defPercent),
      airPressureBar: Number(airPressure),
      overallStatus: evaluation.safeToOperate ? 'SAFE_FOR_OPERATION' : 'DEFECT_PENDING_MECHANIC',
      criticalDefectsCount: evaluation.criticalCount,
      checks: checklist,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
      mechanicNotes: evaluation.reason,
    };

    setReports([newRep, ...reports]);
    setDvirSuccess(newRep);
  };

  const handleSubmitHandover = (e: React.FormEvent) => {
    e.preventDefault();
    const dist = Number(endKm) - Number(startKm);
    const code = `SHIFT-2026-08${Math.floor(10 + Math.random() * 90)}`;

    const newHandover: ShiftHandoverLog = {
      id: `shf-${Date.now()}`,
      handoverCode: code,
      busVehicleNumber: handoverBus,
      outgoingDriverName: outgoingDriver,
      incomingDriverName: incomingDriver,
      startOdometerKm: Number(startKm),
      endOdometerKm: Number(endKm),
      distanceCoveredKm: Math.max(0, dist),
      fuelConsumedLitres: Number(fuelLitres),
      tollPassageCount: 5,
      cashEnrouteInr: Number(cashCollected),
      handoverRemarks: remarks,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
    };

    setHandovers([newHandover, ...handovers]);
    setHandoverSuccess(newHandover);
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <ClipboardCheck className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Driver Daily Trip Logbook, Pre-Trip Vehicle Inspection (DVIR) & Shift Handover
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            MoRTH CMVR 15-point walk-around safety checklist, brake air pressure verification & shift odometer log
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('new_dvir'); setDvirSuccess(null); setHandoverSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'new_dvir'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Pre-Trip Inspection (DVIR)
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('reports_log'); setDvirSuccess(null); setHandoverSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'reports_log'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Inspection History ({reports.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('shift_handover'); setDvirSuccess(null); setHandoverSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'shift_handover'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Shift Handover ({handovers.length})
          </button>
        </div>
      </div>

      {/* VIEW 1: Interactive Pre-Trip DVIR Inspection Form */}
      {activeTab === 'new_dvir' && (
        <form onSubmit={handleSubmitDvir} className="space-y-6">
          {dvirSuccess && (
            <div className={`p-4 rounded-xl border text-xs space-y-2 animate-in zoom-in-95 ${
              dvirSuccess.overallStatus === 'SAFE_FOR_OPERATION'
                ? 'bg-emerald-950 border-emerald-700 text-emerald-300'
                : 'bg-red-950 border-red-700 text-red-300'
            }`}>
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>PRE-TRIP DVIR CERTIFICATE SUBMITTED: {dvirSuccess.reportNumber}</span>
              </div>
              <p>
                Status: <strong>{dvirSuccess.overallStatus.replace(/_/g, ' ')}</strong> for coach <strong>{dvirSuccess.busVehicleNumber}</strong>. Odometer logged at {dvirSuccess.odometerKm.toLocaleString()} km.
              </p>
            </div>
          )}

          {/* Telemetry Gauge Inputs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-charcoal-950 p-4 rounded-2xl border border-charcoal-800">
            <div>
              <label className="block text-[10px] text-charcoal-400 mb-1 font-mono uppercase">Coach Assigned</label>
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
              <label className="block text-[10px] text-charcoal-400 mb-1 font-mono uppercase">Odometer (KM)</label>
              <input
                type="number"
                value={odometer}
                onChange={(e) => setOdometer(Number(e.target.value))}
                required
                className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono font-bold"
              />
            </div>

            <div>
              <label className="block text-[10px] text-charcoal-400 mb-1 font-mono uppercase">Fuel Gauge Level (%)</label>
              <input
                type="number"
                min={10}
                max={100}
                value={fuelPercent}
                onChange={(e) => setFuelPercent(Number(e.target.value))}
                required
                className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-emerald-400 font-mono font-bold"
              />
            </div>

            <div>
              <label className="block text-[10px] text-charcoal-400 mb-1 font-mono uppercase">Air Brake Pressure (Bar)</label>
              <input
                type="number"
                step={0.1}
                min={5.0}
                max={12.0}
                value={airPressure}
                onChange={(e) => setAirPressure(Number(e.target.value))}
                required
                className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-mono font-bold"
              />
            </div>
          </div>

          {/* 15-Point Safety Inspection Checklist */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                15-Point Walk-Around Vehicle Safety Checks
              </h3>
              <button
                type="button"
                onClick={handleMarkAllPassed}
                className="px-3 py-1 rounded-lg bg-emerald-900/60 hover:bg-emerald-800 text-emerald-300 border border-emerald-700 text-xs font-bold transition flex items-center space-x-1"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Mark All Checks OK</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {checklist.map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleCheckItem(item.id)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition flex items-start justify-between gap-3 ${
                    item.passed
                      ? 'bg-charcoal-950 border-charcoal-800 hover:border-charcoal-700'
                      : 'bg-red-950/40 border-red-700 ring-1 ring-red-700/50'
                  }`}
                >
                  <div className="space-y-1">
                    <span className="text-[10px] text-charcoal-500 font-mono uppercase block">{item.category.replace(/_/g, ' ')}</span>
                    <h4 className="text-xs font-bold text-ivory-100">{item.name}</h4>
                    {!item.passed && (
                      <span className="text-[10px] text-red-400 font-mono block">
                        DEFECT FLAGGED &bull; Depot Mechanic Inspection Required
                      </span>
                    )}
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase shrink-0 ${
                    item.passed
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : 'bg-red-900 text-ivory-100'
                  }`}>
                    {item.passed ? 'PASSED' : 'DEFECT'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-2"
            >
              <ShieldCheck className="w-4 h-4 text-gold-400" />
              <span>Submit & Digitally Sign Pre-Trip DVIR Report</span>
            </button>
          </div>
        </form>
      )}

      {/* VIEW 2: DVIR Reports History Log */}
      {activeTab === 'reports_log' && (
        <div className="space-y-3">
          <div className="overflow-x-auto rounded-xl border border-charcoal-800">
            <table className="min-w-full divide-y divide-charcoal-800 text-xs font-mono">
              <thead className="bg-charcoal-950 text-charcoal-400 uppercase text-[10px]">
                <tr>
                  <th className="p-3 text-left">Report #</th>
                  <th className="p-3 text-left">Bus Number</th>
                  <th className="p-3 text-left">Driver Name</th>
                  <th className="p-3 text-right">Odometer</th>
                  <th className="p-3 text-right">Air Pressure</th>
                  <th className="p-3 text-center">Defects</th>
                  <th className="p-3 text-center">Safety Status</th>
                  <th className="p-3 text-left">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-800 bg-charcoal-900/60">
                {reports.map((rep) => (
                  <tr key={rep.id} className="hover:bg-charcoal-850/50">
                    <td className="p-3 text-gold-400 font-bold">{rep.reportNumber}</td>
                    <td className="p-3 text-ivory-100 font-bold">{rep.busVehicleNumber}</td>
                    <td className="p-3 text-charcoal-300 font-sans">{rep.driverName}</td>
                    <td className="p-3 text-right text-ivory-200">{rep.odometerKm.toLocaleString()} km</td>
                    <td className="p-3 text-right text-emerald-400 font-bold">{rep.airPressureBar} Bar</td>
                    <td className="p-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                        rep.criticalDefectsCount === 0 ? 'text-emerald-400' : 'text-red-400 bg-red-950'
                      }`}>
                        {rep.criticalDefectsCount} defects
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                        rep.overallStatus === 'SAFE_FOR_OPERATION'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                          : 'bg-amber-950 text-amber-400 border border-amber-800'
                      }`}>
                        {rep.overallStatus.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="p-3 text-charcoal-400">{rep.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 3: Driver Shift Handover Console */}
      {activeTab === 'shift_handover' && (
        <form onSubmit={handleSubmitHandover} className="space-y-4">
          {handoverSuccess && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>SHIFT HANDOVER RECORDED: {handoverSuccess.handoverCode}</span>
              </div>
              <p>
                Transferred coach {handoverSuccess.busVehicleNumber} from {handoverSuccess.outgoingDriverName} to {handoverSuccess.incomingDriverName}. Traveled {handoverSuccess.distanceCoveredKm} km with {handoverSuccess.fuelConsumedLitres}L fuel consumed.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Crew & Coach Assignment
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Coach Number</label>
                <select
                  value={handoverBus}
                  onChange={(e) => setHandoverBus(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                >
                  {buses.map((b) => (
                    <option key={b.id} value={b.busNumber}>
                      {b.busNumber} &bull; {b.busType}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Outgoing Driver</label>
                  <input
                    type="text"
                    value={outgoingDriver}
                    onChange={(e) => setOutgoingDriver(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Incoming Relief Driver</label>
                  <input
                    type="text"
                    value={incomingDriver}
                    onChange={(e) => setIncomingDriver(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Odometer & Financial Reconciliation
              </h3>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Departure Odometer (KM)</label>
                  <input
                    type="number"
                    value={startKm}
                    onChange={(e) => setStartKm(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Arrival Odometer (KM)</label>
                  <input
                    type="number"
                    value={endKm}
                    onChange={(e) => setEndKm(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Fuel Consumed (Litres)</label>
                  <input
                    type="number"
                    value={fuelLitres}
                    onChange={(e) => setFuelLitres(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">En-Route Cash Handed (₹)</label>
                  <input
                    type="number"
                    value={cashCollected}
                    onChange={(e) => setCashCollected(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-mono font-bold"
                  />
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[11px] text-charcoal-400 mb-1">Handover Observations / Highway Notes</label>
            <input
              type="text"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              required
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-2"
            >
              <UserCheck className="w-4 h-4 text-gold-400" />
              <span>Complete Crew Shift Handover</span>
            </button>
          </div>
        </form>
      )}

    </div>
  );
};
