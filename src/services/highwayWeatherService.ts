import {
  HighwayWeatherStation,
  HighwayWeatherAdvisoryNotice,
  WeatherSeverityLevel,
  WeatherHazardType,
} from '../types/highwayWeather';

export const INITIAL_WEATHER_STATIONS: HighwayWeatherStation[] = [
  {
    stationId: 'wx-hyd-01',
    stationName: 'Hyderabad MGBS / LB Nagar Highway Gate (KM 0)',
    highwayCorridor: 'NH-65',
    corridorKilometerMarker: 0,
    temperatureCelsius: 29.4,
    humidityPercent: 62,
    opticalVisibilityMeters: 4500,
    windSpeedKmph: 14,
    rainfallMmPerHour: 0.0,
    roadSurfaceCondition: 'DRY_NORMAL',
    severityLevel: 'NORMAL_CLEAR',
    speedLimitRecommendationKmph: 80,
    lastTelemetryTimestamp: '2026-09-03 14:35 IST',
  },
  {
    stationId: 'wx-sur-02',
    stationName: 'Suryapet Plain & Bypass Sensor Array (KM 135)',
    highwayCorridor: 'NH-65',
    corridorKilometerMarker: 135,
    temperatureCelsius: 27.2,
    humidityPercent: 78,
    opticalVisibilityMeters: 1800,
    windSpeedKmph: 26,
    rainfallMmPerHour: 18.5,
    roadSurfaceCondition: 'WET_SLIPPERY',
    activeHazard: 'HEAVY_MONSOON_TORRENTIAL_RAIN',
    severityLevel: 'ADVISORY_CAUTION',
    speedLimitRecommendationKmph: 60,
    lastTelemetryTimestamp: '2026-09-03 14:38 IST',
  },
  {
    stationId: 'wx-kod-03',
    stationName: 'Kodad Krishna Delta River Basin Sensor (KM 178)',
    highwayCorridor: 'NH-65',
    corridorKilometerMarker: 178,
    temperatureCelsius: 24.8,
    humidityPercent: 94,
    opticalVisibilityMeters: 180, // Dense River Mist / Fog!
    windSpeedKmph: 8,
    rainfallMmPerHour: 2.0,
    roadSurfaceCondition: 'FOG_MIST_COVERED',
    activeHazard: 'DENSE_FOG_REDUCED_VISIBILITY',
    severityLevel: 'SEVERE_WARNING',
    speedLimitRecommendationKmph: 40,
    lastTelemetryTimestamp: '2026-09-03 14:40 IST',
  },
  {
    stationId: 'wx-vja-04',
    stationName: 'Vijayawada Kanaka Durga Flyover / PNBS (KM 274)',
    highwayCorridor: 'NH-65',
    corridorKilometerMarker: 274,
    temperatureCelsius: 31.0,
    humidityPercent: 82,
    opticalVisibilityMeters: 3800,
    windSpeedKmph: 22,
    rainfallMmPerHour: 4.0,
    roadSurfaceCondition: 'WET_SLIPPERY',
    severityLevel: 'NORMAL_CLEAR',
    speedLimitRecommendationKmph: 70,
    lastTelemetryTimestamp: '2026-09-03 14:32 IST',
  },
];

export const INITIAL_WEATHER_ADVISORIES: HighwayWeatherAdvisoryNotice[] = [
  {
    id: 'wx-adv-01',
    advisoryCode: 'WX-ADV-NH65-0810',
    highwaySegment: 'KM 165 to KM 195 (Kodad - Garikapadu Stretch)',
    hazardType: 'DENSE_FOG_REDUCED_VISIBILITY',
    severityLevel: 'SEVERE_WARNING',
    headlineSummary: 'Dense River Basin Fog: Optical visibility under 200m on Krishna Canal Bridge',
    detailedActionInstructions: 'Engage low-beam amber fog lamps and dual hazard indicators. Maximum speed limited to 40 km/h. Maintain minimum 50m trailing distance behind preceding multi-axle freight.',
    affectedTripIds: ['trp-hyd-vja-01', 'trp-vja-hyd-02'],
    driverSmsBroadcasted: true,
    passengerAppPushSent: true,
    issuedTimestamp: '2026-09-03 14:00 IST',
    validUntil: '2026-09-03 18:00 IST',
    status: 'ACTIVE_BROADCASTING',
  },
];

export class HighwayWeatherService {
  /**
   * Calculates anticipated trip delay caused by road surface and visibility
   */
  public static calculateWeatherDelayMinutes(
    station: HighwayWeatherStation,
    segmentLengthKm: number = 50
  ): number {
    const normalSpeed = 80;
    const recommendedSpeed = station.speedLimitRecommendationKmph;
    const normalTimeHours = segmentLengthKm / normalSpeed;
    const weatherTimeHours = segmentLengthKm / recommendedSpeed;
    const delayMinutes = Math.round((weatherTimeHours - normalTimeHours) * 60);

    return Math.max(0, delayMinutes);
  }

  /**
   * Returns styling for severity levels
   */
  public static getSeverityBadge(severity: WeatherSeverityLevel): {
    label: string;
    classes: string;
  } {
    switch (severity) {
      case 'EMERGENCY_STOP':
        return { label: 'EMERGENCY SHUTDOWN', classes: 'bg-red-950 text-red-400 border-red-700 animate-pulse' };
      case 'SEVERE_WARNING':
        return { label: 'SEVERE WARNING', classes: 'bg-amber-950 text-amber-400 border-amber-700' };
      case 'ADVISORY_CAUTION':
        return { label: 'CAUTION ADVISORY', classes: 'bg-yellow-950 text-yellow-400 border-yellow-700' };
      case 'NORMAL_CLEAR':
      default:
        return { label: 'ALL CLEAR', classes: 'bg-emerald-950 text-emerald-400 border-emerald-800' };
    }
  }
}
