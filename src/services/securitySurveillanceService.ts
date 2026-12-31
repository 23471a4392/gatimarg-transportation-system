import {
  BusSurveillanceUnit,
  EmergencySosIncidentRecord,
  OnboardCctvStream,
  SecurityAlarmSeverity,
} from '../types/securitySurveillance';

export const INITIAL_SURVEILLANCE_FLEET: BusSurveillanceUnit[] = [
  {
    busVehicleNumber: 'TS 09 UA 7788',
    tripCode: 'HYD-VJA-EXP-01',
    nvrSerialNumber: 'HIK-NVR-AIS140-99012',
    totalCamerasOnline: 4,
    panicButtonsInstalled: 18,
    panicButtonsOperational: 18,
    currentGpsLat: 17.1524,
    currentGpsLng: 79.6231,
    nearestHighwayPoliceStation: 'Suryapet Rural Police Station (3.2 KM)',
    activeAlarmLevel: 'INFO_NORMAL',
    lastPingTimestamp: '2026-09-03 14:45 IST',
    streams: [
      {
        channel: 'CH1_FORWARD_ROAD_VIEW',
        channelName: 'Ch-1: Forward Road Collision Cam',
        resolution: '1080P_FHD',
        frameRateFps: 30,
        bitrateKbps: 2048,
        cameraHealthStatus: 'ONLINE_STREAMING',
        nvrStorageDaysRemaining: 28,
      },
      {
        channel: 'CH2_DRIVER_CABIN_DMS',
        channelName: 'Ch-2: Driver Face & Steering Wheel Cam',
        resolution: '1080P_FHD',
        frameRateFps: 30,
        bitrateKbps: 1536,
        cameraHealthStatus: 'ONLINE_STREAMING',
        nvrStorageDaysRemaining: 28,
      },
      {
        channel: 'CH3_LOWER_DECK_SALOON',
        channelName: 'Ch-3: Lower Passenger Deck & Door Cam',
        resolution: '1080P_FHD',
        frameRateFps: 25,
        bitrateKbps: 1536,
        cameraHealthStatus: 'ONLINE_STREAMING',
        nvrStorageDaysRemaining: 28,
      },
      {
        channel: 'CH4_UPPER_BERTH_GANGWAY',
        channelName: 'Ch-4: Upper Sleeper Gangway Corridor Cam',
        resolution: '720P_HD',
        frameRateFps: 20,
        bitrateKbps: 1024,
        cameraHealthStatus: 'ONLINE_STREAMING',
        nvrStorageDaysRemaining: 28,
      },
    ],
  },
  {
    busVehicleNumber: 'TS 08 UB 9900',
    tripCode: 'VJA-HYD-DLX-02',
    nvrSerialNumber: 'DAHUA-NVR-AIS140-88104',
    totalCamerasOnline: 4,
    panicButtonsInstalled: 16,
    panicButtonsOperational: 16,
    currentGpsLat: 16.8921,
    currentGpsLng: 80.1245,
    nearestHighwayPoliceStation: 'Kodad Highway Patrol Unit (1.8 KM)',
    activeAlarmLevel: 'PANIC_BUTTON_TRIGGERED',
    lastPingTimestamp: '2026-09-03 14:46 IST',
    streams: [
      {
        channel: 'CH1_FORWARD_ROAD_VIEW',
        channelName: 'Ch-1: Forward Road Collision Cam',
        resolution: '1080P_FHD',
        frameRateFps: 30,
        bitrateKbps: 2048,
        cameraHealthStatus: 'ONLINE_STREAMING',
        nvrStorageDaysRemaining: 24,
      },
      {
        channel: 'CH2_DRIVER_CABIN_DMS',
        channelName: 'Ch-2: Driver Face & Steering Wheel Cam',
        resolution: '1080P_FHD',
        frameRateFps: 30,
        bitrateKbps: 1536,
        cameraHealthStatus: 'ONLINE_STREAMING',
        nvrStorageDaysRemaining: 24,
      },
      {
        channel: 'CH3_LOWER_DECK_SALOON',
        channelName: 'Ch-3: Lower Passenger Deck & Door Cam',
        resolution: '1080P_FHD',
        frameRateFps: 25,
        bitrateKbps: 1536,
        cameraHealthStatus: 'ONLINE_STREAMING',
        nvrStorageDaysRemaining: 24,
      },
      {
        channel: 'CH4_UPPER_BERTH_GANGWAY',
        channelName: 'Ch-4: Upper Sleeper Gangway Corridor Cam',
        resolution: '720P_HD',
        frameRateFps: 20,
        bitrateKbps: 1024,
        cameraHealthStatus: 'ONLINE_STREAMING',
        nvrStorageDaysRemaining: 24,
      },
    ],
  },
];

export const INITIAL_SOS_INCIDENTS: EmergencySosIncidentRecord[] = [
  {
    incidentId: 'inc-01',
    sosCode: 'SOS-ERSS-2026-904',
    busVehicleNumber: 'TS 08 UB 9900',
    tripCode: 'VJA-HYD-DLX-02',
    triggerSource: 'PASSENGER_SEAT_PANIC_BUTTON',
    triggerSeatBerth: 'Berth L-09 (Lower Deck)',
    locationHighwayMarker: 'NH-65 KM 174 near Kodad Toll Plaza',
    policeErssAcknowledged: true,
    policeControlRoomReference: 'TS-POLICE-112-DOCKET-88912',
    incidentTimestamp: '2026-09-03 14:42 IST',
    status: 'ACTIVE_POLICE_DISPATCHED',
  },
];

export class SecuritySurveillanceService {
  /**
   * Generates Dial 112 police dispatch payload
   */
  public static createPoliceDispatchPayload(
    busVehicle: string,
    lat: number,
    lng: number,
    incidentCode: string
  ): {
    telemetryPacket: string;
    highwayPatrolEtaMinutes: number;
  } {
    const telemetryPacket = JSON.stringify({
      protocol: 'MORTH_AIS140_EMERGENCY_V1',
      imei: '864901049920145',
      vehicle: busVehicle,
      gps: { lat, lng, speedKmph: 74 },
      docket: incidentCode,
      emergencyService: '112_ERSS_TELANGANA_STATE_POLICE',
    });

    return {
      telemetryPacket,
      highwayPatrolEtaMinutes: 8,
    };
  }
}
