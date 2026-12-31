export type GrievanceCategory = 
  | 'AIR_CONDITIONING_DEFECT_SLA'
  | 'TRIP_DELAY_EXCEEDING_2_HOURS'
  | 'STAFF_CONDUCT_OR_CREW_RUDENESS'
  | 'SEAT_BERTH_ALLOCATION_DISPUTE'
  | 'UNSCHEDULED_ROUTE_DIVERSION'
  | 'LUGGAGE_DAMAGE_OR_LOSS_CLAIM';

export type EscalationLevel = 
  | 'LEVEL_1_DEPOT_HELPDESK'
  | 'LEVEL_2_REGIONAL_OMBUDSMAN'
  | 'LEVEL_3_LEGAL_CONSUMER_COURT';

export type GrievanceResolutionStatus = 
  | 'UNDER_INVESTIGATION'
  | 'SLA_COMPENSATION_APPROVED'
  | 'SETTLED_AND_DISCHARGED'
  | 'REJECTED_INVALID_CLAIM';

export interface ConsumerGrievanceDocket {
  docketNumber: string; // e.g. NCH-GM-2026-90412
  pnrNumber: string;
  passengerName: string;
  passengerPhone: string;
  passengerEmail: string;
  tripCode: string;
  busVehicleNumber: string;
  grievanceCategory: GrievanceCategory;
  complaintDescription: string;
  escalationLevel: EscalationLevel;
  slaCompensationAmountInr: number;
  assignedOmbudsmanOfficer: string;
  investigationFindings?: string;
  resolutionStatus: GrievanceResolutionStatus;
  compensationPaymentUpiId?: string;
  compensationReceiptNumber?: string;
  filedTimestamp: string;
  resolvedTimestamp?: string;
}

export interface SlaPolicyRule {
  category: GrievanceCategory;
  slaCriteria: string;
  mandatedCompensationInr: number;
  turnaroundTimeHours: number;
}
