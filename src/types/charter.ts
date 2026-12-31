@
export type CharterTourType = 
  | 'CORPORATE_SHUTTLE_CONTRACT' 
  | 'PILGRIMAGE_TEMPLE_CIRCUIT' 
  | 'WEDDING_FAMILY_EVENT' 
  | 'COLLEGE_EDUCATIONAL_TOUR' 
  | 'INTERSTATE_VIP_DELEGATION';

export type CharterStatus = 
  | 'QUOTE_GENERATED' 
  | 'ADVANCE_CONFIRMED' 
  | 'COACH_ASSIGNED' 
  | 'TOUR_IN_PROGRESS' 
  | 'COMPLETED_SETTLED';

export interface CharterContractBooking {
  id: string;
  contractCode: string; // e.g. CHT-2026-9912
  clientName: string;
  organizationName: string;
  clientPhone: string;
  clientEmail: string;
  tourType: CharterTourType;
  startDate: string;
  endDate: string;
  totalTourDays: number;
  pickupCity: string;
  destinationRoute: string;
  estimatedKm: number;
  billableKm: number;
  busType: string;
  busVehicleNumber?: string;
  ratePerKmInr: number;
  crewBattaInr: number;
  tollPermitEstInr: number;
  subtotalInr: number;
  gst5Inr: number;
  totalContractValueInr: number;
  advanceDepositInr: number;
  balanceDueInr: number;
  status: CharterStatus;
  itinerarySummary: string;
  timestamp: string;
}

