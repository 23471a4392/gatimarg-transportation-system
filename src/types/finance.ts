export interface ExpenseLineItem {
  id: string;
  category: 'diesel_fuel' | 'highway_tolls' | 'driver_bata' | 'conductor_bata' | 'depot_cleaning' | 'terminal_parking' | 'maintenance_minor';
  description: string;
  amountInr: number;
  receiptNumber?: string;
  paymentMode: 'fastag' | 'fleet_fuel_card' | 'cash_advance' | 'company_upi';
  recordedAt: string;
}

export interface TripProfitLoss {
  tripId: string;
  tripCode: string;
  busNumber: string;
  routeName: string;
  travelDate: string;
  totalSeats: number;
  seatsSold: number;
  occupancyPercentage: number;
  grossTicketSales: number;
  gstCollected: number;
  netRevenueAfterGst: number;
  expenses: ExpenseLineItem[];
  totalOperatingExpenses: number;
  fuelCostTotal: number;
  tollCostTotal: number;
  crewCostTotal: number;
  terminalDepotCostTotal: number;
  netTripProfitMarginInr: number;
  netTripProfitMarginPercent: number;
  revenuePerSeatKm: number;
  costPerSeatKm: number;
}

export interface GSTInvoiceBreakdown {
  invoiceNumber: string;
  invoiceDate: string;
  sacCode: string; // "9964" Passenger Transport Service
  supplierGstin: string;
  supplierTradeName: string;
  supplierAddress: string;
  customerGstin?: string;
  customerName: string;
  customerBillingAddress?: string;
  placeOfSupplyState: string;
  bookingPnr: string;
  ticketFareSubtotal: number;
  concessionDiscount: number;
  taxableValue: number;
  isInterstateSupply: boolean;
  cgstRatePercent: number;
  cgstAmountInr: number;
  sgstRatePercent: number;
  sgstAmountInr: number;
  igstRatePercent: number;
  igstAmountInr: number;
  totalInvoiceAmount: number;
  digitalSignatureHash: string;
}

export interface CashDenominationBreakdown {
  notes500: number;
  notes200: number;
  notes100: number;
  notes50: number;
  notes20: number;
  notes10: number;
  coinsTotal: number;
  totalPhysicalCash: number;
}

export interface ConductorRemittanceEnvelope {
  id: string;
  envelopeNumber: string;
  conductorId: string;
  conductorName: string;
  tripId: string;
  tripCode: string;
  busNumber: string;
  travelDate: string;
  denominations: CashDenominationBreakdown;
  digitalCollectionsUpi: number;
  totalRemittanceAmount: number;
  expectedRevenuePerSystem: number;
  varianceAmount: number;
  hasVariance: boolean;
  cashierName?: string;
  remittedAt: string;
  cashierSignedOff: boolean;
  notes?: string;
}
