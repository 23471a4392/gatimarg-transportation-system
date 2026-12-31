export interface CurrencyDenominations {
  note500: number;
  note200: number;
  note100: number;
  note50: number;
  note20: number;
  note10: number;
  coins: number;
}

export type RemittanceStatus = 'PENDING_AUDIT' | 'ACCEPTED_VERIFIED' | 'DISCREPANCY_FLAGGED';

export interface ConductorRemittanceSlip {
  id: string;
  remittanceCode: string; // e.g. REMIT-2026-9810
  tripId: string;
  tripCode: string;
  busVehicleNumber: string;
  conductorId: string;
  conductorName: string;
  etmSerialNumber: string;
  passengersCarried: number;
  onlinePrepaidAmountInr: number;
  enrouteCashTicketsInr: number;
  excessLuggageCashInr: number;
  targetRemittanceInr: number;
  actualPhysicalCashInr: number;
  discrepancyInr: number; // >0 is excess, <0 is shortage
  denominations: CurrencyDenominations;
  status: RemittanceStatus;
  cashierName?: string;
  discrepancyReason?: string;
  timestamp: string;
}
