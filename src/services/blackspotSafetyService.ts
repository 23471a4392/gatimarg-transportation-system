import {
  HighwayBlackspotProfile,
  LiveBlackspotProximityAlert,
  BlackspotSeverityLevel,
} from '../types/blackspotSafety';

export const INITIAL_NH65_BLACKSPOTS: HighwayBlackspotProfile[] = [
  {
    blackspotId: 'BLK-NH65-01',
    locationName: 'Choutuppal Town Crossing & Market Bypass',
    morthNotificationCode: 'MoRTH-TG-NH65-048',
    geoPoint: {
      latitude: 17.2514,
      longitude: 78.9022,
      nationalHighwayCorridor: 'NH-65 (Hyderabad - Vijayawada)',
      milestoneKm: 48,
    },
    geofenceRadiusMeters: 1000,
    hazardDescription: 'Uncontrolled cross-traffic from rural agricultural market, frequent pedestrian crossings and low median visibility at night.',
    historicalFatalities3Years: 14,
    advisorySpeedLimitKmph: 50,
    telematicsAudioPrompt: 'MoRTH Blackspot Ahead: Choutuppal Crossing. Strict 50 km/h speed limit. Watch for pedestrians.',
    engineeringCountermeasuresDeployed: [
      'High-friction thermoplastic rumble strips installed at 100m intervals',
      'Solar powered amber flashing hazard blinkers',
      'Pedestrian foot over-bridge commissioned',
    ],
    severity: 'CATEGORY_A_CRITICAL_FATALITY',
    lastSafetyAuditDate: '2026-08-15',
  },
  {
    blackspotId: 'BLK-NH65-02',
    locationName: 'Kattangur S-Curve Blind Gradient',
    morthNotificationCode: 'MoRTH-TG-NH65-096',
    geoPoint: {
      latitude: 17.1892,
      longitude: 79.2841,
      nationalHighwayCorridor: 'NH-65',
      milestoneKm: 96,
    },
    geofenceRadiusMeters: 1200,
    hazardDescription: 'Reverse camber S-curve following a 4% downhill gradient. Heavy commercial vehicle rollover risk during wet monsoon conditions.',
    historicalFatalities3Years: 11,
    advisorySpeedLimitKmph: 60,
    telematicsAudioPrompt: 'Caution: Kattangur Reverse Curve. Downhill gradient. Engage engine retarder, limit speed to 60 km/h.',
    engineeringCountermeasuresDeployed: [
      'Retro-reflective chevron alignment warning signs',
      'W-beam crash barriers reinforced with roller cushions',
      'Anti-skid road micro-surfacing treatment',
    ],
    severity: 'CATEGORY_A_CRITICAL_FATALITY',
    lastSafetyAuditDate: '2026-08-20',
  },
  {
    blackspotId: 'BLK-NH65-03',
    locationName: 'Nandigama Krishna Canal Bridge Approach',
    morthNotificationCode: 'MoRTH-AP-NH65-224',
    geoPoint: {
      latitude: 16.7621,
      longitude: 80.2982,
      nationalHighwayCorridor: 'NH-65',
      milestoneKm: 224,
    },
    geofenceRadiusMeters: 800,
    hazardDescription: 'Abrupt carriageway narrowing at old masonry canal culvert transition with sudden lane merging.',
    historicalFatalities3Years: 8,
    advisorySpeedLimitKmph: 60,
    telematicsAudioPrompt: 'Warning: Narrow Bridge Approach Nandigama. Lane merge ahead. Maintain 60 km/h and safe following distance.',
    engineeringCountermeasuresDeployed: [
      'Solar LED road studs on lane dividing lines',
      'Overhead cantilevers with electronic VMS advisory board',
    ],
    severity: 'CATEGORY_B_FREQUENT_COLLISIONS',
    lastSafetyAuditDate: '2026-08-28',
  },
];

export const INITIAL_PROXIMITY_ALERTS: LiveBlackspotProximityAlert[] = [
  {
    alertId: 'ALT-BLK-2026-901',
    tripCode: 'HYD-VJA-EXP-01',
    busVehicleNumber: 'TS 09 UA 7788',
    blackspotId: 'BLK-NH65-02',
    blackspotName: 'Kattangur S-Curve Blind Gradient',
    distanceToBlackspotMeters: 450,
    currentCoachSpeedKmph: 58,
    speedLimitKmph: 60,
    speedViolationDetected: false,
    driverAudioChimeBroadcasted: true,
    alertTimestamp: '2026-09-04 11:35 IST',
  },
];

export class BlackspotSafetyService {
  /**
   * Evaluates if coach speed exceeds blackspot advisory threshold
   */
  public static checkSpeedViolation(speed: number, limit: number): boolean {
    return speed > limit;
  }
}
