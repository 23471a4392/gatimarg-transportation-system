import React, { useState } from 'react';
import {
  DriverBioTelemetry,
  ReliefDriverStandbyPool,
  FatigueReliefDispatchOrder,
  KarolinskaSleepinessScore,
} from '../../types/fatigueRisk';
import {
  INITIAL_DRIVER_BIO_TELEMETRY,
  INITIAL_RELIEF_DRIVERS,
  INITIAL_FATIGUE_DISPATCH_ORDERS,
  FatigueRiskService,
} from '../../services/fatigueRiskService';
import {
  Moon,
  Eye,
  Activity,
  AlertTriangle,
  UserCheck,
  ShieldCheck,
  Clock,
  Send,
  CheckCircle2,
  HeartPulse,
  PhoneCall,
  UserX,
} from 'lucide-react';

export const CrewFatigueRiskManager: React.FC = () => {
  const [drivers, setDrivers] = useState<DriverBioTelemetry[]>(INITIAL_DRIVER_BIO_TELEMETRY);
  const [reliefPool, setReliefPool] = useState<ReliefDriverStandbyPool[]>(INITIAL_RELIEF_DRIVERS);
  const [dispatchOrders, setDispatchOrders] = useState<FatigueReliefDispatchOrder[]>(INITIAL_FATIGUE_DISPATCH_ORDERS);
  const [activeTab, setActiveTab] = useState<'radar' | 'dispatch' | 'relief_pool'>('radar');

  // Dispatch Form State
  const [selectedDriverId, setSelectedDriverId] = useState('drv-02');
  const [selectedReliefId, setSelectedReliefId] = useState('rel-01');
  const [interchangeLocation, setInterchangeLocation] = useState('Suryapet Highway Motel & Crew Rest Hub (NH-65 KM 135)');
  const [dispatchReason, setDispatchReason] = useState('DMS Camera detected 2 microsleep triggers and KSS level 8 exhaustion.');
  const [createdOrder, setCreatedOrder] = useState<FatigueReliefDispatchOrder | null>(null);

  const selectedDriver = drivers.find((d) => d.driverId === selectedDriverId) || drivers[0];
  const selectedRelief = reliefPool.find((r) => r.reliefId === selectedReliefId) || reliefPool[0];

  const handleIssueDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    const orderNum = `FRMS-DISPATCH-2026-00${Math.floor(10 + Math.random() * 90)}`;

    const newOrder: FatigueReliefDispatchOrder = {
      id: `fdo-${Date.now()}`,
      dispatchOrderNumber: orderNum,
      originalDriverName: selectedDriver.driverName,
      reliefDriverName: selectedRelief.driverName,
      busVehicleNumber: selectedDriver.busVehicleNumber || 'TS 08 UB 9900',
      interchangeLocation,
      reasonForRelief: dispatchReason,
      originalDriverKss: selectedDriver.kssScore,
      orderTimestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
      status: 'DISPATCH_TRANSMITTED',
    };

    setDispatchOrders([newOrder, ...dispatchOrders]);
    setCreatedOrder(newOrder);

    // Update relief driver status
    setReliefPool(
      reliefPool.map((r) =>
        r.reliefId === selectedReliefId ? { ...r, standbyStatus: 'ASSIGNED_TO_RELIEF' } : r
      )
    );
  };

  const handleConfirmSwap = (orderId: string) => {
    setDispatchOrders(
      dispatchOrders.map((o) =>
        o.id === orderId ? { ...o, status: 'CREW_SWAP_COMPLETED' } : o
      )
    );
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Moon className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Crew Fatigue Risk Management (FRMS) & Bio-Circadian Telematics Radar
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Karolinska Sleepiness Scale (KSS), Driver Monitoring System (DMS) PERCLOS eye tracking & midway crew interchange
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('radar'); setCreatedOrder(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'radar'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Active Drivers Radar ({drivers.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('dispatch'); setCreatedOrder(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'dispatch'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <span>Emergency Relief Dispatch</span>
            {drivers.some((d) => d.fatigueRiskLevel === 'CRITICAL_STAND_DOWN_MANDATORY') && (
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            )}
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('relief_pool'); setCreatedOrder(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'relief_pool'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Standby Relief Pool ({reliefPool.length})
          </button>
        </div>
      </div>

      {/* VIEW 1: Active Drivers Fatigue Radar */}
      {activeTab === 'radar' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
          {drivers.map((drv) => (
            <div
              key={drv.driverId}
              className={`p-5 rounded-2xl border space-y-3 ${
                drv.fatigueRiskLevel === 'CRITICAL_STAND_DOWN_MANDATORY'
                  ? 'bg-charcoal-950 border-red-700/80'
                  : drv.fatigueRiskLevel === 'HIGH_FATIGUE_IMMINENT'
                  ? 'bg-charcoal-950 border-amber-700/80'
                  : 'bg-charcoal-950 border-charcoal-800'
              }`}
            >
              <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                <div>
                  <span className="text-xs font-bold text-gold-400">{drv.employeeCode}</span>
                  <h4 className="text-base font-bold text-ivory-100 mt-0.5">{drv.driverName}</h4>
                  <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                    Coach: <strong className="text-ivory-200">{drv.busVehicleNumber}</strong>
                  </div>
                </div>

                <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                  drv.fatigueRiskLevel === 'CRITICAL_STAND_DOWN_MANDATORY'
                    ? 'bg-red-950 text-red-400 border border-red-800 animate-pulse'
                    : drv.fatigueRiskLevel === 'HIGH_FATIGUE_IMMINENT'
                    ? 'bg-amber-950 text-amber-400 border border-amber-800'
                    : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                }`}>
                  {drv.fatigueRiskLevel.replace(/_/g, ' ')}
                </span>
              </div>

              {/* KSS Score Dial */}
              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-2">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-charcoal-400">Karolinska Sleepiness (KSS):</span>
                  <span className={`text-base font-bold ${drv.kssScore >= 7 ? 'text-red-400' : drv.kssScore >= 5 ? 'text-amber-400' : 'text-emerald-400'}`}>
                    Level {drv.kssScore} / 9
                  </span>
                </div>

                <div className="w-full bg-charcoal-950 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      drv.kssScore >= 7 ? 'bg-red-500' : drv.kssScore >= 5 ? 'bg-amber-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${(drv.kssScore / 9) * 100}%` }}
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1.5 text-[11px]">
                <div className="flex justify-between text-charcoal-400">
                  <span>Continuous Driving:</span>
                  <strong className={drv.continuousDrivingHours > 4.5 ? 'text-red-400 font-bold' : 'text-ivory-100'}>
                    {drv.continuousDrivingHours}h / max 4.5h
                  </strong>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Sleep Last 24 Hours:</span>
                  <span className="text-ivory-200">{drv.recordedSleepLast24h}h (Debt: {drv.sleepDebtHours}h)</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>PERCLOS Eye Closure:</span>
                  <strong className={drv.perclosPercent > 15 ? 'text-red-400 font-bold' : 'text-emerald-400'}>
                    {drv.perclosPercent}% (DMS Sensor)
                  </strong>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Microsleep Triggers:</span>
                  <span className={drv.microsleepEventsDetectedToday > 0 ? 'text-red-400 font-bold' : 'text-charcoal-400'}>
                    {drv.microsleepEventsDetectedToday} Events
                  </span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Circadian Low (02:00-06:00):</span>
                  <span className={drv.isInWoclWindow ? 'text-amber-400 font-bold' : 'text-charcoal-500'}>
                    {drv.isInWoclWindow ? 'IN HIGH-RISK WOCL' : 'NORMAL DAYTIME'}
                  </span>
                </div>
              </div>

              {drv.fatigueRiskLevel === 'CRITICAL_STAND_DOWN_MANDATORY' && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDriverId(drv.driverId);
                    setActiveTab('dispatch');
                  }}
                  className="w-full py-2 rounded-xl bg-red-800 hover:bg-red-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-1"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Dispatch Mandatory Relief Crew</span>
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* VIEW 2: Relief Dispatch Form & Log */}
      {activeTab === 'dispatch' && (
        <div className="space-y-6">
          <form onSubmit={handleIssueDispatch} className="space-y-4">
            {createdOrder && (
              <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
                <div className="flex items-center space-x-2 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span>RELIEF CREW DISPATCH TRANSMITTED: {createdOrder.dispatchOrderNumber}</span>
                </div>
                <p>
                  Relief Captain {createdOrder.reliefDriverName} dispatched to interchange with {createdOrder.originalDriverName} at {createdOrder.interchangeLocation}.
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
                <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                  Driver Fatigue & Interchange Location
                </h3>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Select Fatigued Driver</label>
                  <select
                    value={selectedDriverId}
                    onChange={(e) => setSelectedDriverId(e.target.value)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  >
                    {drivers.map((d) => (
                      <option key={d.driverId} value={d.driverId}>
                        {d.driverName} &bull; KSS: {d.kssScore}/9 &bull; Continuous: {d.continuousDrivingHours}h
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Select Verified Standby Relief Driver</label>
                  <select
                    value={selectedReliefId}
                    onChange={(e) => setSelectedReliefId(e.target.value)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-emerald-400 font-mono font-bold"
                  >
                    {reliefPool
                      .filter((r) => r.standbyStatus === 'READY_IMMEDIATE_DISPATCH')
                      .map((r) => (
                        <option key={r.reliefId} value={r.reliefId}>
                          {r.driverName} &bull; Hub: {r.stationHub.replace(/_/g, ' ')} (Rest: {r.restHoursCompleted}h)
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Interchange Highway Point</label>
                  <input
                    type="text"
                    value={interchangeLocation}
                    onChange={(e) => setInterchangeLocation(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Operational Dispatch Reason</label>
                  <textarea
                    rows={2}
                    value={dispatchReason}
                    onChange={(e) => setDispatchReason(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 font-sans"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
                >
                  <Send className="w-4 h-4 text-gold-400" />
                  <span>Transmit Electronic Relief Dispatch Order</span>
                </button>
              </div>

              {/* Active Orders List */}
              <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3 font-mono text-xs">
                <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                  Active FRMS Crew Swap Dispatch Orders
                </h3>

                <div className="space-y-2">
                  {dispatchOrders.map((ord) => (
                    <div
                      key={ord.id}
                      className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-2 text-[11px]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-gold-400">{ord.dispatchOrderNumber}</span>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                          ord.status === 'CREW_SWAP_COMPLETED'
                            ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                            : 'bg-amber-950 text-amber-400 border border-amber-800 animate-pulse'
                        }`}>
                          {ord.status.replace(/_/g, ' ')}
                        </span>
                      </div>

                      <div className="text-charcoal-300">
                        Swap: <strong className="text-red-400">{ord.originalDriverName}</strong> $\rightarrow$ <strong className="text-emerald-400">{ord.reliefDriverName}</strong>
                      </div>
                      <div className="text-charcoal-400 text-[10px]">Location: {ord.interchangeLocation}</div>
                      <div className="text-charcoal-500 text-[10px]">{ord.reasonForRelief}</div>

                      {ord.status === 'DISPATCH_TRANSMITTED' && (
                        <div className="pt-2 flex justify-end">
                          <button
                            type="button"
                            onClick={() => handleConfirmSwap(ord.id)}
                            className="px-3 py-1 rounded bg-emerald-800 hover:bg-emerald-700 text-ivory-100 text-[10px] font-bold transition flex items-center space-x-1"
                          >
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Confirm Physical Handover at Interchange</span>
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* VIEW 3: Standby Relief Pool */}
      {activeTab === 'relief_pool' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          {reliefPool.map((rel) => (
            <div
              key={rel.reliefId}
              className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
            >
              <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                <div>
                  <span className="text-xs font-bold text-gold-400">{rel.employeeCode}</span>
                  <h4 className="text-base font-bold text-ivory-100 mt-0.5">{rel.driverName}</h4>
                </div>

                <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                  rel.standbyStatus === 'READY_IMMEDIATE_DISPATCH'
                    ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                    : 'bg-amber-950 text-amber-400 border border-amber-800'
                }`}>
                  {rel.standbyStatus.replace(/_/g, ' ')}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1 text-[11px]">
                <div className="flex justify-between text-charcoal-400">
                  <span>Station Dormitory:</span>
                  <strong className="text-ivory-100">{rel.stationHub.replace(/_/g, ' ')}</strong>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Mandatory Rest Completed:</span>
                  <span className="text-emerald-400 font-bold">{rel.restHoursCompleted} Hours (Standard: 11h)</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Duty Medical Fitness:</span>
                  <span className="text-emerald-400 font-bold">Passed Bio-Metric Kiosk</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Emergency Mobile:</span>
                  <span className="text-gold-400">{rel.mobileNumber}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
