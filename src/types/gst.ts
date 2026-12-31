export interface GstTaxRateRule {
  sacCode: string; // e.g. '9964' (Passenger Transport) or '9965' (Goods Transport)
  serviceCategory: string;
  isInterstate: boolean;
  cgstRatePercent: number;
  sgstRatePercent: number;
  igstRatePercent: number;
  itcEligible: boolean;
}

export interface EWayBillRecord {
  id: string;
  ewayBillNumber: string; // 12-digit statutory number
  generatedAt: string;
  validUntil: string;
  consignorGstin: string;
  consignorTradeName: string;
  consigneeGstin: string;
  consigneeTradeName: string;
  placeOfDeliveryState: string;
  placeOfDeliveryPincode: string;
  consignmentValueInr: number;
  hsnCode: string;
  itemDescription: string;
  transporterGstin: string;
  transporterName: string;
  busVehicleNumber: string;
  transportMode: 'ROAD_BUS_CARGO_HOLD';
  distanceKm: number;
  partAStatus: 'VALID_ACTIVE';
  partBStatus: 'VEHICLE_UPDATED';
  qrCodeDigest: string;
}

export interface Gstr1SummaryPeriod {
  filingPeriodMonthYear: string; // e.g. 'AUGUST 2026'
  returnFilingStatus: 'READY_TO_FILE' | 'FILED_ARN_ISSUED' | 'OVERDUE';
  arnNumber?: string;
  b2bInvoiceCount: number;
  b2bTaxableValueInr: number;
  b2cInterstateTaxableValueInr: number;
  b2cIntrastateTaxableValueInr: number;
  totalCgstCollectedInr: number;
  totalSgstCollectedInr: number;
  totalIgstCollectedInr: number;
  totalGrossGstPayableInr: number;
  inputTaxCreditOffsetInr: number;
  netCashGstRemittedInr: number;
}
