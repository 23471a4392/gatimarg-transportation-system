import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { MediaContentItem, BerthPowerSocket, AttendantCallRequest, MediaLanguage } from '../../types/infotainment';
import { MEDIA_CATALOG, OnboardInfotainmentService } from '../../services/infotainmentService';
import { 
  Wifi, 
  Film, 
  Zap, 
  Bell, 
  CheckCircle2, 
  AlertTriangle, 
  Search, 
  Play, 
  RefreshCw, 
  Radio, 
  Headphones, 
  Volume2, 
  Tv, 
  Moon, 
  Layers,
  Power
} from 'lucide-react';

const INITIAL_REQUESTS: AttendantCallRequest[] = [
  {
    id: 'req-1',
    berthNumber: 'L-06',
    passengerName: 'K. Rajesh Kumar',
    requestType: 'EXTRA_BLANKET_PILLOW',
    timestamp: '2026-09-03 23:15 IST',
    status: 'ATTENDED_RESOLVED',
  },
  {
    id: 'req-2',
    berthNumber: 'U-11',
    passengerName: 'Pooja Sharma',
    requestType: 'AC_TEMPERATURE_ADJUST',
    timestamp: '2026-09-03 23:42 IST',
    status: 'PENDING_ATTENDANT',
  },
  {
    id: 'req-3',
    berthNumber: 'L-14',
    passengerName: 'M. S. Rao',
    requestType: 'DRINKING_WATER',
    timestamp: '2026-09-03 23:50 IST',
    status: 'PENDING_ATTENDANT',
  },
];

