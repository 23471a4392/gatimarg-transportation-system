import React, { useState } from 'react';
import {
  BusSurveillanceUnit,
  EmergencySosIncidentRecord,
  OnboardCctvStream,
  SecurityAlarmSeverity,
} from '../../types/securitySurveillance';
import {
  INITIAL_SURVEILLANCE_FLEET,
  INITIAL_SOS_INCIDENTS,
  SecuritySurveillanceService,
} from '../../services/securitySurveillanceService';
import {
  ShieldAlert,
  Camera,
  Video,
  Radio,
  AlertTriangle,
  CheckCircle2,
  PhoneCall,
  Siren,
  Maximize2,
  HardDrive,
  Wifi,
  Eye,
  Lock,
} from 'lucide-react';

export const SecuritySurveillanceCenter: React.FC = () => {
  const [fleet, setFleet] = useState<BusSurveillanceUnit[]>(INITIAL_SURVEILLANCE_FLEET);
  const [incidents, setIncidents] = useState<EmergencySosIncidentRecord[]>(INITIAL_SOS_INCIDENTS);
  const [selectedBusNumber, setSelectedBusNumber] = useState('TS 08 UB 9900');
  const [activeTab, setActiveTab] = useState<'live_matrix' | 'sos_incidents'>('live_matrix');

  const currentBus = fleet.find((b) => b.busVehicleNumber === selectedBusNumber) || fleet[0];

  const handleResolveSos = (incidentId: string) => {
    setIncidents(
      incidents.map((inc) =>
        inc.incidentId === incidentId
          ? { ...inc, status: 'INCIDENT_RESOLVED_SECURED' }
          : inc
      )
    );

    // Reset alarm level on bus
    setFleet(
      fleet.map((b) =>
        b.busVehicleNumber === currentBus.busVehicleNumber
          ? { ...b, activeAlarmLevel: 'INFO_NORMAL' }
          : b
      )
    );
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Siren className="w-5 h-5 text-red-400 animate-pulse" />
            <h2 className="text-base font-bold text-ivory-100">
              Central Security Command Center, Panic SOS & 4-Channel Onboard CCTV
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            MoRTH AIS-140 emergency passenger panic switches, H.265 cyclic NVR & 112 ERSS police dispatch
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('live_matrix')}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'live_matrix'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            4-Channel CCTV Matrix
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('sos_incidents')}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'sos_incidents'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <span>Dial 112 SOS Incidents</span>
            {incidents.some((i) => i.status === 'ACTIVE_POLICE_DISPATCHED') && (
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            )}
          </button>
        </div>
      </div>

      {/* VIEW 1: 4-Channel CCTV Video Matrix */}
      {activeTab === 'live_matrix' && (
        <div className="space-y-6">
          
          {/* Coach Selector Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 text-xs font-mono">
            <div className="flex items-center space-x-3">
              <span className="text-charcoal-400">Select Coach Video Stream:</span>
              <select
                value={selectedBusNumber}
                onChange={(e) => setSelectedBusNumber(e.target.value)}
                className="bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1 text-xs text-gold-400 font-bold"
              >
                {fleet.map((b) => (
                  <option key={b.busVehicleNumber} value={b.busVehicleNumber}>
                    {b.busVehicleNumber} &bull; {b.tripCode} {b.activeAlarmLevel === 'PANIC_BUTTON_TRIGGERED' ? '⚠️ SOS TRIGGERED' : ''}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center space-x-4 text-[11px]">
              <div className="flex items-center space-x-1 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Panic Switches: {currentBus.panicButtonsOperational}/{currentBus.panicButtonsInstalled} Online</span>
              </div>
              <div className="text-charcoal-400">
                Nearest Station: <strong className="text-ivory-100">{currentBus.nearestHighwayPoliceStation}</strong>
              </div>
            </div>
          </div>

          {/* Alarm Banner if active */}
          {currentBus.activeAlarmLevel === 'PANIC_BUTTON_TRIGGERED' && (
            <div className="p-4 rounded-xl bg-red-950/80 border border-red-700 text-xs text-red-200 flex items-center justify-between animate-pulse">
              <div className="flex items-center space-x-2 font-bold">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                <span>ACTIVE PASSENGER PANIC SOS: Berth L-09 button activated near Kodad Toll Plaza! Dial 112 ERSS police dispatch confirmed.</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('sos_incidents')}
                className="px-3 py-1 rounded-lg bg-red-800 hover:bg-red-700 text-ivory-100 font-bold text-[10px]"
              >
                Inspect SOS Incident
              </button>
            </div>
          )}

          {/* 4-Channel Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentBus.streams.map((stream) => (
              <div
                key={stream.channel}
                className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3 font-mono text-xs"
              >
                <div className="flex items-center justify-between border-b border-charcoal-850 pb-2">
                  <div className="flex items-center space-x-2">
                    <Video className="w-4 h-4 text-emerald-400" />
                    <span className="font-bold text-ivory-100">{stream.channelName}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800">
                    LIVE &bull; {stream.resolution}
                  </span>
                </div>

                {/* Video Mock Canvas */}
                <div className="relative aspect-video w-full rounded-xl bg-charcoal-900 border border-charcoal-850 flex flex-col items-center justify-center p-4 overflow-hidden">
                  <div className="absolute top-2 left-2 flex items-center space-x-1.5 text-[9px] text-red-400 font-mono bg-charcoal-950/80 px-2 py-0.5 rounded">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span>REC &bull; H.265</span>
                  </div>

                  <div className="absolute top-2 right-2 text-[9px] text-charcoal-400 font-mono bg-charcoal-950/80 px-2 py-0.5 rounded">
                    {stream.frameRateFps} FPS &bull; {stream.bitrateKbps} kbps
                  </div>

                  <Camera className="w-8 h-8 text-charcoal-600 mb-1" />
                  <span className="text-[11px] text-charcoal-400 font-sans">
                    Encrypted CCTV Feed &bull; AIS-140 Compliant Loop
                  </span>

                  <div className="absolute bottom-2 left-2 text-[9px] text-charcoal-400 font-mono">
                    {currentBus.busVehicleNumber} &bull; Lat: {currentBus.currentGpsLat}, Lng: {currentBus.currentGpsLng}
                  </div>
                </div>

                <div className="flex justify-between items-center text-[10px] text-charcoal-500 pt-1">
                  <span>NVR Storage: {stream.nvrStorageDaysRemaining} Days Available</span>
                  <span className="text-emerald-400">Stream Health: Optimal</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Dial 112 SOS Incident Register */}
      {activeTab === 'sos_incidents' && (
        <div className="space-y-4 font-mono text-xs">
          {incidents.map((inc) => (
            <div
              key={inc.incidentId}
              className={`p-5 rounded-2xl border space-y-3 ${
                inc.status === 'ACTIVE_POLICE_DISPATCHED'
                  ? 'bg-charcoal-950 border-red-700/80'
                  : 'bg-charcoal-950 border-charcoal-800'
              }`}
            >
              <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                <div>
                  <span className="text-xs font-bold text-red-400">{inc.sosCode}</span>
                  <h4 className="text-base font-bold text-ivory-100 mt-0.5">{inc.busVehicleNumber} ({inc.tripCode})</h4>
                  <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                    Location: <strong className="text-ivory-200">{inc.locationHighwayMarker}</strong>
                  </div>
                </div>

                <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                  inc.status === 'ACTIVE_POLICE_DISPATCHED'
                    ? 'bg-red-950 text-red-400 border border-red-800 animate-pulse'
                    : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                }`}>
                  {inc.status.replace(/_/g, ' ')}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-[11px] space-y-1">
                <div className="flex justify-between text-charcoal-400">
                  <span>Trigger Source:</span>
                  <strong className="text-gold-400">{inc.triggerSource.replace(/_/g, ' ')} ({inc.triggerSeatBerth})</strong>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Police ERSS Status:</span>
                  <span className="text-emerald-400 font-bold">ACKNOWLEDGED (Patrol En-Route)</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Control Room Docket Ref:</span>
                  <span className="text-ivory-200">{inc.policeControlRoomReference}</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Incident Time:</span>
                  <span className="text-ivory-200">{inc.incidentTimestamp}</span>
                </div>
              </div>

              {inc.status === 'ACTIVE_POLICE_DISPATCHED' && (
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleResolveSos(inc.incidentId)}
                    className="px-4 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Highway Patrol Cleared & Incident Secured</span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
