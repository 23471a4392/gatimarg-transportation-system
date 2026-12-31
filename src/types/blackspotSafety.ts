export type BlackspotSeverityLevel = 'CATEGORY_A_CRITICAL_FATALITY' | 'CATEGORY_B_FREQUENT_COLLISIONS' | 'CATEGORY_C_HIGH_SPEED_MERGE';

export interface BlackspotGeoCoordinate {
  latitude: number;
  longitude: number;
  nationalHighwayCorridor: string; // NH-65
  milestoneKm: number;
}

export interface HighwayBlackspotProfile {
  blackspotId: string; // e.g. BLK-NH65-01
  locationName: string;
  morthNotificationCode: string;
  geoPoint: BlackspotGeoCoordinate;
  geofenceRadiusMeters: number; // e.g. 1000m warning radius
  hazardDescription: string;
  historicalFatalities3Years: number;
  advisorySpeedLimitKmph: number;
  telematicsAudioPrompt: string;
  engineeringCountermeasuresDeployed: string[];
  severity: BlackspotSeverityLevel;
  lastSafetyAuditDate: string;
}

export interface LiveBlackspotProximityAlert {
  alertId: string;
  tripCode: string;
  busVehicleNumber: string;
  blackspotId: string;
  blackspotName: string;
  distanceToBlackspotMeters: number;
  currentCoachSpeedKmph: number;
  speedLimitKmph: number;
  speedViolationDetected: boolean;
  driverAudioChimeBroadcasted: boolean;
  alertTimestamp: string;
}
