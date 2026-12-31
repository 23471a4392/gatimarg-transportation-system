export type CctvCameraChannel = 
  | 'CH1_FORWARD_ROAD_VIEW' 
  | 'CH2_DRIVER_CABIN_DMS' 
  | 'CH3_LOWER_DECK_SALOON' 
  | 'CH4_UPPER_BERTH_GANGWAY';

export type SecurityAlarmSeverity = 'INFO_NORMAL' | 'PANIC_BUTTON_TRIGGERED' | 'UNAUTHORIZED_DOOR_OPEN' | 'EMERGENCY_SOS_POLICE_DISPATCH';

export interface OnboardCctvStream {
  channel: CctvCameraChannel;
  channelName: string;
  resolution: '1080P_FHD' | '720P_HD';
  frameRateFps: number;
  bitrateKbps: number;
  cameraHealthStatus: 'ONLINE_STREAMING' | 'LENS_OCCLUDED_TAMPER' | 'SIGNAL_LOSS_OFFLINE';
  nvrStorageDaysRemaining: number;
}

export interface BusSurveillanceUnit {
  busVehicleNumber: string;
  tripCode: string;
  nvrSerialNumber: string;
  totalCamerasOnline: number;
  panicButtonsInstalled: number;
  panicButtonsOperational: number;
  currentGpsLat: number;
  currentGpsLng: number;
  nearestHighwayPoliceStation: string;
  activeAlarmLevel: SecurityAlarmSeverity;
  streams: OnboardCctvStream[];
  lastPingTimestamp: string;
}

export interface EmergencySosIncidentRecord {
  incidentId: string;
  sosCode: string; // e.g. SOS-ERSS-2026-911
  busVehicleNumber: string;
  tripCode: string;
  triggerSource: 'PASSENGER_SEAT_PANIC_BUTTON' | 'DRIVER_FOOT_PEDAL_SOS' | 'AI_VIOLENCE_DETECTION_CAM';
  triggerSeatBerth?: string;
  locationHighwayMarker: string;
  policeErssAcknowledged: boolean;
  policeControlRoomReference?: string;
  incidentTimestamp: string;
  status: 'ACTIVE_POLICE_DISPATCHED' | 'RESOLVED_FALSE_ALARM' | 'INCIDENT_RESOLVED_SECURED';
}
