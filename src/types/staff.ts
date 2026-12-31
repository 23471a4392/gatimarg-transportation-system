export type LicenseCategory = 'LMV' | 'HMV_PSV' | 'TRANS_PASSENGER';

export interface CommercialDriverCredentials {
  driverId: string;
  licenseNumber: string;
  licenseCategory: LicenseCategory;
  badgeNumber: string;
  issuingRtoState: string;
  licenseExpiryDate: string;
  medicalFitnessCertDate: string;
  yearsExperience: number;
  totalAccidentFreeKm: number;
  safetyScorePercentage: number;
  alcoholBreathalyzerLastPassed: string;
}

export type ShiftState = 'on_duty' | 'driving' | 'mandatory_rest' | 'weekly_off' | 'standby_depot';

export interface CrewDutyShift {
  id: string;
  staffId: string;
  staffName: string;
  staffRole: 'driver' | 'conductor';
  date: string;
  shiftState: ShiftState;
  assignedTripId?: string;
  assignedTripCode?: string;
  assignedBusNumber?: string;
  dutyStartScheduled: string;
  dutyEndScheduled: string;
  actualDutyStart?: string;
  actualDutyEnd?: string;
  consecutiveDrivingMinutes: number;
  restMinutesBeforeShift: number;
  isRestCompliant: boolean; // Motor Transport Workers Act: Minimum 8 hours rest required
  fatigueWarningFlag: boolean;
  notes?: string;
}

export interface CrewRosterSummary {
  date: string;
  totalDriversOnDuty: number;
  totalConductorsOnDuty: number;
  crewsOnHighway: number;
  crewsOnMandatoryRest: number;
  unassignedReserveCrews: number;
  fatigueViolationsCount: number;
}
