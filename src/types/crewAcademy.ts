export type TrainingModuleCategory = 
  | 'FULL_MOTION_SIMULATOR_NIGHT_DRIVING'
  | 'FIRE_SUPPRESSION_EMERGENCY_EVAC'
  | 'EV_HIGH_VOLTAGE_SAFETY_600V'
  | 'DEFENSIVE_DRIVING_AQUAPLANING';

export type CertificationStatus = 'CERTIFIED_VALID' | 'DUE_FOR_RECERTIFICATION' | 'ENROLLED_IN_PROGRESS';

export interface DriverTrainingEnrollment {
  enrollmentId: string;
  driverId: string;
  driverName: string;
  employeeBadgeNumber: string;
  commercialHmvLicenseNumber: string;
  courseTitle: string;
  category: TrainingModuleCategory;
  simulatorScorePercent: number; // e.g. 92%
  emergencyBrakingReactionMs: number; // e.g. 420 ms
  certificationStatus: CertificationStatus;
  certificateSerialNumber: string;
  certifiedDate: string;
  validUntil: string;
  chiefInstructorName: string;
}

export interface TrainingCourseCurriculum {
  courseCode: string;
  courseTitle: string;
  category: TrainingModuleCategory;
  durationHours: number;
  simulatorHoursMandatory: number;
  cirtAccreditationNumber: string;
  passingScorePercent: number;
}
