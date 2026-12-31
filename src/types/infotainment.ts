export type MediaLanguage = 'TELUGU' | 'HINDI' | 'ENGLISH' | 'TAMIL';

export type MediaCategory = 
  | 'BLOCKBUSTER_MOVIES' 
  | 'REGIONAL_MUSIC_ALBUMS' 
  | 'TRAVEL_DOCUMENTARIES' 
  | 'MEDITATION_SLEEP_AUDIO' 
  | 'HIGHWAY_SAFETY_GUIDE';

export interface MediaContentItem {
  id: string;
  title: string;
  language: MediaLanguage;
  category: MediaCategory;
  durationMinutes: number;
  streamingBitrateKbps: number;
  starCast: string;
  synopsis: string;
  viewCount: number;
}

export interface BerthPowerSocket {
  berthNumber: string; // e.g. L-01, U-01
  deck: 'LOWER_DECK' | 'UPPER_DECK';
  voltageVolts: number;
  currentAmperes: number;
  powerWatts: number;
  status: 'ACTIVE_NORMAL' | 'OVERLOAD_TRIPPED' | 'MANUAL_OFF';
  isUsbOccupied: boolean;
}

export interface AttendantCallRequest {
  id: string;
  berthNumber: string;
  passengerName: string;
  requestType: 'EXTRA_BLANKET_PILLOW' | 'DRINKING_WATER' | 'AC_TEMPERATURE_ADJUST' | 'MOTION_SICKNESS_BAG' | 'URGENT_ASSISTANCE';
  timestamp: string;
  status: 'PENDING_ATTENDANT' | 'ATTENDED_RESOLVED';
}