export const OnboardInfotainmentPortal: React.FC = () => {
  const [catalog] = useState<MediaContentItem[]>(MEDIA_CATALOG);
  const [sockets, setSockets] = useState<BerthPowerSocket[]>(OnboardInfotainmentService.generateInitialBerthSockets());
  const [attendantRequests, setAttendantRequests] = useState<AttendantCallRequest[]>(INITIAL_REQUESTS);
  const [activeTab, setActiveTab] = useState<'streaming' | 'power_grid' | 'attendant_chime'>('streaming');
  const [selectedLanguage, setSelectedLanguage] = useState<MediaLanguage | 'ALL'>('ALL');
  const [activeMedia, setActiveMedia] = useState<MediaContentItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Call Attendant Form State
  const [callBerth, setCallBerth] = useState('L-08');
  const [callPax, setCallPax] = useState('Ananya Rao');
  const [callType, setCallType] = useState<AttendantCallRequest['requestType']>('EXTRA_BLANKET_PILLOW');
  const [callSuccess, setCallSuccess] = useState<string | null>(null);

  const handleResetSocket = (berthNum: string) => {
    setSockets(
      sockets.map((s) =>
        s.berthNumber === berthNum
          ? { ...s, status: 'ACTIVE_NORMAL', voltageVolts: 230, powerWatts: 35 }
          : s
      )
    );
    alert(`Reset circuit breaker for Berth ${berthNum}. 230V AC power restored.`);
  };

  const handleCreateCallRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const newReq: AttendantCallRequest = {
      id: `req-${Date.now()}`,
      berthNumber: callBerth,
      passengerName: callPax,
      requestType: callType,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
      status: 'PENDING_ATTENDANT',
    };

    setAttendantRequests([newReq, ...attendantRequests]);
    setCallSuccess(`Conductor notified for Berth ${callBerth}. Attendant dispatched.`);
  };

  const handleResolveCall = (reqId: string) => {
    setAttendantRequests(
      attendantRequests.map((r) =>
        r.id === reqId ? { ...r, status: 'ATTENDED_RESOLVED' } : r
      )
    );
  };

  const filteredMedia = catalog.filter((m) => {
    const matchesLang = selectedLanguage === 'ALL' || m.language === selectedLanguage;
    const matchesQ = m.title.toLowerCase().includes(searchQuery.toLowerCase()) || m.starCast.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesLang && matchesQ;
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Wifi className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              GatiMarg AirConnect 5G: Local Media Streaming & In-Berth Smart Power
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Zero-data local Wi-Fi Tollywood/Bollywood streaming server, 30-berth 230V USB telemetry & digital attendant chime
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('streaming'); setCallSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1.5 ${
              activeTab === 'streaming'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Film className="w-3.5 h-3.5 text-gold-400" />
            <span>Wi-Fi Media Hub</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('power_grid'); setCallSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1.5 ${
              activeTab === 'power_grid'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Berth Power Grid (30)</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('attendant_chime'); setCallSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1.5 ${
              activeTab === 'attendant_chime'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Bell className="w-3.5 h-3.5 text-blue-400" />
            <span>Attendant Calls ({attendantRequests.filter((r) => r.status === 'PENDING_ATTENDANT').length})</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Local Media Streaming Player */}
      {activeTab === 'streaming' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-charcoal-500 absolute left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search movies, cast, documentaries..."
                className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
              />
            </div>

            <div className="flex items-center space-x-1 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
              {(['ALL', 'TELUGU', 'HINDI', 'ENGLISH'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setSelectedLanguage(lang)}
                  className={`px-3 py-1 rounded-lg font-mono font-bold transition ${
                    selectedLanguage === lang
                      ? 'bg-charcoal-800 text-gold-400 shadow-sm'
                      : 'text-charcoal-400 hover:text-ivory-100'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMedia.map((media) => (
              <div
                key={media.id}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase bg-charcoal-900 text-gold-400 border border-charcoal-800">
                      {media.category.replace(/_/g, ' ')} &bull; {media.language}
                    </span>
                    <span className="text-[10px] font-mono text-charcoal-400">{media.durationMinutes} mins</span>
                  </div>

                  <h3 className="text-base font-bold text-ivory-100">{media.title}</h3>
                  <div className="text-[11px] text-charcoal-400 font-sans">
                    Starring: <strong className="text-charcoal-300">{media.starCast}</strong>
                  </div>
                  <p className="text-xs text-charcoal-300 font-sans line-clamp-2">{media.synopsis}</p>
                </div>

                <div className="pt-3 border-t border-charcoal-850 flex items-center justify-between text-xs">
                  <span className="text-[10px] font-mono text-emerald-400">Local 5GHz Stream ({media.streamingBitrateKbps} Kbps)</span>
                  <button
                    type="button"
                    onClick={() => setActiveMedia(media)}
                    className="px-3 py-1.5 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold flex items-center space-x-1.5 shadow-sm transition"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Watch Now</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Media Player Modal */}
          {activeMedia && (
            <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/85 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="w-full max-w-2xl bg-charcoal-900 border border-charcoal-750 rounded-2xl p-6 shadow-2xl space-y-4 text-ivory-100">
                <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
                  <div className="flex items-center space-x-2">
                    <Tv className="w-5 h-5 text-gold-400" />
                    <h3 className="text-base font-bold text-ivory-100">{activeMedia.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveMedia(null)}
                    className="p-1 text-charcoal-400 hover:text-ivory-100 font-bold"
                  >
                    ✕
                  </button>
                </div>

                {/* Simulated In-Coach Video Frame */}
                <div className="aspect-video bg-charcoal-950 rounded-xl border border-charcoal-800 flex flex-col items-center justify-center p-6 text-center space-y-3 relative overflow-hidden">
                  <div className="w-16 h-16 rounded-full bg-burgundy-900/60 border border-burgundy-700 flex items-center justify-center">
                    <Play className="w-8 h-8 fill-gold-400 text-gold-400 ml-1" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-ivory-100">{activeMedia.title}</h4>
                    <p className="text-xs text-charcoal-400 mt-0.5">
                      Direct High-Bandwidth Streaming from Coach Local NVMe Media Server
                    </p>
                  </div>
                  <div className="text-[10px] font-mono text-emerald-400 bg-charcoal-900 px-3 py-1 rounded-full border border-emerald-900">
                    Bitrate: {activeMedia.streamingBitrateKbps} Kbps &bull; Zero Cellular Mobile Data Consumed
                  </div>
                </div>

                <div className="text-xs text-charcoal-300">
                  {activeMedia.synopsis}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* VIEW 2: 30-Berth Smart Electrical Power Grid */}
      {activeTab === 'power_grid' && (
        <div className="space-y-4">
          <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
            <div>
              <span className="text-gold-400 font-bold">Coach Inverter 230V AC Pure Sine Wave & 65W USB-C Bus</span>
              <p className="text-charcoal-400 text-[11px]">Individual electronic fuse protection for each lower and upper berth</p>
            </div>
            <div className="flex items-center space-x-3 text-[11px]">
              <span className="flex items-center space-x-1 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                <span>Normal ({sockets.filter((s) => s.status === 'ACTIVE_NORMAL').length})</span>
              </span>
              <span className="flex items-center space-x-1 text-red-400">
                <span className="w-2 h-2 rounded-full bg-red-400 inline-block" />
                <span>Tripped ({sockets.filter((s) => s.status === 'OVERLOAD_TRIPPED').length})</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-6 gap-2.5">
            {sockets.map((s) => (
              <div
                key={s.berthNumber}
                className={`p-3 rounded-xl border text-xs font-mono space-y-1.5 ${
                  s.status === 'OVERLOAD_TRIPPED'
                    ? 'bg-red-950/40 border-red-700 ring-1 ring-red-700/50'
                    : 'bg-charcoal-950 border-charcoal-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <strong className="text-gold-400 font-bold">{s.berthNumber}</strong>
                  <span className={`w-2 h-2 rounded-full ${s.status === 'ACTIVE_NORMAL' ? 'bg-emerald-400' : 'bg-red-500 animate-ping'}`} />
                </div>

                <div className="text-[10px] space-y-0.5 text-charcoal-400">
                  <div>Voltage: <strong className="text-ivory-100">{s.voltageVolts}V</strong></div>
                  <div>Power: <strong className="text-ivory-100">{s.powerWatts}W</strong></div>
                  <div>USB-C: <span className={s.isUsbOccupied ? 'text-emerald-400' : 'text-charcoal-500'}>{s.isUsbOccupied ? 'Charging' : 'Idle'}</span></div>
                </div>

                {s.status === 'OVERLOAD_TRIPPED' && (
                  <button
                    type="button"
                    onClick={() => handleResetSocket(s.berthNumber)}
                    className="w-full py-1 rounded bg-red-900 hover:bg-red-800 text-ivory-100 font-bold text-[10px] flex items-center justify-center space-x-1"
                  >
                    <Power className="w-3 h-3" />
                    <span>Reset Trip</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 3: Attendant Chime Console */}
      {activeTab === 'attendant_chime' && (
        <div className="space-y-4">
          {callSuccess && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-1 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>ATTENDANT CALL DISPATCHED</span>
              </div>
              <p>{callSuccess}</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Call Attendant Form (Passenger Facing) */}
            <form onSubmit={handleCreateCallRequest} className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Passenger In-Berth Call Switch
              </h3>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Berth Number</label>
                  <input
                    type="text"
                    value={callBerth}
                    onChange={(e) => setCallBerth(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Passenger Name</label>
                  <input
                    type="text"
                    value={callPax}
                    onChange={(e) => setCallPax(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Request Category</label>
                <select
                  value={callType}
                  onChange={(e) => setCallType(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="EXTRA_BLANKET_PILLOW">Extra Sanitized Blanket / Pillow</option>
                  <option value="DRINKING_WATER">Complimentary Sealed Water Bottle</option>
                  <option value="AC_TEMPERATURE_ADJUST">Adjust Berth AC Vent Temperature</option>
                  <option value="MOTION_SICKNESS_BAG">Motion Sickness Bag / First Aid</option>
                  <option value="URGENT_ASSISTANCE">Urgent Personal Assistance</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
              >
                <Bell className="w-4 h-4 text-gold-400" />
                <span>Ring Conductor Call Chime</span>
              </button>
            </form>

            {/* Conductor Attendant Log */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Conductor Cabin Chime Monitor
              </h3>

              <div className="space-y-2">
                {attendantRequests.map((req) => (
                  <div
                    key={req.id}
                    className={`p-3.5 rounded-xl border flex items-center justify-between text-xs ${
                      req.status === 'PENDING_ATTENDANT'
                        ? 'bg-blue-950/40 border-blue-700 ring-1 ring-blue-700/40'
                        : 'bg-charcoal-950 border-charcoal-800'
                    }`}
                  >
                    <div>
                      <div className="flex items-center space-x-2">
                        <strong className="text-gold-400 font-mono text-sm">Berth {req.berthNumber}</strong>
                        <span className="text-ivory-100 font-bold">{req.passengerName}</span>
                      </div>
                      <div className="text-[11px] text-charcoal-400 mt-0.5">
                        {req.requestType.replace(/_/g, ' ')} &bull; {req.timestamp}
                      </div>
                    </div>

                    {req.status === 'PENDING_ATTENDANT' ? (
                      <button
                        type="button"
                        onClick={() => handleResolveCall(req.id)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-ivory-100 font-bold text-xs transition"
                      >
                        Mark Attended
                      </button>
                    ) : (
                      <span className="text-emerald-400 text-xs font-bold flex items-center space-x-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Resolved</span>
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
