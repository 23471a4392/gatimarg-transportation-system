import type { LabourMusterEntry } from '../types/labourCompliance';

export const INITIAL_LABOUR_MUSTER: LabourMusterEntry[] = [
  {
    employeeId: 'EMP-DRV-101',
    employeeName: 'R. Anjaneyulu',
    category: 'HEAVY_DRIVER',
    depotCode: 'HYD-MGBS-01',
    daysWorked: 26,
    overtimeHours: 6,
    monthlyBasicDaInr: 32000,
    yearsOfService: 9,
    pfContributionEmployeeInr: 3840,
    pfContributionEmployerInr: 3840,
    esiDeductionInr: 0,
    gratuityAccruedInr: 166154,
    formTCompliant: true,
    lastWeeklyRestDate: '2026-08-30',
  },
  {
    employeeId: 'EMP-CND-214',
    employeeName: 'V. Prabhakar',
    category: 'CONDUCTOR',
    depotCode: 'HYD-MGBS-01',
    daysWorked: 25,
    overtimeHours: 4,
    monthlyBasicDaInr: 19500,
    yearsOfService: 6,
    pfContributionEmployeeInr: 2340,
    pfContributionEmployerInr: 2340,
    esiDeductionInr: 146,
    gratuityAccruedInr: 67500,
    formTCompliant: true,
    lastWeeklyRestDate: '2026-08-31',
  },
  {
    employeeId: 'EMP-MEC-308',
    employeeName: 'G. Yadaiah',
    category: 'WORKSHOP_MECHANIC',
    depotCode: 'VJA-AUTO-02',
    daysWorked: 27,
    overtimeHours: 14,
    monthlyBasicDaInr: 24000,
    yearsOfService: 11,
    pfContributionEmployeeInr: 2880,
    pfContributionEmployerInr: 2880,
    esiDeductionInr: 0,
    gratuityAccruedInr: 152308,
    formTCompliant: false,
    lastWeeklyRestDate: '2026-08-24',
  },
];

export class LabourComplianceService {
  /**
   * Payment of Gratuity Act 1972 formula: (15 / 26) * lastDrawnBasicDa * completedYears
   * Eligible after 5 continuous years of service.
   */
  public static computeGratuity(monthlyBasicDaInr: number, yearsOfService: number): number {
    if (yearsOfService < 5 || monthlyBasicDaInr <= 0) return 0;
    return Math.round((15 / 26) * monthlyBasicDaInr * Math.floor(yearsOfService));
  }

  /**
   * EPF (12% employee + 12% employer) and ESI (0.75% employee if wage <= ₹21,000)
   */
  public static computeStatutoryDeductions(monthlyBasicDaInr: number): {
    pfEmployee: number;
    pfEmployer: number;
    esiEmployee: number;
  } {
    const safeWage = Math.max(0, monthlyBasicDaInr);
    const pfEmployee = Math.round(safeWage * 0.12);
    const pfEmployer = Math.round(safeWage * 0.12);
    const esiEmployee = safeWage <= 21000 ? Math.round(safeWage * 0.0075) : 0;
    return { pfEmployee, pfEmployer, esiEmployee };
  }

  /**
   * Motor Transport Workers Act 1961 overtime limit check (<= 12 hrs/month recommended threshold here)
   */
  public static isFormTCompliant(daysWorked: number, overtimeHours: number): boolean {
    return daysWorked <= 26 && overtimeHours <= 12;
  }
}
