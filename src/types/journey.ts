import { GeoCoordinate } from './routes';

export type JourneyState = 
  | 'scheduled'
  | 'boarding'
  | 'departed'
  | 'in_transit'
  | 'halt_meal_break'
  | 'halt_toll_plaza'
  | 'traffic_delayed'
  | 'arrived'
  | 'emergency_hold';

export interface VehicleTelemetry {
  tripId: string;
  busNumber: string;
  recordedAt: string;
  currentCoordinates: GeoCoordinate;
  speedKmph: number;
  odometerKm: number;
  engineRpm: number;
  coolantTemperatureCelsius: number;
  fuelLevelPercent: number;
  batteryVoltage: number;
  headingCompassDegrees: number;
  ignitionState: 'on' | 'off' | 'idle';
  harshBrakingDetected: boolean;
  overspeedingFlag: boolean;
}

export interface WaypointStatus {
  stationId: string;
  stationName: string;
  scheduledArrival: string;
  scheduledDeparture: string;
  estimatedArrival: string;
  actualArrival?: string;
  actualDeparture?: string;
  delayMinutes: number;
  status: 'upcoming' | 'approaching' | 'halted' | 'passed' | 'skipped';
  passengersBoardingCount: number;
  passengersAlightingCount: number;
}

export interface LiveTripProgress {
  tripId: string;
  tripCode: string;
  busNumber: string;
  driverName: string;
  driverPhone: string;
  journeyState: JourneyState;
  percentCompleted: number;
  distanceCoveredKm: number;
  distanceRemainingKm: number;
  nextStationName: string;
  nextStationEta: string;
  nextStationDistanceKm: number;
  currentDelayMinutes: number;
  delayCause?: string;
  telemetry: VehicleTelemetry;
  waypoints: WaypointStatus[];
  lastUpdatedTimestamp: string;
  passengerSosActive: boolean;
}

export interface EmergencySosIncident {
  id: string;
  tripId: string;
  pnr?: string;
  triggeredBy: 'passenger' | 'driver' | 'conductor' | 'telematics_geofence';
  callerName: string;
  callerPhone: string;
  coordinates: GeoCoordinate;
  timestamp: string;
  incidentType: 'medical_emergency' | 'accident_collision' | 'mechanical_breakdown' | 'harassment_security' | 'fire_smoke';
  description: string;
  status: 'reported' | 'depot_dispatched' | 'police_ambulance_notified' | 'resolved';
  nearestHighwayPatrolContact: string;
  nearestHospitalName: string;
  resolvedAt?: string;
  resolutionNotes?: string;
}
