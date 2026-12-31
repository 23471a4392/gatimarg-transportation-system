export type BayStatus = 
  | 'AVAILABLE_VACANT' 
  | 'COACH_BERTHED_BOARDING' 
  | 'FINAL_CALL_DOORS_CLOSING' 
  | 'OVERSTAY_CONGESTION_ALERT' 
  | 'MAINTENANCE_BAY_BLOCKED';

export interface TerminalBay {
  id: string;
  bayNumber: string; // e.g. Bay 04
  terminalCode: 'MGBS_HYD' | 'PNBS_VJA' | 'MAJESTIC_BLR' | 'SWARGATE_PUN';
  terminalName: string;
  platformWing: 'Wing A (Northbound)' | 'Wing B (Highway South)' | 'Wing C (Interstate Premium)';
  currentStatus: BayStatus;
  berthedBusNumber?: string;
  berthedTripId?: string;
  routeDescription?: string;
  scheduledDepartureTime?: string;
  berthedAtTimestamp?: string;
  clearanceDueTimestamp?: string;
  driverCaptainName?: string;
  driverMobile?: string;
}

export type AnnouncementType = 
  | 'FIRST_BOARDING_CALL' 
  | 'FINAL_CALL_IMMINENT_DEPARTURE' 
  | 'BAY_CHANGE_URGENT_NOTICE' 
  | 'DELAY_ADVISORY';

export interface PidsAnnouncement {
  id: string;
  tripId: string;
  serviceNumber: string;
  busNumber: string;
  bayNumber: string;
  destinationCity: string;
  scheduledTime: string;
  announcementType: AnnouncementType;
  scriptEnglish: string;
  scriptTelugu: string;
  scriptHindi: string;
  lastBroadcastAt?: string;
  broadcastCount: number;
}
