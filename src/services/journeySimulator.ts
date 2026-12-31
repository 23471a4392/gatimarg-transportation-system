import {
  ComprehensiveCorridor,
  LiveTripProgress,
  JourneyState,
  VehicleTelemetry,
  WaypointStatus,
  EmergencySosIncident,
} from '../types';

export const PRODUCTION_CORRIDORS: ComprehensiveCorridor[] = [
  {
    id: 'corridor-nh65-hyd-vja',
    corridorCode: 'NH-65-CORRIDOR-01',
    name: 'Hyderabad → Vijayawada Express Highway Corridor',
    nationalHighwayCode: 'NH-65',
    sourceCity: 'Hyderabad',
    sourceTerminal: 'MGBS Central Bus Station, Platform 32',
    destinationCity: 'Vijayawada',
    destinationTerminal: 'Pandit Nehru Bus Station (PNBS) / Benz Circle',
    totalDistanceKm: 274,
    standardDurationHours: 5.5,
    baseFarePerKm: 3.2,
    totalTollCostPerTrip: 410,
    activeTripCount: 14,
    terrainType: 'plains_expressway',
    speedLimitKmph: 85,
    stations: [
      {
        id: 'st-hyd-mgbs',
        stopSequence: 1,
        stationName: 'Hyderabad MGBS Central Bay',
        city: 'Hyderabad',
        state: 'Telangana',
        distanceFromSourceKm: 0,
        cumulativeRunningMinutes: 0,
        scheduledHaltMinutes: 15,
        isPassengerBoardingAllowed: true,
        isPassengerDropAllowed: false,
        platformBayNumber: 'Bay 32',
        coordinates: { latitude: 17.3786, longitude: 78.4811, highwayNumber: 'NH-65', milestoneKm: 0, landmark: 'Near Imlibun Island' },
      },
      {
        id: 'st-hyd-lbnagar',
        stopSequence: 2,
        stationName: 'LB Nagar Ring Road Hub',
        city: 'Hyderabad',
        state: 'Telangana',
        distanceFromSourceKm: 14,
        cumulativeRunningMinutes: 30,
        scheduledHaltMinutes: 10,
        isPassengerBoardingAllowed: true,
        isPassengerDropAllowed: false,
        platformBayNumber: 'Comfort Bay A',
        coordinates: { latitude: 17.3457, longitude: 78.5522, highwayNumber: 'NH-65', milestoneKm: 14, landmark: 'Opposite Metro Station Pillar 12' },
      },
      {
        id: 'st-choutuppal',
        stopSequence: 3,
        stationName: 'Choutuppal Expressway Bypass',
        city: 'Choutuppal',
        state: 'Telangana',
        distanceFromSourceKm: 52,
        cumulativeRunningMinutes: 75,
        scheduledHaltMinutes: 5,
        isPassengerBoardingAllowed: true,
        isPassengerDropAllowed: true,
        coordinates: { latitude: 17.2464, longitude: 78.8953, highwayNumber: 'NH-65', milestoneKm: 52, landmark: 'Beside HP Oasis Food Court' },
      },
      {
        id: 'st-suryapet',
        stopSequence: 4,
        stationName: 'Suryapet Highway Oasis Hub',
        city: 'Suryapet',
        state: 'Telangana',
        distanceFromSourceKm: 135,
        cumulativeRunningMinutes: 165,
        scheduledHaltMinutes: 30, // 30-minute standard meal & bio break
        isPassengerBoardingAllowed: true,
        isPassengerDropAllowed: true,
        platformBayNumber: 'Express Platform 2',
        coordinates: { latitude: 17.1439, longitude: 79.6238, highwayNumber: 'NH-65', milestoneKm: 135, landmark: '7 Highway Food Court & Fuel Plaza' },
      },
      {
        id: 'st-kodad',
        stopSequence: 5,
        stationName: 'Kodad Interstate Junction',
        city: 'Kodad',
        state: 'Telangana',
        distanceFromSourceKm: 182,
        cumulativeRunningMinutes: 230,
        scheduledHaltMinutes: 5,
        isPassengerBoardingAllowed: true,
        isPassengerDropAllowed: true,
        coordinates: { latitude: 16.9944, longitude: 79.9678, highwayNumber: 'NH-65', milestoneKm: 182, landmark: 'Kodad Flyover Exit' },
      },
      {
        id: 'st-nandigama',
        stopSequence: 6,
        stationName: 'Nandigama Highway Terminal',
        city: 'Nandigama',
        state: 'Andhra Pradesh',
        distanceFromSourceKm: 226,
        cumulativeRunningMinutes: 280,
        scheduledHaltMinutes: 5,
        isPassengerBoardingAllowed: false,
        isPassengerDropAllowed: true,
        coordinates: { latitude: 16.7725, longitude: 80.2947, highwayNumber: 'NH-65', milestoneKm: 226, landmark: 'Near RTC Complex Nandigama' },
      },
      {
        id: 'st-vja-gollapudi',
        stopSequence: 7,
        stationName: 'Gollapudi Bypass Junction',
        city: 'Vijayawada',
        state: 'Andhra Pradesh',
        distanceFromSourceKm: 265,
        cumulativeRunningMinutes: 320,
        scheduledHaltMinutes: 5,
        isPassengerBoardingAllowed: false,
        isPassengerDropAllowed: true,
        coordinates: { latitude: 16.5414, longitude: 80.5794, highwayNumber: 'NH-65', milestoneKm: 265, landmark: 'Bhavani Island Road Junction' },
      },
      {
        id: 'st-vja-benzcircle',
        stopSequence: 8,
        stationName: 'Vijayawada Benz Circle / PNBS',
        city: 'Vijayawada',
        state: 'Andhra Pradesh',
        distanceFromSourceKm: 274,
        cumulativeRunningMinutes: 335,
        scheduledHaltMinutes: 0,
        isPassengerBoardingAllowed: false,
        isPassengerDropAllowed: true,
        coordinates: { latitude: 16.5062, longitude: 80.6480, highwayNumber: 'NH-65', milestoneKm: 274, landmark: 'DV Manor & Benz Circle Flyover' },
      },
    ],
    tollPlazas: [
      {
        id: 'toll-panthangi',
        name: 'Panthangi Toll Plaza (GMR)',
        highwayCode: 'NH-65',
        locationKmFromSource: 56,
        concessionaireName: 'GMR Hyderabad Vijayawada Expressways Ltd',
        fastagLaneType: 'dedicated_fastag',
        busTollRateInr: 135,
        coordinates: { latitude: 17.2140, longitude: 78.9610 },
      },
      {
        id: 'toll-korlapahad',
        name: 'Korlapahad Toll Plaza',
        highwayCode: 'NH-65',
        locationKmFromSource: 118,
        concessionaireName: 'GMR O&M',
        fastagLaneType: 'dedicated_fastag',
        busTollRateInr: 140,
        coordinates: { latitude: 17.1520, longitude: 79.4890 },
      },
      {
        id: 'toll-chillakallu',
        name: 'Chillakallu Toll Plaza',
        highwayCode: 'NH-65',
        locationKmFromSource: 202,
        concessionaireName: 'NHAI Regional Office',
        fastagLaneType: 'dedicated_fastag',
        busTollRateInr: 135,
        coordinates: { latitude: 16.9120, longitude: 80.1410 },
      },
    ],
  },
  {
    id: 'corridor-nh44-hyd-blr',
    corridorCode: 'NH-44-CORRIDOR-02',
    name: 'Hyderabad → Bengaluru Grand Trunk Highway',
    nationalHighwayCode: 'NH-44',
    sourceCity: 'Hyderabad',
    sourceTerminal: 'Ameerpet / Shamshabad RGIA Bay',
    destinationCity: 'Bengaluru',
    destinationTerminal: 'Kempegowda Majestic / Electronic City',
    totalDistanceKm: 568,
    standardDurationHours: 9.5,
    baseFarePerKm: 3.4,
    totalTollCostPerTrip: 860,
    activeTripCount: 18,
    terrainType: 'plains_expressway',
    speedLimitKmph: 90,
    stations: [
      {
        id: 'st-hyd-rgia',
        stopSequence: 1,
        stationName: 'Shamshabad Airport Exit Terminal',
        city: 'Hyderabad',
        state: 'Telangana',
        distanceFromSourceKm: 0,
        cumulativeRunningMinutes: 0,
        scheduledHaltMinutes: 10,
        isPassengerBoardingAllowed: true,
        isPassengerDropAllowed: false,
        coordinates: { latitude: 17.2403, longitude: 78.4294, highwayNumber: 'NH-44', milestoneKm: 0 },
      },
      {
        id: 'st-jadcherla',
        stopSequence: 2,
        stationName: 'Jadcherla Junction',
        city: 'Jadcherla',
        state: 'Telangana',
        distanceFromSourceKm: 85,
        cumulativeRunningMinutes: 80,
        scheduledHaltMinutes: 5,
        isPassengerBoardingAllowed: true,
        isPassengerDropAllowed: true,
        coordinates: { latitude: 16.7663, longitude: 78.1408, highwayNumber: 'NH-44', milestoneKm: 85 },
      },
      {
        id: 'st-kurnool',
        stopSequence: 3,
        stationName: 'Kurnool City Toll Hub',
        city: 'Kurnool',
        state: 'Andhra Pradesh',
        distanceFromSourceKm: 212,
        cumulativeRunningMinutes: 210,
        scheduledHaltMinutes: 30, // Dinner break
        isPassengerBoardingAllowed: true,
        isPassengerDropAllowed: true,
        coordinates: { latitude: 15.8281, longitude: 78.0373, highwayNumber: 'NH-44', milestoneKm: 212 },
      },
      {
        id: 'st-anantapur',
        stopSequence: 4,
        stationName: 'Anantapur RTC Bypass',
        city: 'Anantapur',
        state: 'Andhra Pradesh',
        distanceFromSourceKm: 356,
        cumulativeRunningMinutes: 350,
        scheduledHaltMinutes: 10,
        isPassengerBoardingAllowed: true,
        isPassengerDropAllowed: true,
        coordinates: { latitude: 14.6819, longitude: 77.6006, highwayNumber: 'NH-44', milestoneKm: 356 },
      },
      {
        id: 'st-chikballapur',
        stopSequence: 5,
        stationName: 'Chikballapur Highway Gate',
        city: 'Chikballapur',
        state: 'Karnataka',
        distanceFromSourceKm: 512,
        cumulativeRunningMinutes: 510,
        scheduledHaltMinutes: 5,
        isPassengerBoardingAllowed: false,
        isPassengerDropAllowed: true,
        coordinates: { latitude: 13.4325, longitude: 77.7275, highwayNumber: 'NH-44', milestoneKm: 512 },
      },
      {
        id: 'st-blr-majestic',
        stopSequence: 6,
        stationName: 'Bengaluru Majestic Kempegowda Central',
        city: 'Bengaluru',
        state: 'Karnataka',
        distanceFromSourceKm: 568,
        cumulativeRunningMinutes: 570,
        scheduledHaltMinutes: 0,
        isPassengerBoardingAllowed: false,
        isPassengerDropAllowed: true,
        coordinates: { latitude: 12.9774, longitude: 77.5708, highwayNumber: 'NH-44', milestoneKm: 568 },
      },
    ],
    tollPlazas: [],
  },
];

