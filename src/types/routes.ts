export interface GeoCoordinate {
  latitude: number;
  longitude: number;
  altitudeMeters?: number;
  landmark?: string;
  highwayNumber?: string;
  milestoneKm?: number;
}

export interface HighwayTollPlaza {
  id: string;
  name: string;
  highwayCode: string;
  locationKmFromSource: number;
  concessionaireName: string;
  fastagLaneType: 'dedicated_fastag' | 'hybrid';
  busTollRateInr: number;
  coordinates: GeoCoordinate;
}

export interface IntermediateStation {
  id: string;
  stopSequence: number;
  stationName: string;
  city: string;
  state: string;
  distanceFromSourceKm: number;
  cumulativeRunningMinutes: number;
  scheduledHaltMinutes: number;
  isPassengerBoardingAllowed: boolean;
  isPassengerDropAllowed: boolean;
  platformBayNumber?: string;
  depotContactNumber?: string;
  coordinates: GeoCoordinate;
}

export interface ComprehensiveCorridor {
  id: string;
  corridorCode: string;
  name: string;
  nationalHighwayCode: string;
  sourceCity: string;
  sourceTerminal: string;
  destinationCity: string;
  destinationTerminal: string;
  totalDistanceKm: number;
  standardDurationHours: number;
  baseFarePerKm: number;
  stations: IntermediateStation[];
  tollPlazas: HighwayTollPlaza[];
  totalTollCostPerTrip: number;
  activeTripCount: number;
  terrainType: 'plains_expressway' | 'coastal_highway' | 'ghat_hilly' | 'semi_urban';
  speedLimitKmph: number;
}
