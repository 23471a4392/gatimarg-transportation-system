import {
  FleetBusAssetRecord,
  EmiAmortizationMonthlyInstallment,
  DepreciationMethod,
  FinancingLender,
} from '../types/assetDepreciation';

export const INITIAL_FLEET_ASSETS: FleetBusAssetRecord[] = [
  {
    assetTag: 'FA-BUS-2024-001',
    busVehicleNumber: 'TS 09 UA 7788',
    chassisVinNumber: 'YV3R86228NA889104',
    makeModel: 'Volvo B11R 9600 Multi-Axle Luxury Sleeper (15m)',
    procurementDate: '2024-04-15',
    usefulLifeYears: 8,
    capitalizedOriginalCostInr: 16500000, // ₹1.65 Cr
    residualSalvageValueInr: 825000, // 5% residual
    accumulatedDepreciationInr: 4898437,
    currentBookValueInr: 11601563,
    depreciationMethod: 'STRAIGHT_LINE_SLM',
    financingLender: 'HDFC_BANK_COMMERCIAL_VEHICLE',
    loanAccountNumber: 'HDFC-CV-HYD-991204',
    principalLoanAmountInr: 12000000,
    annualInterestRatePercent: 8.85,
    loanTenureMonths: 60,
    monthlyEmiAmountInr: 248237,
    remainingLoanBalanceInr: 7642100,
    isHypothecationActive: true,
  },
  {
    assetTag: 'FA-BUS-2025-004',
    busVehicleNumber: 'TS 08 UB 9900',
    chassisVinNumber: 'MAT702008RA441209',
    makeModel: 'BharatBenz 1624 AC 2+1 Air-Suspension Sleeper',
    procurementDate: '2025-01-20',
    usefulLifeYears: 8,
    capitalizedOriginalCostInr: 7800000, // ₹78 Lakhs
    residualSalvageValueInr: 390000,
    accumulatedDepreciationInr: 1543750,
    currentBookValueInr: 6256250,
    depreciationMethod: 'STRAIGHT_LINE_SLM',
    financingLender: 'SBI_INFRA_AUTO_LOAN',
    loanAccountNumber: 'SBI-AUTO-CV-441092',
    principalLoanAmountInr: 6000000,
    annualInterestRatePercent: 8.65,
    loanTenureMonths: 48,
    monthlyEmiAmountInr: 148348,
    remainingLoanBalanceInr: 4120000,
    isHypothecationActive: true,
  },
  {
    assetTag: 'FA-BUS-2025-007',
    busVehicleNumber: 'AP 16 TE 5503',
    chassisVinNumber: 'EV-OLECTRA-CX2-88129',
    makeModel: 'Olectra-BYD eBus 12m Intercity Electric Coach',
    procurementDate: '2025-06-10',
    usefulLifeYears: 10,
    capitalizedOriginalCostInr: 21000000, // ₹2.10 Cr
    residualSalvageValueInr: 1050000,
    accumulatedDepreciationInr: 2394000,
    currentBookValueInr: 18606000,
    depreciationMethod: 'WRITTEN_DOWN_VALUE_WDV', // Section 32 30% Accelerated EV
    financingLender: 'TATA_MOTORS_FINANCE',
    loanAccountNumber: 'TMF-EV-COMM-88123',
    principalLoanAmountInr: 15000000,
    annualInterestRatePercent: 8.40,
    loanTenureMonths: 72,
    monthlyEmiAmountInr: 265894,
    remainingLoanBalanceInr: 12840000,
    isHypothecationActive: true,
  },
];

export class AssetDepreciationService {
  /**
   * Calculates monthly standard loan EMI
   */
  public static calculateEmi(
    principal: number,
    annualRatePercent: number,
    tenureMonths: number
  ): number {
    const monthlyRate = annualRatePercent / 12 / 100;
    const emi =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
      (Math.pow(1 + monthlyRate, tenureMonths) - 1);

    return Math.round(emi);
  }

  /**
   * Generates next 6 months amortization schedule
   */
  public static generateAmortizationSample(
    asset: FleetBusAssetRecord
  ): EmiAmortizationMonthlyInstallment[] {
    const installments: EmiAmortizationMonthlyInstallment[] = [];
    let currentPrincipal = asset.remainingLoanBalanceInr;
    const monthlyRate = asset.annualInterestRatePercent / 12 / 100;
    const emi = asset.monthlyEmiAmountInr;

    for (let i = 1; i <= 6; i++) {
      const interest = Math.round(currentPrincipal * monthlyRate);
      const principalPart = Math.min(currentPrincipal, emi - interest);
      const closing = Math.max(0, currentPrincipal - principalPart);

      installments.push({
        monthNumber: i,
        installmentDate: `2026-09-${String(i + 4).padStart(2, '0')}`,
        openingPrincipalInr: currentPrincipal,
        monthlyEmiInr: emi,
        principalComponentInr: principalPart,
        interestComponentInr: interest,
        closingPrincipalInr: closing,
      });

      currentPrincipal = closing;
    }

    return installments;
  }
}
