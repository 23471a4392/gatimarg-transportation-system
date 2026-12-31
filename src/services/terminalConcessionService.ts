import {
  ConcessionContract,
  MonthlyConcessionBillingSettlement,
  ConcessionType,
} from '../types/terminalConcession';

export const INITIAL_CONCESSION_CONTRACTS: ConcessionContract[] = [
  {
    contractId: 'cnc-01',
    concessionaireName: 'Swagath Grand Terminal Food Court',
    terminalLocation: 'HYDERABAD_MGBS',
    stallUnitNumber: 'STALL-MGBS-FC01',
    concessionType: 'FAST_FOOD_COURT_KIOSK',
    leasedAreaSqFt: 850,
    monthlyMinimumGuaranteeInr: 120000,
    turnoverRevenueSharePercent: 10,
    subMeterElectricityKwhRateInr: 11.5,
    waterMonthlyFlatInr: 4500,
    gstinNumber: '36AABCS9912E1ZU',
    contractValidUntil: '2028-12-31',
  },
  {
    contractId: 'cnc-02',
    concessionaireName: 'GatiMarg Executive VIP Passenger Lounge',
    terminalLocation: 'HYDERABAD_MGBS',
    stallUnitNumber: 'LOUNGE-MGBS-VIP01',
    concessionType: 'AC_EXECUTIVE_PASSENGER_LOUNGE',
    leasedAreaSqFt: 1400,
    monthlyMinimumGuaranteeInr: 180000,
    turnoverRevenueSharePercent: 12,
    subMeterElectricityKwhRateInr: 11.5,
    waterMonthlyFlatInr: 6000,
    gstinNumber: '36AAACG4410R1ZK',
    contractValidUntil: '2029-06-30',
  },
  {
    contractId: 'cnc-03',
    concessionaireName: 'Sri Krishna Sweets & Travel Snacks',
    terminalLocation: 'VIJAYAWADA_PNBS',
    stallUnitNumber: 'STALL-PNBS-K04',
    concessionType: 'FAST_FOOD_COURT_KIOSK',
    leasedAreaSqFt: 350,
    monthlyMinimumGuaranteeInr: 65000,
    turnoverRevenueSharePercent: 8,
    subMeterElectricityKwhRateInr: 10.8,
    waterMonthlyFlatInr: 2500,
    gstinNumber: '37AAACS8810M1ZP',
    contractValidUntil: '2027-09-30',
  },
];

export const INITIAL_SETTLEMENTS: MonthlyConcessionBillingSettlement[] = [
  {
    settlementInvoiceNumber: 'CNC-INV-2026-0801',
    contractId: 'cnc-01',
    concessionaireName: 'Swagath Grand Terminal Food Court',
    stallUnitNumber: 'STALL-MGBS-FC01',
    billingMonth: 'August 2026',
    declaredMonthlyGrossSalesInr: 1540000,
    revenueShareAmountInr: 154000, // 10% of 15.4L > MMG 1.2L
    actualRentPayableInr: 154000,
    electricityUnitsConsumedKwh: 2450,
    electricityChargesInr: 28175,
    waterChargesInr: 4500,
    totalBeforeGstInr: 186675,
    gst18PercentInr: 33601.5,
    tdsDeductedInr: 15400,
    netPayableToGatiMargInr: 204876.5,
    paymentStatus: 'PAYMENT_RECEIVED_RECONCILED',
    settlementDate: '2026-09-02',
  },
];

export class TerminalConcessionService {
  /**
   * Calculates monthly concessionaire settlement
   */
  public static calculateSettlement(
    contract: ConcessionContract,
    grossSales: number,
    electricityUnits: number
  ): {
    actualRent: number;
    electricityCost: number;
    totalBeforeGst: number;
    gst18: number;
    tds10: number;
    netPayable: number;
  } {
    const revShare = Math.round((grossSales * contract.turnoverRevenueSharePercent) / 100);
    const actualRent = Math.max(contract.monthlyMinimumGuaranteeInr, revShare);
    const electricityCost = Math.round(electricityUnits * contract.subMeterElectricityKwhRateInr);
    const totalBeforeGst = actualRent + electricityCost + contract.waterMonthlyFlatInr;
    const gst18 = Math.round(totalBeforeGst * 0.18 * 10) / 10;
    const tds10 = Math.round(actualRent * 0.10); // 10% TDS on rent
    const netPayable = Math.round((totalBeforeGst + gst18 - tds10) * 10) / 10;

    return { actualRent, electricityCost, totalBeforeGst, gst18, tds10, netPayable };
  }
}
