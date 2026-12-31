export type CharterCoachType = 
  | 'VOLVO_9600_MULTI_AXLE_SLEEPER_15M'
  | 'BHARATBENZ_AC_SEATER_53'
  | 'OLECTRA_ELECTRIC_LUXURY_COACH'
  | 'FORCE_URBANIA_EXECUTIVE_17';

export type RouteSurveyFeasibilityStatus = 
  | 'FEASIBILITY_APPROVED'
  | 'CLEARANCE_OBSTACLE_LOW_BRIDGE'
  | 'SPECIAL_POLICE_ESCORT_REQUIRED'
  | 'SURVEY_IN_PROGRESS';

export type CharterContractStatus = 
  | 'QUOTATION_DRAFTED'
  | 'ADVANCE_50_PERCENT_PAID'
  | 'VEHICLE_DISPATCHED_ON_CHARTER'
  | 'COMPLETED_FINAL_RECONCILED';

export interface CharterQuotationEstimate {
  quotationId: string;
  clientCompanyName: string;
  contactPersonName: string;
  contactPhone: string;
  contactEmail: string;
  gstinNumber?: string;
  eventType: 'CORPORATE_ANNUAL_OFFSITE' | 'DESTINATION_WEDDING_CONVOY' | 'PILGRIMAGE_TEMPLE_CIRCUIT' | 'GOVERNMENT_SUMMIT_DELEGATION';
  coachType: CharterCoachType;
  numberOfCoaches: number;
  originLocation: string;
  destinationLocation: string;
  totalCharterDays: number;
  estimatedRoundTripKm: number;
  basePackageCostInr: number;
  excessMileageCostInr: number;
  crewBataAllowanceInr: number;
  interstatePermitsEstimatedInr: number;
  grossAmountBeforeGstInr: number;
  gst5PercentInr: number;
  grandTotalInr: number;
  advancePayableInr: number; // 50%
  routeFeasibility: RouteSurveyFeasibilityStatus;
  status: CharterContractStatus;
  createdDate: string;
  validUntilDate: string;
}
