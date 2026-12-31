import React, { useState, useEffect } from 'react';
import { useStore } from '../../hooks/useStore';
import { TerminalBay, PidsAnnouncement, AnnouncementType } from '../../types/terminal';
import { TerminalAnnouncementService } from '../../services/terminalService';
import { 
  Building, 
  Volume2, 
  VolumeX, 
  Play, 
  Square, 
  Clock, 
  Radio, 
  CheckCircle2, 
  AlertTriangle, 
  Languages, 
  Monitor, 
  ArrowRight,
  Bus as BusIcon,
  RefreshCw,
  BellRing
} from 'lucide-react';

const INITIAL_BAYS: TerminalBay[] = [
  {
    id: 'bay-1',
    bayNumber: 'Bay 01',
    terminalCode: 'MGBS_HYD',
    terminalName: 'Mahatma Gandhi Bus Station (MGBS), Hyderabad',
    platformWing: 'Wing A (Northbound)',
    currentStatus: 'COACH_BERTHED_BOARDING',
    berthedBusNumber: 'TS 09 UA 7788',
    berthedTripId: 'trip-1',
    routeDescription: 'Hyderabad (MGBS) → Vijayawada (PNBS)',
    scheduledDepartureTime: '21:30',
    berthedAtTimestamp: '21:00',
    clearanceDueTimestamp: '21:30',
    driverCaptainName: 'R. K. Verma',
    driverMobile: '+91 98480 12345',
  },
  {
    id: 'bay-2',
    bayNumber: 'Bay 02',
    terminalCode: 'MGBS_HYD',
    terminalName: 'Mahatma Gandhi Bus Station (MGBS), Hyderabad',
    platformWing: 'Wing A (Northbound)',
    currentStatus: 'FINAL_CALL_DOORS_CLOSING',
    berthedBusNumber: 'TS 07 UB 1122',
    berthedTripId: 'trip-2',
    routeDescription: 'Hyderabad (MGBS) → Visakhapatnam (RTC Complex)',
    scheduledDepartureTime: '21:15',
    berthedAtTimestamp: '20:45',
    clearanceDueTimestamp: '21:15',
    driverCaptainName: 'M. S. Murthy',
    driverMobile: '+91 94401 98765',
  },
  {
    id: 'bay-3',
    bayNumber: 'Bay 03',
    terminalCode: 'MGBS_HYD',
    terminalName: 'Mahatma Gandhi Bus Station (MGBS), Hyderabad',
    platformWing: 'Wing A (Northbound)',
    currentStatus: 'AVAILABLE_VACANT',
  },
  {
    id: 'bay-4',
    bayNumber: 'Bay 04',
    terminalCode: 'MGBS_HYD',
    terminalName: 'Mahatma Gandhi Bus Station (MGBS), Hyderabad',
    platformWing: 'Wing B (Highway South)',
    currentStatus: 'COACH_BERTHED_BOARDING',
    berthedBusNumber: 'TS 08 UB 9900',
    berthedTripId: 'trip-3',
    routeDescription: 'Hyderabad (MGBS) → Bengaluru (Majestic)',
    scheduledDepartureTime: '22:00',
    berthedAtTimestamp: '21:25',
    clearanceDueTimestamp: '22:00',
    driverCaptainName: 'S. N. Reddy',
    driverMobile: '+91 99887 66554',
  },
  {
    id: 'bay-5',
    bayNumber: 'Bay 05',
    terminalCode: 'MGBS_HYD',
    terminalName: 'Mahatma Gandhi Bus Station (MGBS), Hyderabad',
    platformWing: 'Wing B (Highway South)',
    currentStatus: 'AVAILABLE_VACANT',
  },
  {
    id: 'bay-6',
    bayNumber: 'Bay 06',
    terminalCode: 'MGBS_HYD',
    terminalName: 'Mahatma Gandhi Bus Station (MGBS), Hyderabad',
    platformWing: 'Wing B (Highway South)',
    currentStatus: 'OVERSTAY_CONGESTION_ALERT',
    berthedBusNumber: 'AP 16 TZ 4455',
    routeDescription: 'Transit Charter Holding',
    scheduledDepartureTime: '20:45',
    berthedAtTimestamp: '20:15',
    clearanceDueTimestamp: '20:45',
    driverCaptainName: 'D. Prasad',
    driverMobile: '+91 91234 56789',
  },
  {
    id: 'bay-7',
    bayNumber: 'Bay 07',
    terminalCode: 'MGBS_HYD',
    terminalName: 'Mahatma Gandhi Bus Station (MGBS), Hyderabad',
    platformWing: 'Wing C (Interstate Premium)',
    currentStatus: 'AVAILABLE_VACANT',
  },
  {
    id: 'bay-8',
    bayNumber: 'Bay 08',
    terminalCode: 'MGBS_HYD',
    terminalName: 'Mahatma Gandhi Bus Station (MGBS), Hyderabad',
    platformWing: 'Wing C (Interstate Premium)',
    currentStatus: 'COACH_BERTHED_BOARDING',
    berthedBusNumber: 'TS 09 UA 5566',
    routeDescription: 'Hyderabad (MGBS) → Tirupati (Central)',
    scheduledDepartureTime: '22:15',
    berthedAtTimestamp: '21:40',
    clearanceDueTimestamp: '22:15',
    driverCaptainName: 'G. Srinivas',
    driverMobile: '+91 98765 43210',
  },
];

