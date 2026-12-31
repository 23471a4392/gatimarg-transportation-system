@
export type BreakdownCause = 
  | 'ENGINE_COOLANT_OVERHEATING' 
  | 'TRANSMISSION_CLUTCH_FAILURE' 
  | 'DUAL_TYRE_BLOWOUT' 
  | 'AIR_SUSPENSION_BELLOW_COLLAPSE' 
  | 'ELECTRICAL_ALTERNATOR_FAILURE' 
  | 'ACCIDENTAL_COLLISION_DAMAGE';

export type IncidentSeverity = 
  | 'LEVEL_1_ROADSIDE_REPAIRABLE' 
  | 'LEVEL_2_PASSENGER_TRANSFER_REQUIRED' 
  | 'LEVEL_3_CRITICAL_CHASSIS_TOWING';

export type IncidentStatus = 
  | 'SOS_TRIGGERED' 
  | 'RESPONSE_CREW_DISPATCHED' 
  | 'RESCUE_COACH_ARRIVED_TRANSSHIPMENT' 
  | 'PASSENGERS_TRANSFERRED_CONTINUING' 
  | 'DEFECTIVE_BUS_TOWED_TO_DEPOT' 
  | 'INCIDENT_CLOSED';

export interface HighwayBreakdownIncident {
  id: string;
  incidentNumber: string; // SOS-NH65-2026-9812
  busVehicleNumber: string;
  tripId: string;
  highwayCorridor: string;
  chainageKmMarker: number;
  gpsLocationName: string;
  passengersOnboard: number;
  cause: BreakdownCause;
  severity: IncidentSeverity;
  status: IncidentStatus;
  reportedTimestamp: string;
  assignedRescueBus?: string;
  reliefDriverName?: string;
  towingVendorName?: string;
  towingFeeInr?: number;
  resolutionNotes?: string;
}

export interface HeavyTowingContractor {
  id: string;
  agencyName: string;
  baseCity: string;
  highwayZone: string;
  wreckerTruckPlate: string;
  winchCapacityTons: number;
  contactPhone: string;
  perKmRateInr: number;
  flatHookupFeeInr: number;
}

