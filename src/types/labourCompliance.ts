export type StaffCategory = 'HEAVY_DRIVER' | 'CONDUCTOR' | 'WORKSHOP_MECHANIC' | 'DEPOT_SUPERVISOR';

export interface LabourMusterEntry {
  employeeId: string;
  employeeName: string;
  category: StaffCategory;
  depotCode: string;
  daysWorked: number;
  overtimeHours: number;
  monthlyBasicDaInr: number;
  yearsOfService: number;
  pfContributionEmployeeInr: number;
  pfContributionEmployerInr: number;
  esiDeductionInr: number;
  gratuityAccruedInr: number;
  formTCompliant: boolean;
  lastWeeklyRestDate: string;
}
