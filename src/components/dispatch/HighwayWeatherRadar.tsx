import React, { useState } from 'react';
import {
  HighwayWeatherStation,
  HighwayWeatherAdvisoryNotice,
  WeatherSeverityLevel,
  WeatherHazardType,
} from '../../types/highwayWeather';
import {
  INITIAL_WEATHER_STATIONS,
  INITIAL_WEATHER_ADVISORIES,
  HighwayWeatherService,
} from '../../services/highwayWeatherService';
import {
  CloudRain,
  CloudFog,
  Wind,
  Sun,
  AlertTriangle,
  Radio,
  Send,
  CheckCircle2,
  Thermometer,
  Gauge,
  Navigation,
  Eye,
  Plus,
} from 'lucide-react';

export const HighwayWeatherRadar: React.FC = () => {
  const [stations, setStations] = useState<HighwayWeatherStation[]>(INITIAL_WEATHER_STATIONS);
  const [advisories, setAdvisories] = useState<HighwayWeatherAdvisoryNotice[]>(INITIAL_WEATHER_ADVISORIES);
  const [activeTab, setActiveTab] = useState<'stations' | 'advisories' | 'new_advisory'>('stations');

  // Form State
  const [selectedSegment, setSelectedSegment] = useState('KM 135 to KM 180 (Suryapet to Kodad NH-65)');
  const [hazardType, setHazardType] = useState<WeatherHazardType>('DENSE_FOG_REDUCED_VISIBILITY');
  const [severity, setSeverity] = useState<WeatherSeverityLevel>('SEVERE_WARNING');
  const [headline, setHeadline] = useState('Dense Krishna River Fog: Visibility throttled under 200m');
  const [instructions, setInstructions] = useState('Maintain low-beam fog lights, limit speeds to 40 km/h, and increase following distance.');
  const [broadcastSms, setBroadcastSms] = useState(true);
  const [broadcastPush, setBroadcastPush] = useState(true);
  const [createdAdvisory, setCreatedAdvisory] = useState<HighwayWeatherAdvisoryNotice | null>(null);

  const handleIssueAdvisory = (e: React.FormEvent) => {
    e.preventDefault();
    const advCode = `WX-ADV-NH65-08${Math.floor(10 + Math.random() * 90)}`;

    const newAdv: HighwayWeatherAdvisoryNotice = {
      id: `adv-${Date.now()}`,
      advisoryCode: advCode,
      highwaySegment: selectedSegment,
      hazardType,
      severityLevel: severity,
      headlineSummary: headline,
      detailedActionInstructions: instructions,
      affectedTripIds: ['trp-hyd-vja-01', 'trp-vja-hyd-02'],
      driverSmsBroadcasted: broadcastSms,
      passengerAppPushSent: broadcastPush,
      issuedTimestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
      validUntil: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString().replace('T', ' ').substring(0, 16) + ' IST',
      status: 'ACTIVE_BROADCASTING',
    };

    setAdvisories([newAdv, ...advisories]);
    setCreatedAdvisory(newAdv);
  };

  const handleResolveAdvisory = (id: string) => {
    setAdvisories(
      advisories.map((a) => (a.id === id ? { ...a, status: 'RESOLVED_ALL_CLEAR' } : a))
    );
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <CloudRain className="w-5 h-5 text-blue-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Live Highway Weather Radar, Fog Sensors & Extreme Climate Advisory
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            NH-65 Optical visibility sensors (ROR), monsoon precipitation gauges & automated driver hazard broadcast
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('stations'); setCreatedAdvisory(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'stations'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Corridor Sensor Stations ({stations.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('advisories'); setCreatedAdvisory(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'advisories'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <span>Live Weather Advisories</span>
            {advisories.some((a) => a.status === 'ACTIVE_BROADCASTING') && (
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
            )}
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_advisory'); setCreatedAdvisory(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_advisory'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Issue Weather Advisory</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Highway Sensor Stations Matrix */}
      {activeTab === 'stations' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          {stations.map((st) => {
            const badge = HighwayWeatherService.getSeverityBadge(st.severityLevel);
            const delayMin = HighwayWeatherService.calculateWeatherDelayMinutes(st);
            return (
              <div
                key={st.stationId}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{st.highwayCorridor} &bull; KM {st.corridorKilometerMarker}</span>
                    <h4 className="text-sm font-bold text-ivory-100 mt-0.5">{st.stationName}</h4>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${badge.classes}`}>
                    {badge.label}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2 text-center p-3 rounded-xl bg-charcoal-900 border border-charcoal-800">
                  <div>
                    <span className="text-charcoal-400 block text-[10px]">Temp</span>
                    <strong className="text-ivory-100">{st.temperatureCelsius}°C</strong>
                  </div>
                  <div>
                    <span className="text-charcoal-400 block text-[10px]">Humidity</span>
                    <strong className="text-ivory-100">{st.humidityPercent}%</strong>
                  </div>
                  <div>
                    <span className="text-charcoal-400 block text-[10px]">Rainfall</span>
                    <strong className={st.rainfallMmPerHour > 10 ? 'text-blue-400 font-bold' : 'text-ivory-100'}>
                      {st.rainfallMmPerHour} mm/h
                    </strong>
                  </div>
                  <div>
                    <span className="text-charcoal-400 block text-[10px]">Visibility</span>
                    <strong className={st.opticalVisibilityMeters < 500 ? 'text-amber-400 font-bold' : 'text-emerald-400'}>
                      {st.opticalVisibilityMeters}m
                    </strong>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1.5 text-[11px]">
                  <div className="flex justify-between text-charcoal-400">
                    <span>Road Surface:</span>
                    <strong className="text-gold-400">{st.roadSurfaceCondition.replace(/_/g, ' ')}</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Crosswind Speed:</span>
                    <span className="text-ivory-100">{st.windSpeedKmph} km/h</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Recommended Speed Limit:</span>
                    <strong className="text-emerald-400">{st.speedLimitRecommendationKmph} km/h</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Weather Induced Speed Buffer:</span>
                    <span className={delayMin > 0 ? 'text-amber-400 font-bold' : 'text-charcoal-500'}>
                      {delayMin > 0 ? `+${delayMin} mins delay` : 'No delay'}
                    </span>
                  </div>
                </div>

                <div className="text-[10px] text-charcoal-500 pt-1">
                  Telemetry Updated: {st.lastTelemetryTimestamp}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW 2: Active Advisories Broadcast */}
      {activeTab === 'advisories' && (
        <div className="space-y-4 font-mono text-xs">
          {advisories.map((adv) => (
            <div
              key={adv.id}
              className={`p-5 rounded-2xl border space-y-3 ${
                adv.status === 'ACTIVE_BROADCASTING'
                  ? 'bg-charcoal-950 border-amber-800/80'
                  : 'bg-charcoal-950 border-charcoal-800'
              }`}
            >
              <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                <div>
                  <span className="text-xs font-bold text-amber-400">{adv.advisoryCode}</span>
                  <h4 className="text-sm font-bold text-ivory-100 mt-0.5">{adv.headlineSummary}</h4>
                  <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                    Segment: <strong className="text-ivory-200">{adv.highwaySegment}</strong> &bull; Valid Until: {adv.validUntil}
                  </div>
                </div>

                <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                  adv.status === 'ACTIVE_BROADCASTING'
                    ? 'bg-amber-950 text-amber-400 border border-amber-800 animate-pulse'
                    : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                }`}>
                  {adv.status.replace(/_/g, ' ')}
                </span>
              </div>

              <p className="text-[11px] text-charcoal-300 font-sans bg-charcoal-900 p-3 rounded-xl border border-charcoal-850">
                {adv.detailedActionInstructions}
              </p>

              <div className="flex items-center justify-between pt-1 text-[10px]">
                <div className="flex space-x-3 text-emerald-400">
                  {adv.driverSmsBroadcasted && <span>&bull; Driver SMS Sent</span>}
                  {adv.passengerAppPushSent && <span>&bull; Passenger Push Dispatched</span>}
                </div>

                {adv.status === 'ACTIVE_BROADCASTING' && (
                  <button
                    type="button"
                    onClick={() => handleResolveAdvisory(adv.id)}
                    className="px-3 py-1 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-ivory-100 font-bold transition flex items-center space-x-1"
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Broadcast Weather Cleared (All-Clear)</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* VIEW 3: Issue Advisory Form */}
      {activeTab === 'new_advisory' && (
        <form onSubmit={handleIssueAdvisory} className="space-y-4">
          {createdAdvisory && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>WEATHER ADVISORY TRANSMITTED: {createdAdvisory.advisoryCode}</span>
              </div>
              <p>{createdAdvisory.headlineSummary}</p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Hazard Type & Highway Corridor Segment
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Highway Segment</label>
                <input
                  type="text"
                  value={selectedSegment}
                  onChange={(e) => setSelectedSegment(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Hazard Category</label>
                  <select
                    value={hazardType}
                    onChange={(e) => setHazardType(e.target.value as any)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  >
                    <option value="DENSE_FOG_REDUCED_VISIBILITY">Dense Fog / Low Visibility</option>
                    <option value="HEAVY_MONSOON_TORRENTIAL_RAIN">Heavy Torrential Monsoon</option>
                    <option value="WATERLOGGED_CAUSEWAY_FLOOD">Waterlogged Causeway Flood</option>
                    <option value="HIGH_WIND_GUSTS_MULTI_AXLE_RISK">High Wind Gusts (Multi-Axle)</option>
                    <option value="HEATWAVE_TYRE_BURST_HAZARD">Heatwave Tyre Burst Hazard</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Severity Level</label>
                  <select
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value as any)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-bold font-mono"
                  >
                    <option value="ADVISORY_CAUTION">Advisory Caution</option>
                    <option value="SEVERE_WARNING">Severe Warning</option>
                    <option value="EMERGENCY_STOP">Emergency Stop / Halt</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Advisory Headline</label>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Driver Safety Action Instructions</label>
                <textarea
                  rows={2}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 font-sans"
                />
              </div>

              <div className="flex items-center space-x-4 pt-1">
                <label className="flex items-center space-x-1.5 text-xs text-ivory-200">
                  <input
                    type="checkbox"
                    checked={broadcastSms}
                    onChange={(e) => setBroadcastSms(e.target.checked)}
                    className="rounded bg-charcoal-900 border-charcoal-700 text-gold-500"
                  />
                  <span>SMS All En-Route Captains</span>
                </label>
                <label className="flex items-center space-x-1.5 text-xs text-ivory-200">
                  <input
                    type="checkbox"
                    checked={broadcastPush}
                    onChange={(e) => setBroadcastPush(e.target.checked)}
                    className="rounded bg-charcoal-900 border-charcoal-700 text-gold-500"
                  />
                  <span>Passenger App In-App Push</span>
                </label>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                  Automated Advisory Broadcast Preview
                </h3>
                <div className="p-4 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-2 mt-3">
                  <div className="text-gold-400 font-bold">[GATIMARG HIGHWAY ALERT]</div>
                  <div className="text-ivory-100 font-bold">{headline}</div>
                  <div className="text-charcoal-300 text-[11px] font-sans">{instructions}</div>
                  <div className="text-[10px] text-charcoal-500 pt-2 border-t border-charcoal-800">
                    Triggered by India Meteorological Dept (IMD) + Optical Fog Telemetry
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
              >
                <Radio className="w-4 h-4 text-gold-400" />
                <span>Transmit Real-Time Weather Advisory Broadcast</span>
              </button>
            </div>
          </div>
        </form>
      )}

    </div>
  );
};
