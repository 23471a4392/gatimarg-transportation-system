export type ConcessionType = 
  | 'AC_EXECUTIVE_PASSENGER_LOUNGE'
  | 'FAST_FOOD_COURT_KIOSK'
  | 'PHARMACY_TRAVEL_ESSENTIALS'
  | 'BEVERAGE_COFFEE_STALL'
  | 'SOUVENIR_LOCAL_HANDICRAFTS';

export interface ConcessionContract {
  contractId: string;
  concessionaireName: string;
  terminalLocation: 'HYDERABAD_MGBS' | 'VIJAYAWADA_PNBS' | 'SURYAPET_MIDWAY_PLAZA';
  stallUnitNumber: string; // e.g. STALL-MGBS-G12
  concessionType: ConcessionType;
  leasedAreaSqFt: number;
  monthlyMinimumGuaranteeInr: number;
  turnoverRevenueSharePercent: number; // e.g. 10%
  subMeterElectricityKwhRateInr: number;
  waterMonthlyFlatInr: number;
  gstinNumber: string;
  contractValidUntil: string;
}

export interface MonthlyConcessionBillingSettlement {
  settlementInvoiceNumber: string;
  contractId: string;
  concessionaireName: string;
  stallUnitNumber: string;
  billingMonth: string; // e.g. "August 2026"
  declaredMonthlyGrossSalesInr: number;
  revenueShareAmountInr: number;
  actualRentPayableInr: number; // Max(MMG, RevenueShare)
  electricityUnitsConsumedKwh: number;
  electricityChargesInr: number;
  waterChargesInr: number;
  totalBeforeGstInr: number;
  gst18PercentInr: number;
  tdsDeductedInr: number; // 10% on rent under 194-I
  netPayableToGatiMargInr: number;
  paymentStatus: 'PAYMENT_RECEIVED_RECONCILED' | 'INVOICE_DISPATCHED_PENDING' | 'OVERDUE_DEFAULT_NOTICE';
  settlementDate: string;
}
