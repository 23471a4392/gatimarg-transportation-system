import React, { useState } from 'react';
import {
  HighwayBlackspotProfile,
  LiveBlackspotProximityAlert,
  BlackspotSeverityLevel,
} from '../../types/blackspotSafety';
import {
  INITIAL_NH65_BLACKSPOTS,
  INITIAL_PROXIMITY_ALERTS,
  BlackspotSafetyService,
} from '../../services/blackspotSafetyService';
import {
  AlertOctagon,
  ShieldAlert,
  Navigation,
  Volume2,
  AlertTriangle,
  CheckCircle2,
  Plus,
  Search,
  MapPin,
  Compass,
  Gauge,
} from 'lucide-react';

export const HighwayBlackspotSafetyConsole: React.FC = () => {
  const [blackspots, setBlackspots] = useState<HighwayBlackspotProfile[]>(INITIAL_NH65_BLACKSPOTS);
  const [alerts, setAlerts] = useState<LiveBlackspotProximityAlert[]>(INITIAL_PROXIMITY_ALERTS);
  const [activeTab, setActiveTab] = useState<'blackspots' | 'live_radar' | 'new_audit'>('blackspots');
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [name, setName] = useState('Nakrekal Town Intersection & Flyover Ramp');
  const [morthCode, setMorthCode] = useState('MoRTH-TG-NH65-110');
  const [km, setKm] = useState(110);
  const [lat, setLat] = useState(17.1654);
  const [lon, setLon] = useState(79.4215);
  const [fatalities, setFatalities] = useState(9);
  const [speedLimit, setSpeedLimit] = useState(50);
  const [hazard, setHazard] = useState('Two-wheeler rural crossover at unregulated median gap before flyover ascent.');
  const [audioChime, setAudioChime] = useState('Attention Captain: High Accident Intersection Nakrekal. Strict 50 km/h speed.');
  const [severity, setSeverity] = useState<BlackspotSeverityLevel>('CATEGORY_A_CRITICAL_FATALITY');
  const [createdBlackspot, setCreatedBlackspot] = useState<HighwayBlackspotProfile | null>(null);

  const handleCreateBlackspot = (e: React.FormEvent) => {
    e.preventDefault();
    const blkId = `BLK-NH65-0${blackspots.length + 1}`;

    const newBlk: HighwayBlackspotProfile = {
      blackspotId: blkId,
      locationName: name,
      morthNotificationCode: morthCode,
      geoPoint: {
        latitude: Number(lat),
        longitude: Number(lon),
        nationalHighwayCorridor: 'NH-65',
        milestoneKm: Number(km),
      },
      geofenceRadiusMeters: 1000,
      hazardDescription: hazard,
      historicalFatalities3Years: Number(fatalities),
      advisorySpeedLimitKmph: Number(speedLimit),
      telematicsAudioPrompt: audioChime,
      engineeringCountermeasuresDeployed: [
        'Solar LED road warning flashers',
        'Continuous median barrier fencing',
      ],
      severity,
      lastSafetyAuditDate: new Date().toISOString().substring(0, 10),
    };

    setBlackspots([newBlk, ...blackspots]);
    setCreatedBlackspot(newBlk);
  };

  const filteredBlackspots = blackspots.filter((b) => {
    const q = searchQuery.toLowerCase();
    return (
      b.blackspotId.toLowerCase().includes(q) ||
      b.locationName.toLowerCase().includes(q) ||
      b.morthNotificationCode.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <AlertOctagon className="w-5 h-5 text-red-400" />
            <h2 className="text-base font-bold text-ivory-100">
              National Highway Blackspot Telematics Geofence & MoRTH Safety Audit
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            NH-65 high fatality accident zones, 1,000m GPS geofenced in-cabin audio warnings & speed restriction enforcement
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('blackspots'); setCreatedBlackspot(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'blackspots'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            MoRTH Blackspots ({blackspots.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('live_radar'); setCreatedBlackspot(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'live_radar'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Live Geofence Radar ({alerts.length})</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_audit'); setCreatedBlackspot(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_audit'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Audit New Blackspot</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Blackspots Registry */}
      {activeTab === 'blackspots' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Blackspot ID, Location Name, MoRTH Code..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            {filteredBlackspots.map((blk) => (
              <div
                key={blk.blackspotId}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-red-400">{blk.blackspotId} &bull; KM {blk.geoPoint.milestoneKm}</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">{blk.locationName}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      Corridor: <strong className="text-ivory-200">{blk.geoPoint.nationalHighwayCorridor}</strong> ({blk.morthNotificationCode})
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    blk.severity === 'CATEGORY_A_CRITICAL_FATALITY'
                      ? 'bg-red-950 text-red-400 border border-red-800 animate-pulse'
                      : 'bg-amber-950 text-amber-400 border border-amber-800'
                  }`}>
                    {blk.severity.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-2 text-[11px]">
                  <p className="text-charcoal-300 font-sans">{blk.hazardDescription}</p>
                  
                  <div className="grid grid-cols-2 gap-2 text-center p-2 rounded bg-charcoal-950 border border-charcoal-850">
                    <div>
                      <span className="text-charcoal-400 text-[10px] block">3-Yr Fatalities</span>
                      <strong className="text-red-400 font-bold">{blk.historicalFatalities3Years} Lives</strong>
                    </div>
                    <div>
                      <span className="text-charcoal-400 text-[10px] block">Mandatory Speed Limit</span>
                      <strong className="text-gold-400 font-bold">{blk.advisorySpeedLimitKmph} KM/H</strong>
                    </div>
                  </div>

                  <div className="p-2 rounded bg-charcoal-950 border border-charcoal-850 flex items-start space-x-2">
                    <Volume2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    <div className="text-[10px] text-ivory-200 font-sans">
                      <strong>GPS Audio Broadcast: </strong>"{blk.telematicsAudioPrompt}"
                    </div>
                  </div>

                  <div className="pt-1 text-[10px] text-charcoal-400">
                    <span className="font-bold text-ivory-300 block mb-1">Safety Engineering Countermeasures:</span>
                    <ul className="list-disc list-inside space-y-0.5 text-charcoal-300 font-sans">
                      {blk.engineeringCountermeasuresDeployed.map((cm, idx) => (
                        <li key={idx}>{cm}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="text-[10px] text-charcoal-500 pt-1 flex justify-between">
                  <span>GPS: {blk.geoPoint.latitude.toFixed(4)}, {blk.geoPoint.longitude.toFixed(4)}</span>
                  <span>Audited: {blk.lastSafetyAuditDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Live Geofence Radar */}
      {activeTab === 'live_radar' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          {alerts.map((alt) => (
            <div
              key={alt.alertId}
              className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
            >
              <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                <div>
                  <span className="text-xs font-bold text-gold-400">{alt.alertId}</span>
                  <h4 className="text-base font-bold text-ivory-100 mt-0.5">{alt.busVehicleNumber} ({alt.tripCode})</h4>
                  <div className="text-[10px] text-red-400 font-sans mt-0.5 font-bold">
                    Approaching: {alt.blackspotName}
                  </div>
                </div>

                <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-emerald-950 text-emerald-400 border border-emerald-800">
                  SPEED COMPLIANT
                </span>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-[11px] space-y-1.5">
                <div className="flex justify-between text-charcoal-400">
                  <span>Distance to Blackspot Core:</span>
                  <strong className="text-gold-400 text-sm">{alt.distanceToBlackspotMeters} Meters</strong>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Current GPS Speed:</span>
                  <span className="text-emerald-400 font-bold">{alt.currentCoachSpeedKmph} km/h (Limit: {alt.speedLimitKmph} km/h)</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>In-Cabin Audio Chime:</span>
                  <span className="text-emerald-400 font-bold">TRANSMITTED OVER BUS SPEAKERS</span>
                </div>
              </div>

              <div className="text-[10px] text-charcoal-500 pt-1">
                Telemetry Logged: {alt.alertTimestamp}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* VIEW 3: Audit New Blackspot Form */}
      {activeTab === 'new_audit' && (
        <form onSubmit={handleCreateBlackspot} className="space-y-6">
          {createdBlackspot && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>BLACKSPOT REGISTERED WITH GEOFENCE: {createdBlackspot.blackspotId}</span>
              </div>
              <p>
                Geofence activated for {createdBlackspot.locationName}. Warning radius: {createdBlackspot.geofenceRadiusMeters}m. Speed Limit: {createdBlackspot.advisorySpeedLimitKmph} km/h.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Geographic Blackspot Identification
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Blackspot Location Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">MoRTH Code</label>
                  <input
                    type="text"
                    value={morthCode}
                    onChange={(e) => setMorthCode(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Corridor Milestone (KM)</label>
                  <input
                    type="number"
                    value={km}
                    onChange={(e) => setKm(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Latitude</label>
                  <input
                    type="number"
                    step={0.0001}
                    value={lat}
                    onChange={(e) => setLat(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Longitude</label>
                  <input
                    type="number"
                    step={0.0001}
                    value={lon}
                    onChange={(e) => setLon(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Hazard Nature & Road Geometry</label>
                <textarea
                  rows={2}
                  value={hazard}
                  onChange={(e) => setHazard(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 font-sans"
                />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Fatality History & In-Cabin Warning Chime
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">3-Year Fatalities</label>
                  <input
                    type="number"
                    value={fatalities}
                    onChange={(e) => setFatalities(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-red-400 font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Advisory Speed Limit (KM/H)</label>
                  <input
                    type="number"
                    value={speedLimit}
                    onChange={(e) => setSpeedLimit(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">In-Cabin Speaker Voice Chime (Telugu/English)</label>
                <textarea
                  rows={2}
                  value={audioChime}
                  onChange={(e) => setAudioChime(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 font-sans"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Severity Classification</label>
                <select
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="CATEGORY_A_CRITICAL_FATALITY">Category A (High Fatality &gt;10 Lives)</option>
                  <option value="CATEGORY_B_FREQUENT_COLLISIONS">Category B (Frequent Collisions)</option>
                  <option value="CATEGORY_C_HIGH_SPEED_MERGE">Category C (High-Speed Flyover Ramp)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
              >
                <ShieldAlert className="w-4 h-4 text-gold-400" />
                <span>Publish MoRTH Geofence to Fleet AIS-140 Units</span>
              </button>
            </div>
          </div>
        </form>
      )}

    </div>
  );
};
