import React, { useState } from 'react';
import {
  WheelSafetyAuditSheet,
  WheelTorqueMeasurement,
  WheelAuditComplianceStatus,
  WheelPositionCode,
} from '../../types/wheelTorqueAudit';
import {
  INITIAL_WHEEL_AUDITS,
  WheelTorqueAuditService,
} from '../../services/wheelTorqueAuditService';
import {
  Disc,
  Wrench,
  AlertTriangle,
  CheckCircle2,
  Plus,
  Search,
  Gauge,
  ShieldCheck,
  Zap,
  Activity,
  Layers,
} from 'lucide-react';

export const WheelTorqueAuditConsole: React.FC = () => {
  const [audits, setAudits] = useState<WheelSafetyAuditSheet[]>(INITIAL_WHEEL_AUDITS);
  const [activeTab, setActiveTab] = useState<'audits' | 'new_audit'>('audits');
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [busVehicle, setBusVehicle] = useState('AP 16 TE 5503');
  const [odometer, setOdometer] = useState(82400);
  const [wrenchId, setWrenchId] = useState('TORQ-SNAPON-650-CAL03');
  const [flTorque, setFlTorque] = useState(625);
  const [frTorque, setFrTorque] = useState(620);
  const [dlTorque, setDlTorque] = useState(630);
  const [drTorque, setDrTorque] = useState(625);
  const [ndtCrack, setNdtCrack] = useState(false);
  const [thrustAngle, setThrustAngle] = useState(0.06);
  const [mechanic, setMechanic] = useState('G. Yadaiah (Senior Wheel Specialist)');
  const [createdAudit, setCreatedAudit] = useState<WheelSafetyAuditSheet | null>(null);

  const avgTorque = (Number(flTorque) + Number(frTorque) + Number(dlTorque) + Number(drTorque)) / 4;
  const status = WheelTorqueAuditService.evaluateTorque(avgTorque, ndtCrack);

  const handleCreateAudit = (e: React.FormEvent) => {
    e.preventDefault();
    const auditId = `WHL-AUD-2026-08${Math.floor(20 + Math.random() * 80)}`;

    const newAudit: WheelSafetyAuditSheet = {
      auditSheetId: auditId,
      busVehicleNumber: busVehicle,
      odometerReadingKm: Number(odometer),
      torqueWrenchCalibrationId: wrenchId,
      wheelPositionsAudited: [
        { position: 'FRONT_AXLE_LEFT_STEER', measuredTorqueNm: Number(flTorque), studsCount: 10, looseIndicatorsAligned: true, hubTemperatureCelsius: 42 },
        { position: 'FRONT_AXLE_RIGHT_STEER', measuredTorqueNm: Number(frTorque), studsCount: 10, looseIndicatorsAligned: true, hubTemperatureCelsius: 43 },
        { position: 'DRIVE_AXLE_LEFT_DUAL_OUTER', measuredTorqueNm: Number(dlTorque), studsCount: 10, looseIndicatorsAligned: true, hubTemperatureCelsius: 46 },
        { position: 'DRIVE_AXLE_RIGHT_DUAL_OUTER', measuredTorqueNm: Number(drTorque), studsCount: 10, looseIndicatorsAligned: true, hubTemperatureCelsius: 45 },
      ],
      averageTorqueNm: avgTorque,
      ultrasonicHubNdtStatus: ndtCrack ? 'SURFACE_MICRO_CRACK_DETECTED' : 'PASSED_NO_FLAWS',
      axleLaserThrustAngleDegrees: Number(thrustAngle),
      overallStatus: status,
      masterTyreMechanicName: mechanic,
      auditTimestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
    };

    setAudits([newAudit, ...audits]);
    setCreatedAudit(newAudit);
  };

  const filteredAudits = audits.filter((a) => {
    const q = searchQuery.toLowerCase();
    return (
      a.auditSheetId.toLowerCase().includes(q) ||
      a.busVehicleNumber.toLowerCase().includes(q) ||
      a.masterTyreMechanicName.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Disc className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Wheel Nut Torque Calibration, Ultrasonic Hub NDT & Axle Alignment Console
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            ISO 4107 M22 620 Nm torque verification, fluorescent checkpoint indicators, ultrasonic spindle crack detection & 3D laser thrust angle
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('audits'); setCreatedAudit(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'audits'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Torque Audits ({audits.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_audit'); setCreatedAudit(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_audit'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Perform Wheel Safety Audit</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Audits Registry */}
      {activeTab === 'audits' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Audit Sheet #, Bus Vehicle, Mechanic..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            {filteredAudits.map((aud) => (
              <div
                key={aud.auditSheetId}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{aud.auditSheetId}</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">{aud.busVehicleNumber}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      Odometer: <strong className="text-ivory-200">{aud.odometerReadingKm.toLocaleString()} KM</strong> &bull; Wrench: {aud.torqueWrenchCalibrationId}
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    aud.overallStatus === 'FULLY_CALIBRATED_SAFE'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : 'bg-amber-950 text-amber-400 border border-amber-800 animate-pulse'
                  }`}>
                    {aud.overallStatus.replace(/_/g, ' ')}
                  </span>
                </div>

                {/* Positions Torque Grid */}
                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-2">
                  <span className="text-[10px] text-charcoal-400 uppercase font-bold block">10-Stud Wheel Position Torques</span>
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    {aud.wheelPositionsAudited.map((p, idx) => (
                      <div key={idx} className="p-2 rounded bg-charcoal-950 border border-charcoal-850 flex justify-between">
                        <span className="text-charcoal-400 text-[10px]">{p.position.replace(/_/g, ' ')}</span>
                        <strong className={p.measuredTorqueNm < 600 ? 'text-amber-400 font-bold' : 'text-emerald-400'}>
                          {p.measuredTorqueNm} Nm
                        </strong>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between text-[11px] text-charcoal-400 pt-1 border-t border-charcoal-850">
                    <span>Average Torque:</span>
                    <span className="text-ivory-100 font-bold">{aud.averageTorqueNm.toFixed(1)} Nm (Spec: 600 - 650)</span>
                  </div>
                  <div className="flex justify-between text-[11px] text-charcoal-400">
                    <span>Ultrasonic Hub NDT:</span>
                    <strong className={aud.ultrasonicHubNdtStatus === 'PASSED_NO_FLAWS' ? 'text-emerald-400' : 'text-red-400'}>
                      {aud.ultrasonicHubNdtStatus.replace(/_/g, ' ')}
                    </strong>
                  </div>
                  <div className="flex justify-between text-[11px] text-charcoal-400">
                    <span>3D Laser Thrust Angle:</span>
                    <span className="text-ivory-200">{aud.axleLaserThrustAngleDegrees}° (&le; 0.15° limit)</span>
                  </div>
                </div>

                <div className="text-[10px] text-charcoal-500 pt-1 flex justify-between">
                  <span>Audited by {aud.masterTyreMechanicName}</span>
                  <span>{aud.auditTimestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Perform Wheel Safety Audit Form */}
      {activeTab === 'new_audit' && (
        <form onSubmit={handleCreateAudit} className="space-y-6">
          {createdAudit && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>TORQUE AUDIT SHEET REGISTERED: {createdAudit.auditSheetId}</span>
              </div>
              <p>
                Wheel audit certified for {createdAudit.busVehicleNumber}. Average Torque: {createdAudit.averageTorqueNm} Nm. Compliance: {createdAudit.overallStatus}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Coach Identification & Calibration Tool
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Coach Number</label>
                  <input
                    type="text"
                    value={busVehicle}
                    onChange={(e) => setBusVehicle(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Odometer (KM)</label>
                  <input
                    type="number"
                    value={odometer}
                    onChange={(e) => setOdometer(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Calibrated Torque Wrench Serial</label>
                <input
                  type="text"
                  value={wrenchId}
                  onChange={(e) => setWrenchId(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Master Tyre Mechanic</label>
                <input
                  type="text"
                  value={mechanic}
                  onChange={(e) => setMechanic(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Laser Thrust Angle Deviation (deg)</label>
                <input
                  type="number"
                  step={0.01}
                  value={thrustAngle}
                  onChange={(e) => setThrustAngle(Number(e.target.value))}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-bold"
                />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                M22 Stud Torque Measurements (Nm)
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Front Left Steer (Nm)</label>
                  <input
                    type="number"
                    value={flTorque}
                    onChange={(e) => setFlTorque(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-emerald-400 font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Front Right Steer (Nm)</label>
                  <input
                    type="number"
                    value={frTorque}
                    onChange={(e) => setFrTorque(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-emerald-400 font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Drive Left Dual (Nm)</label>
                  <input
                    type="number"
                    value={dlTorque}
                    onChange={(e) => setDlTorque(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-emerald-400 font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Drive Right Dual (Nm)</label>
                  <input
                    type="number"
                    value={drTorque}
                    onChange={(e) => setDrTorque(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-emerald-400 font-bold"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 flex justify-between items-center">
                <span className="text-charcoal-400">Average Stud Torque:</span>
                <strong className={avgTorque >= 600 && avgTorque <= 650 ? 'text-emerald-400 text-sm' : 'text-amber-400'}>
                  {avgTorque.toFixed(1)} Nm
                </strong>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
              >
                <ShieldCheck className="w-4 h-4 text-gold-400" />
                <span>Certify Wheel Torque & Checkpoint Security Indicators</span>
              </button>
            </div>
          </div>
        </form>
      )}

    </div>
  );
};
