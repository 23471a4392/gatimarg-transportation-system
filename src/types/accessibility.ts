export type PrmAssistanceType = 
  | 'WHEELCHAIR_LIFT_BOARDING' 
  | 'VISUALLY_IMPAIRED_ESCORT' 
  | 'HEARING_IMPAIRED_ALERTS' 
  | 'STRETCHER_PATIENT_TRANSFER' 
  | 'GERIATRIC_PORTER_ASSIST';

export type PrmRequestStatus = 
  | 'REGISTERED_PENDING_ESCORT' 
  | 'ESCORT_ASSIGNED' 
  | 'SAFELY_BOARDED_SECURED' 
  | 'COMPLETED_ALIGHTED';

export interface WheelchairLiftTelemetry {
  busVehicleNumber: string;
  hydraulicPressureBar: number; // 180 to 210 Bar normal
  safeWorkingLoadKg: number; // 350 kg
  interlockStatus: 'SAFETY_LOCKED_DRIVE_READY' | 'DEPLOYED_INTERLOCK_ENGAGED';
  cycleCount: number;
  lastLoadTestedDate: string;
  isQStraintSecurementLocked: boolean;
}

export interface PrmAssistanceRequest {
  id: string;
  assistanceCode: string; // e.g. PRM-HYD-2026-8812
  pnr: string;
  passengerName: string;
  passengerPhone: string;
  assistanceType: PrmAssistanceType;
  assignedBerth: string; // e.g. L-01 (Accessible Bay)
  boardingTerminal: string;
  assignedEscortName?: string;
  status: PrmRequestStatus;
  medicalNotes?: string;
  timestamp: string;
}
