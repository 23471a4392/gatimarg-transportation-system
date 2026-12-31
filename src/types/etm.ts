export type PassengerConcessionType = 
  | 'GENERAL_ADULT' 
  | 'CHILD_HALF_TICKET' 
  | 'SENIOR_CITIZEN' 
  | 'STUDENT_PASS' 
  | 'DIFFERENTLY_ABLED';

export type EtmPaymentMode = 'CASH' | 'UPI_QR' | 'NCMC_TRANSIT_CARD';

export interface RouteStage {
  stageIndex: number;
  stageName: string;
  distanceKm: number;
  adultFareFromOriginInr: number;
}

export interface EtmIssuedTicket {
  id: string;
  ticketNumber: string; // e.g. ETM-HYD-991201
  machineSerial: string; // e.g. VERIFONE-ETM-7701
  tripCode: string;
  busVehicleNumber: string;
  conductorId: string;
  conductorName: string;
  fromStage: string;
  toStage: string;
  distanceKm: number;
  adultCount: number;
  childCount: number;
  concessionType: PassengerConcessionType;
  luggageKg: number;
  luggageFareInr: number;
  ticketFareInr: number;
  gst5Inr: number;
  totalFareInr: number;
  paymentMode: EtmPaymentMode;
  timestamp: string;
}

export interface EtmShiftSummary {
  machineSerial: string;
  tripCode: string;
  totalTickets: number;
  totalPassengers: number;
  totalCashInr: number;
  totalUpiInr: number;
  totalLuggageInr: number;
  grossCollectionInr: number;
}
