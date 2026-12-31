import { ComplianceCertificate, PreTripInspection, CrewDutyShift } from '../types';

export interface VehicleComplianceAudit {
  busId: string;
  busNumber: string;
  isCompliantForDispatch: boolean;
  blockingReasons: string[];
  warningReasons: string[];
  certificatesAudited: Array<{
    type: string;
    certificateNumber: string;
    expiryDate: string;
    daysRemaining: number;
    status: 'valid' | 'expiring_soon' | 'expired';
  }>;
  preTripInspectionStatus: 'passed' | 'failed' | 'not_performed';
  gatePassGranted: boolean;
}

export interface CrewFatigueAudit {
  staffId: string;
  staffName: string;
  role: 'driver' | 'conductor';
  isCompliantForShift: boolean;
  restHoursBeforeShift: number;
  minimumMandatoryRestHours: number; // 8.0 hours
  fatigueRiskLevel: 'low' | 'moderate' | 'critical_violation';
  violations: string[];
}

export class StatutoryComplianceEngine {
  public static auditVehicleCompliance(
    busId: string,
    busNumber: string,
    certificates: ComplianceCertificate[],
    latestInspection?: PreTripInspection
  ): VehicleComplianceAudit {
    const blockingReasons: string[] = [];
    const warningReasons: string[] = [];
    const now = new Date();

    const certificatesAudited = certificates.map((cert) => {
      const expiry = new Date(cert.expiryDate);
      const diffMs = expiry.getTime() - now.getTime();
      const daysRemaining = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

      let status: 'valid' | 'expiring_soon' | 'expired' = 'valid';
      if (daysRemaining <= 0) {
        status = 'expired';
        blockingReasons.push(`Statutory Certificate Expired: ${cert.certificateType.toUpperCase()} (expired ${Math.abs(daysRemaining)} days ago).`);
      } else if (daysRemaining <= 15) {
        status = 'expiring_soon';
        warningReasons.push(`Renewal Urgent: ${cert.certificateType.toUpperCase()} expires in ${daysRemaining} days.`);
      }

      return {
        type: cert.certificateType,
        certificateNumber: cert.certificateNumber,
        expiryDate: cert.expiryDate,
        daysRemaining,
        status,
      };
    });

    let preTripInspectionStatus: 'passed' | 'failed' | 'not_performed' = 'not_performed';
    let gatePassGranted = false;

    if (latestInspection) {
      if (latestInspection.passed && latestInspection.gatePassIssued) {
        preTripInspectionStatus = 'passed';
        gatePassGranted = true;
      } else {
        preTripInspectionStatus = 'failed';
        blockingReasons.push(`Pre-trip inspection failed or critical defect flagged: ${latestInspection.defectNotes || 'Brake or safety defect'}`);
      }
    } else {
      warningReasons.push('Pre-trip physical inspection has not yet been recorded for today.');
    }

    const isCompliantForDispatch = blockingReasons.length === 0;

    return {
      busId,
      busNumber,
      isCompliantForDispatch,
      blockingReasons,
      warningReasons,
      certificatesAudited,
      preTripInspectionStatus,
      gatePassGranted: isCompliantForDispatch && gatePassGranted,
    };
  }

  public static auditCrewShiftCompliance(shift: CrewDutyShift): CrewFatigueAudit {
    const violations: string[] = [];
    const minimumMandatoryRestHours = 8.0;
    const restHours = shift.restMinutesBeforeShift / 60;

    let fatigueRiskLevel: 'low' | 'moderate' | 'critical_violation' = 'low';

    if (restHours < minimumMandatoryRestHours) {
      fatigueRiskLevel = 'critical_violation';
      violations.push(
        `Motor Transport Workers Act Violation: Crew was given only ${restHours.toFixed(1)}h rest before this shift (Mandatory: 8.0h).`
      );
    } else if (restHours < 10.0) {
      fatigueRiskLevel = 'moderate';
    }

    if (shift.consecutiveDrivingMinutes > 300) {
      // More than 5 continuous driving hours without mandatory 30-min break
      fatigueRiskLevel = 'critical_violation';
      violations.push('Exceeded 5 hours of continuous driving without mandatory 30-minute rest halt.');
    }

    return {
      staffId: shift.staffId,
      staffName: shift.staffName,
      role: shift.staffRole,
      isCompliantForShift: violations.length === 0,
      restHoursBeforeShift: Number(restHours.toFixed(1)),
      minimumMandatoryRestHours,
      fatigueRiskLevel,
      violations,
    };
  }
}
