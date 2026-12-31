export type DepreciationMethod = 'STRAIGHT_LINE_SLM' | 'WRITTEN_DOWN_VALUE_WDV';

export type FinancingLender = 'HDFC_BANK_COMMERCIAL_VEHICLE' | 'SBI_INFRA_AUTO_LOAN' | 'TATA_MOTORS_FINANCE';

export interface FleetBusAssetRecord {
  assetTag: string; // e.g. FA-BUS-2026-01
  busVehicleNumber: string;
  chassisVinNumber: string;
  makeModel: string;
  procurementDate: string;
  usefulLifeYears: number; // e.g. 8 years
  capitalizedOriginalCostInr: number; // e.g. ₹1,45,00,000 for Volvo 9600
  residualSalvageValueInr: number;
  accumulatedDepreciationInr: number;
  currentBookValueInr: number;
  depreciationMethod: DepreciationMethod;
  financingLender: FinancingLender;
  loanAccountNumber: string;
  principalLoanAmountInr: number;
  annualInterestRatePercent: number; // e.g. 8.75%
  loanTenureMonths: number;
  monthlyEmiAmountInr: number;
  remainingLoanBalanceInr: number;
  isHypothecationActive: boolean;
}

export interface EmiAmortizationMonthlyInstallment {
  monthNumber: number;
  installmentDate: string;
  openingPrincipalInr: number;
  monthlyEmiInr: number;
  principalComponentInr: number;
  interestComponentInr: number;
  closingPrincipalInr: number;
}