export class JourneySimulationEngine {
  public static calculateProgress(
    corridor: ComprehensiveCorridor,
    tripDepartureIso: string,
    currentDelayMinutes: number = 0,
    busNumber: string = 'AP 07 XY 4589',
    driverName: string = 'Ramesh Kumar',
    driverPhone: string = '+91 98480 11988'
  ): LiveTripProgress {
    const departureDate = new Date(tripDepartureIso);
    const now = new Date();
    const elapsedMinutes = Math.max(0, (now.getTime() - departureDate.getTime()) / (1000 * 60));
    const effectiveMinutes = Math.max(0, elapsedMinutes - currentDelayMinutes);

    const totalDurationMinutes = corridor.standardDurationHours * 60;
    const rawProgressRatio = Math.min(1.0, effectiveMinutes / totalDurationMinutes);
    const distanceCoveredKm = Math.min(corridor.totalDistanceKm, Math.round(rawProgressRatio * corridor.totalDistanceKm));
    const distanceRemainingKm = Math.max(0, corridor.totalDistanceKm - distanceCoveredKm);
    const percentCompleted = Math.round(rawProgressRatio * 100);

    // Determine Journey State
    let journeyState: JourneyState = 'scheduled';
    if (elapsedMinutes < 0) {
      journeyState = 'scheduled';
    } else if (elapsedMinutes <= 15) {
      journeyState = 'boarding';
    } else if (percentCompleted >= 100) {
      journeyState = 'arrived';
    } else if (currentDelayMinutes >= 45) {
      journeyState = 'traffic_delayed';
    } else {
      journeyState = 'in_transit';
    }

    // Determine upcoming and passed waypoints
    let nextStation = corridor.stations[corridor.stations.length - 1];
    let nextStationDistanceKm = 0;
    let nextStationEta = 'Arrived';

    const waypoints: WaypointStatus[] = corridor.stations.map((station) => {
      const stationKm = station.distanceFromSourceKm;
      let status: 'upcoming' | 'approaching' | 'halted' | 'passed' | 'skipped' = 'upcoming';

      if (distanceCoveredKm >= stationKm + 5) {
        status = 'passed';
      } else if (Math.abs(distanceCoveredKm - stationKm) <= 5) {
        status = 'halted';
      } else if (distanceCoveredKm < stationKm && stationKm - distanceCoveredKm <= 20) {
        status = 'approaching';
      } else {
        status = 'upcoming';
      }

      // Calculate ETA
      const kmToStation = Math.max(0, stationKm - distanceCoveredKm);
      const minutesToStation = Math.round((kmToStation / Math.max(30, corridor.speedLimitKmph * 0.8)) * 60);
      const etaDate = new Date(now.getTime() + minutesToStation * 60 * 1000);
      const etaStr = etaDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

      return {
        stationId: station.id,
        stationName: station.stationName,
        scheduledArrival: `T+${station.cumulativeRunningMinutes}m`,
        scheduledDeparture: `T+${station.cumulativeRunningMinutes + station.scheduledHaltMinutes}m`,
        estimatedArrival: status === 'passed' ? 'Departed' : etaStr,
        delayMinutes: currentDelayMinutes,
        status,
        passengersBoardingCount: station.isPassengerBoardingAllowed ? 4 : 0,
        passengersAlightingCount: station.isPassengerDropAllowed ? 3 : 0,
      };
    });

    // Find next upcoming station
    for (const station of corridor.stations) {
      if (station.distanceFromSourceKm > distanceCoveredKm) {
        nextStation = station;
        nextStationDistanceKm = station.distanceFromSourceKm - distanceCoveredKm;
        const mins = Math.round((nextStationDistanceKm / Math.max(30, corridor.speedLimitKmph * 0.8)) * 60);
        const etaD = new Date(now.getTime() + mins * 60 * 1000);
        nextStationEta = etaD.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
        break;
      }
    }

    // Interpolate simulated vehicle GPS coordinates
    const sourceCoord = corridor.stations[0].coordinates;
    const destCoord = corridor.stations[corridor.stations.length - 1].coordinates;
    const ratio = distanceCoveredKm / Math.max(1, corridor.totalDistanceKm);

    const simulatedLat = sourceCoord.latitude + (destCoord.latitude - sourceCoord.latitude) * ratio;
    const simulatedLng = sourceCoord.longitude + (destCoord.longitude - sourceCoord.longitude) * ratio;

    // Simulated Telemetry
    const speedKmph = journeyState === 'in_transit' ? Math.round(65 + (Math.sin(elapsedMinutes) * 12)) : (journeyState === 'traffic_delayed' ? 18 : 0);
    const fuelPercent = Math.max(15, Math.round(95 - (distanceCoveredKm / corridor.totalDistanceKm) * 45));

    const telemetry: VehicleTelemetry = {
      tripId: corridor.id,
      busNumber,
      recordedAt: new Date().toISOString(),
      currentCoordinates: {
        latitude: Number(simulatedLat.toFixed(4)),
        longitude: Number(simulatedLng.toFixed(4)),
        highwayNumber: corridor.nationalHighwayCode,
        milestoneKm: distanceCoveredKm,
        landmark: `Near ${nextStation.stationName} Corridor`,
      },
      speedKmph,
      odometerKm: 248900 + distanceCoveredKm,
      engineRpm: speedKmph > 0 ? 1450 : 650,
      coolantTemperatureCelsius: 88,
      fuelLevelPercent: fuelPercent,
      batteryVoltage: 24.2,
      headingCompassDegrees: 122,
      ignitionState: speedKmph > 0 ? 'on' : 'idle',
      harshBrakingDetected: false,
      overspeedingFlag: speedKmph > corridor.speedLimitKmph,
    };

    return {
      tripId: corridor.id,
      tripCode: `TRIP-${corridor.nationalHighwayCode}-${busNumber.replace(/\s+/g, '')}`,
      busNumber,
      driverName,
      driverPhone,
      journeyState,
      percentCompleted,
      distanceCoveredKm,
      distanceRemainingKm,
      nextStationName: nextStation.stationName,
      nextStationEta,
      nextStationDistanceKm,
      currentDelayMinutes,
      delayCause: currentDelayMinutes > 0 ? 'Highway Toll Queue & Monsoon Rain Slowdown' : undefined,
      telemetry,
      waypoints,
      lastUpdatedTimestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      passengerSosActive: false,
    };
  }

  public static createSosIncident(
    tripId: string,
    callerName: string,
    callerPhone: string,
    pnr: string,
    incidentType: 'medical_emergency' | 'accident_collision' | 'mechanical_breakdown' | 'harassment_security' | 'fire_smoke',
    description: string
  ): EmergencySosIncident {
    return {
      id: `SOS-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      tripId,
      pnr,
      triggeredBy: 'passenger',
      callerName,
      callerPhone,
      coordinates: { latitude: 17.1439, longitude: 79.6238, landmark: 'NH-65 Suryapet Bypass' },
      timestamp: new Date().toISOString(),
      incidentType,
      description,
      status: 'reported',
      nearestHighwayPatrolContact: 'Telangana Highway Police Control: 1033 / 112',
      nearestHospitalName: 'Suryapet Government General Hospital Emergency Wing (7.2 km)',
    };
  }
}
