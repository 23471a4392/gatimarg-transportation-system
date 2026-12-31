export type WeatherSeverityLevel = 'NORMAL_CLEAR' | 'ADVISORY_CAUTION' | 'SEVERE_WARNING' | 'EMERGENCY_STOP';

export type WeatherHazardType = 
  | 'DENSE_FOG_REDUCED_VISIBILITY'
  | 'HEAVY_MONSOON_TORRENTIAL_RAIN'
  | 'WATERLOGGED_CAUSEWAY_FLOOD'
  | 'HIGH_WIND_GUSTS_MULTI_AXLE_RISK'
  | 'HEATWAVE_TYRE_BURST_HAZARD';

export interface HighwayWeatherStation {
  stationId: string;
  stationName: string;
  highwayCorridor: 'NH-65' | 'NH-44' | 'ORR_EXPRESSWAY';
  corridorKilometerMarker: number; // e.g. KM 135
  temperatureCelsius: number;
  humidityPercent: number;
  opticalVisibilityMeters: number; // e.g. 250m
  windSpeedKmph: number;
  rainfallMmPerHour: number;
  roadSurfaceCondition: 'DRY_NORMAL' | 'WET_SLIPPERY' | 'WATERLOGGED_15CM' | 'FOG_MIST_COVERED';
  activeHazard?: WeatherHazardType;
  severityLevel: WeatherSeverityLevel;
  speedLimitRecommendationKmph: number;
  lastTelemetryTimestamp: string;
}

export interface HighwayWeatherAdvisoryNotice {
  id: string;
  advisoryCode: string; // e.g. WX-ADV-2026-901
  highwaySegment: string;
  hazardType: WeatherHazardType;
  severityLevel: WeatherSeverityLevel;
  headlineSummary: string;
  detailedActionInstructions: string;
  affectedTripIds: string[];
  driverSmsBroadcasted: boolean;
  passengerAppPushSent: boolean;
  issuedTimestamp: string;
  validUntil: string;
  status: 'ACTIVE_BROADCASTING' | 'RESOLVED_ALL_CLEAR';
}