export const TerminalBayManager: React.FC = () => {
  const { trips } = useStore();
  const [bays, setBays] = useState<TerminalBay[]>(INITIAL_BAYS);
  const [selectedBayId, setSelectedBayId] = useState<string>('bay-1');
  const [activeTab, setActiveTab] = useState<'bay_matrix' | 'pas_synthesizer' | 'pids_display'>('bay_matrix');
  const [announcementType, setAnnouncementType] = useState<AnnouncementType>('FIRST_BOARDING_CALL');
  const [selectedLanguage, setSelectedLanguage] = useState<'ENGLISH' | 'TELUGU' | 'HINDI'>('ENGLISH');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [broadcastLog, setBroadcastLog] = useState<string[]>([]);

  const selectedBay = bays.find((b) => b.id === selectedBayId) || bays[0];

  // Generate dynamic announcements based on selected bay
  const announcements = TerminalAnnouncementService.generateAnnouncementScripts({
    serviceNumber: selectedBay.berthedTripId ? 'GM-9841' : 'GM-7720',
    destinationCity: selectedBay.routeDescription ? selectedBay.routeDescription.split('→')[1]?.trim() || 'Vijayawada' : 'Vijayawada',
    scheduledTime: selectedBay.scheduledDepartureTime || '21:30',
    bayNumber: selectedBay.bayNumber,
    busNumber: selectedBay.berthedBusNumber || 'TS 09 UA 7788',
    announcementType,
  });

  const handlePlayAnnouncement = async () => {
    setIsPlayingAudio(true);
    let textToSpeak = announcements.scriptEnglish;
    let langCode = 'en-IN';

    if (selectedLanguage === 'TELUGU') {
      textToSpeak = announcements.scriptTelugu;
      langCode = 'te-IN';
    } else if (selectedLanguage === 'HINDI') {
      textToSpeak = announcements.scriptHindi;
      langCode = 'hi-IN';
    }

    try {
      await TerminalAnnouncementService.playAudioAnnouncement(textToSpeak, langCode);
    } finally {
      setIsPlayingAudio(false);
      setBroadcastLog([
        `[${new Date().toLocaleTimeString()}] Broadcasted ${announcementType} on ${selectedBay.bayNumber} (${selectedLanguage})`,
        ...broadcastLog.slice(0, 7),
      ]);
    }
  };

  const handleStopAudio = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(false);
  };

  const getStatusBadge = (status: TerminalBay['currentStatus']) => {
    switch (status) {
      case 'COACH_BERTHED_BOARDING':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-950 text-emerald-400 border border-emerald-800">BOARDING</span>;
      case 'FINAL_CALL_DOORS_CLOSING':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-950 text-amber-400 border border-amber-800 animate-pulse">FINAL CALL</span>;
      case 'OVERSTAY_CONGESTION_ALERT':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-red-950 text-red-400 border border-red-800">BAY OVERSTAY</span>;
      default:
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-charcoal-800 text-charcoal-400">VACANT</span>;
    }
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Building className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Terminal Bay Berthing, Automated Public Address (PAS) & PIDS Display Board
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Platform bay congestion control, multi-lingual audio announcements (EN / TE / HI) & electronic departure boards
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('bay_matrix')}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'bay_matrix'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Terminal Bays ({bays.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('pas_synthesizer')}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1.5 ${
              activeTab === 'pas_synthesizer'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Volume2 className="w-3.5 h-3.5 text-gold-400" />
            <span>Audio PAS Synthesizer</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('pids_display')}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1.5 ${
              activeTab === 'pids_display'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Monitor className="w-3.5 h-3.5 text-gold-400" />
            <span>PIDS Flight Display</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Terminal Platform Bay Matrix */}
      {activeTab === 'bay_matrix' && (
        <div className="space-y-6">
          <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800 flex items-center justify-between text-xs font-mono">
            <div className="flex items-center space-x-2">
              <span className="text-charcoal-400">Terminal Facility:</span>
              <strong className="text-gold-400">{bays[0].terminalName}</strong>
            </div>
            <div className="text-emerald-400 font-bold">
              Bay Clearance Enforcement: 25 MIN MAXIMUM BERTHING
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {bays.map((bay) => {
              const isSelected = bay.id === selectedBay.id;

              return (
                <button
                  key={bay.id}
                  type="button"
                  onClick={() => setSelectedBayId(bay.id)}
                  className={`p-4 rounded-xl border text-left transition space-y-3 ${
                    isSelected
                      ? 'border-gold-400 bg-charcoal-950 shadow-xl ring-1 ring-gold-400/50'
                      : bay.currentStatus === 'OVERSTAY_CONGESTION_ALERT'
                      ? 'border-red-800/80 bg-red-950/20 hover:bg-charcoal-950'
                      : 'border-charcoal-800 bg-charcoal-950 hover:bg-charcoal-850'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black text-ivory-100 font-mono tracking-wide">{bay.bayNumber}</span>
                    {getStatusBadge(bay.currentStatus)}
                  </div>

                  {bay.berthedBusNumber ? (
                    <div className="space-y-1.5 font-mono text-xs">
                      <div className="flex items-center space-x-1 text-gold-400 font-bold">
                        <BusIcon className="w-3.5 h-3.5" />
                        <span>{bay.berthedBusNumber}</span>
                      </div>
                      <div className="text-[11px] text-charcoal-300 font-sans truncate">
                        {bay.routeDescription}
                      </div>
                      <div className="flex justify-between text-[10px] text-charcoal-400 pt-1 border-t border-charcoal-850">
                        <span>Departure: <strong>{bay.scheduledDepartureTime}</strong></span>
                        <span>Captain: {bay.driverCaptainName?.split(' ')[0]}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="py-4 text-center text-[11px] font-mono text-charcoal-500">
                      Platform Ready for Staging
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Selected Bay Detail Drawer */}
          {selectedBay && selectedBay.berthedBusNumber && (
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono">
              <div className="space-y-1">
                <span className="text-[10px] uppercase text-gold-400 font-bold block">
                  Active Platform Control &bull; {selectedBay.bayNumber}
                </span>
                <div className="text-sm font-bold text-ivory-100">
                  {selectedBay.berthedBusNumber} &bull; {selectedBay.routeDescription}
                </div>
                <div className="text-charcoal-400 text-[11px]">
                  Captain: <strong>{selectedBay.driverCaptainName}</strong> ({selectedBay.driverMobile}) &bull; Scheduled Departure: <strong className="text-emerald-400">{selectedBay.scheduledDepartureTime}</strong>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('pas_synthesizer');
                    setAnnouncementType('FIRST_BOARDING_CALL');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold flex items-center space-x-1.5 transition"
                >
                  <Volume2 className="w-3.5 h-3.5 text-gold-400" />
                  <span>Broadcast Boarding Announcement</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* VIEW 2: Public Address System (PAS) Multi-Lingual Synthesizer */}
      {activeTab === 'pas_synthesizer' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Announcement Config */}
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-4">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Audio Announcement Configuration
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Target Bay</label>
                <select
                  value={selectedBayId}
                  onChange={(e) => setSelectedBayId(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                >
                  {bays.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.bayNumber} &bull; {b.berthedBusNumber || 'Vacant'} ({b.routeDescription || 'Unassigned'})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Announcement Type</label>
                <select
                  value={announcementType}
                  onChange={(e) => setAnnouncementType(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                >
                  <option value="FIRST_BOARDING_CALL">First Boarding Call (Boarding Started)</option>
                  <option value="FINAL_CALL_IMMINENT_DEPARTURE">Final Call (Doors Closing in 2 Mins)</option>
                  <option value="BAY_CHANGE_URGENT_NOTICE">Urgent Bay Change Advisory</option>
                  <option value="DELAY_ADVISORY">Highway Traffic Delay Advisory</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Broadcast Language</label>
                <div className="grid grid-cols-3 gap-1.5 text-xs font-mono">
                  {(['ENGLISH', 'TELUGU', 'HINDI'] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setSelectedLanguage(lang)}
                      className={`p-2 rounded-lg font-bold transition text-center ${
                        selectedLanguage === lang
                          ? 'bg-burgundy-800 text-ivory-100'
                          : 'bg-charcoal-900 text-charcoal-400 hover:text-ivory-100'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Announcement Script Preview & Player */}
            <div className="md:col-span-2 p-5 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-4">
              <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
                <div className="flex items-center space-x-2">
                  <Languages className="w-4 h-4 text-gold-400" />
                  <h3 className="text-xs font-bold text-ivory-100 uppercase tracking-wider font-mono">
                    Statutory Announcement Script &bull; {selectedLanguage}
                  </h3>
                </div>

                <div className="flex items-center space-x-2">
                  {isPlayingAudio ? (
                    <button
                      type="button"
                      onClick={handleStopAudio}
                      className="px-4 py-2 rounded-xl bg-red-800 hover:bg-red-700 text-ivory-100 font-bold text-xs flex items-center space-x-1.5 transition animate-pulse"
                    >
                      <Square className="w-3.5 h-3.5 fill-current" />
                      <span>Stop Broadcast</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handlePlayAnnouncement}
                      className="px-5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-ivory-100 font-bold text-xs flex items-center space-x-2 shadow-md transition"
                    >
                      <Play className="w-3.5 h-3.5 fill-current text-gold-400" />
                      <span>Synthesize & Broadcast Voice</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Script Text Box */}
              <div className="p-4 rounded-xl bg-charcoal-900 border border-charcoal-800 text-sm leading-relaxed text-ivory-100 font-sans min-h-[120px]">
                {selectedLanguage === 'ENGLISH' && announcements.scriptEnglish}
                {selectedLanguage === 'TELUGU' && announcements.scriptTelugu}
                {selectedLanguage === 'HINDI' && announcements.scriptHindi}
              </div>

              {/* Broadcast Log */}
              {broadcastLog.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-charcoal-800">
                  <div className="text-[10px] font-mono text-charcoal-400 uppercase tracking-wider">
                    Recent PA Transmission Log:
                  </div>
                  {broadcastLog.map((log, i) => (
                    <div key={i} className="text-[11px] font-mono text-charcoal-300">
                      {log}
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* VIEW 3: Flight-Style High Contrast PIDS Departure Display */}
      {activeTab === 'pids_display' && (
        <div className="p-6 rounded-2xl bg-black border-2 border-charcoal-700 shadow-2xl space-y-4">
          <div className="flex items-center justify-between border-b-2 border-charcoal-800 pb-4">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 rounded-full bg-amber-400 animate-ping" />
              <h3 className="text-lg font-black text-amber-400 tracking-widest font-mono uppercase">
                GATIMARG INTERSTATE EXPRESS &bull; DEPARTURES
              </h3>
            </div>
            <div className="text-right font-mono text-xs text-amber-400">
              TERMINAL: MGBS HYDERABAD &bull; SYSTEM CLOCK: 21:05 IST
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full font-mono text-xs">
              <thead className="text-amber-500/80 border-b border-charcoal-800 uppercase text-[11px] tracking-wider">
                <tr>
                  <th className="py-2.5 text-left">TIME</th>
                  <th className="py-2.5 text-left">SERVICE</th>
                  <th className="py-2.5 text-left">DESTINATION</th>
                  <th className="py-2.5 text-left">COACH REG.</th>
                  <th className="py-2.5 text-center">BAY</th>
                  <th className="py-2.5 text-right">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-900 text-amber-300">
                {bays.filter((b) => b.berthedBusNumber).map((b) => (
                  <tr key={b.id} className="hover:bg-charcoal-950 font-bold">
                    <td className="py-3 text-ivory-100 text-sm">{b.scheduledDepartureTime}</td>
                    <td className="py-3 text-gold-400">GM-9841</td>
                    <td className="py-3 text-ivory-100 text-sm">
                      {b.routeDescription ? b.routeDescription.split('→')[1]?.trim() : 'VIJAYAWADA'}
                    </td>
                    <td className="py-3 text-charcoal-300">{b.berthedBusNumber}</td>
                    <td className="py-3 text-center text-sm font-black text-amber-400 bg-charcoal-950/80 rounded">
                      {b.bayNumber}
                    </td>
                    <td className="py-3 text-right">
                      {b.currentStatus === 'COACH_BERTHED_BOARDING' && (
                        <span className="text-emerald-400 tracking-wider">BOARDING NOW</span>
                      )}
                      {b.currentStatus === 'FINAL_CALL_DOORS_CLOSING' && (
                        <span className="text-red-400 tracking-wider animate-pulse">GATE CLOSING</span>
                      )}
                      {b.currentStatus === 'OVERSTAY_CONGESTION_ALERT' && (
                        <span className="text-amber-500 tracking-wider">DELAYED</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};

