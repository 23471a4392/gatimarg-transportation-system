import { describe, expect, it } from 'vitest';
import { LabourComplianceService } from '../src/services/labourComplianceService';

describe('LabourComplianceService', () => {
  it('applies Payment of Gratuity Act 1972 formula only after 5 years', () => {
    expect(LabourComplianceService.computeGratuity(30000, 4)).toBe(0);
    expect(LabourComplianceService.computeGratuity(26000, 10)).toBe(150000);
  });

  it('computes PF/ESI statutory deductions and Form T overtime compliance', () => {
    expect(LabourComplianceService.computeStatutoryDeductions(20000)).toEqual({
      pfEmployee: 2400,
      pfEmployer: 2400,
      esiEmployee: 150,
    });
    expect(LabourComplianceService.computeStatutoryDeductions(32000).esiEmployee).toBe(0);
    expect(LabourComplianceService.isFormTCompliant(26, 12)).toBe(true);
    expect(LabourComplianceService.isFormTCompliant(27, 4)).toBe(false);
    expect(LabourComplianceService.isFormTCompliant(25, 16)).toBe(false);
  });
});
