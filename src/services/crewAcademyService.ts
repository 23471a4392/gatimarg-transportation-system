import {
  DriverTrainingEnrollment,
  TrainingCourseCurriculum,
  TrainingModuleCategory,
  CertificationStatus,
} from '../types/crewAcademy';

export const TRAINING_CURRICULUM: TrainingCourseCurriculum[] = [
  {
    courseCode: 'CIRT-SIM-01',
    courseTitle: 'Full-Motion 6-DOF Night Highway Driving & Retarder Simulator',
    category: 'FULL_MOTION_SIMULATOR_NIGHT_DRIVING',
    durationHours: 16,
    simulatorHoursMandatory: 10,
    cirtAccreditationNumber: 'CIRT/SIM-HMV/2024/9912',
    passingScorePercent: 85,
  },
  {
    courseCode: 'ASDC-EV-02',
    courseTitle: 'Electric Intercity Bus High-Voltage 600V De-energization Protocols',
    category: 'EV_HIGH_VOLTAGE_SAFETY_600V',
    durationHours: 12,
    simulatorHoursMandatory: 4,
    cirtAccreditationNumber: 'ASDC/EV-BUS-SAFETY/2025/4410',
    passingScorePercent: 90,
  },
  {
    courseCode: 'CIRT-FIRE-03',
    courseTitle: 'Passenger Crisis Management, Emergency Window Punch & Saloon Fire Drills',
    category: 'FIRE_SUPPRESSION_EMERGENCY_EVAC',
    durationHours: 8,
    simulatorHoursMandatory: 2,
    cirtAccreditationNumber: 'CIRT/FIRE-EVAC/2023/8812',
    passingScorePercent: 80,
  },
];

export const INITIAL_DRIVER_ENROLLMENTS: DriverTrainingEnrollment[] = [
  {
    enrollmentId: 'enr-01',
    driverId: 'drv-01',
    driverName: 'R. Keshava Rao (Lead Captain)',
    employeeBadgeNumber: 'EMP-CAP-8812',
    commercialHmvLicenseNumber: 'TS09-20120048812',
    courseTitle: 'Full-Motion 6-DOF Night Highway Driving & Retarder Simulator',
    category: 'FULL_MOTION_SIMULATOR_NIGHT_DRIVING',
    simulatorScorePercent: 96,
    emergencyBrakingReactionMs: 380, // High reflex
    certificationStatus: 'CERTIFIED_VALID',
    certificateSerialNumber: 'CERT-CIRT-2025-9012',
    certifiedDate: '2025-10-15',
    validUntil: '2026-10-15',
    chiefInstructorName: 'Capt. M. Satyanarayana (Retd.)',
  },
  {
    enrollmentId: 'enr-02',
    driverId: 'drv-02',
    driverName: 'S. Narsing Rao',
    employeeBadgeNumber: 'EMP-CAP-9014',
    commercialHmvLicenseNumber: 'TS08-20150099410',
    courseTitle: 'Electric Intercity Bus High-Voltage 600V De-energization Protocols',
    category: 'EV_HIGH_VOLTAGE_SAFETY_600V',
    simulatorScorePercent: 88,
    emergencyBrakingReactionMs: 460,
    certificationStatus: 'CERTIFIED_VALID',
    certificateSerialNumber: 'CERT-ASDC-2026-1142',
    certifiedDate: '2026-03-20',
    validUntil: '2027-03-20',
    chiefInstructorName: 'Er. V. Chandrasekhar',
  },
  {
    enrollmentId: 'enr-03',
    driverId: 'drv-03',
    driverName: 'P. Somalingam',
    employeeBadgeNumber: 'EMP-CAP-7719',
    commercialHmvLicenseNumber: 'AP16-20100033109',
    courseTitle: 'Full-Motion 6-DOF Night Highway Driving & Retarder Simulator',
    category: 'FULL_MOTION_SIMULATOR_NIGHT_DRIVING',
    simulatorScorePercent: 78,
    emergencyBrakingReactionMs: 540,
    certificationStatus: 'DUE_FOR_RECERTIFICATION',
    certificateSerialNumber: 'CERT-CIRT-2024-8810',
    certifiedDate: '2024-08-10',
    validUntil: '2025-08-10',
    chiefInstructorName: 'Capt. M. Satyanarayana (Retd.)',
  },
];

export class CrewAcademyService {
  /**
   * Evaluates simulator score against CIRT threshold
   */
  public static evaluateScore(
    scorePercent: number,
    passingThreshold: number = 85
  ): {
    passed: boolean;
    status: CertificationStatus;
  } {
    if (scorePercent >= passingThreshold) {
      return { passed: true, status: 'CERTIFIED_VALID' };
    }
    return { passed: false, status: 'ENROLLED_IN_PROGRESS' };
  }
}
