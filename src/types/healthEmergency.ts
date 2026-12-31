export type MedicalEmergencyType = 
  | 'CARDIAC_CHEST_PAIN_AED_ALERT'
  | 'RESPIRATORY_DISTRESS_ASTHMA'
  | 'DIABETIC_HYPOGLYCEMIA_SHOCK'
  | 'HEAT_STROKE_DEHYDRATION'
  | 'SEVERE_TRAUMA_INJURY';

export type MedicalIncidentUrgency = 'CRITICAL_AMBULANCE_INTERCEPT' | 'STABILIZED_ONBOARD_OXYGEN' | 'RESOLVED_FIRST_AID';

export interface PassengerVitalsTelemetry {
  pulseRateBpm: number;
  bloodOxygenSpo2Percent: number;
  systolicBp: number;
  diastolicBp: number;
  bloodSugarMgDl?: number;
  aedShockAdvised: boolean;
}

export interface HighwayMedicalEmergencyDocket {
  docketId: string; // e.g. MED-EMG-2026-0811
  tripCode: string;
  busVehicleNumber: string;
  passengerSeatBerth: string;
  passengerName: string;
  passengerAge: number;
  passengerGender: 'MALE' | 'FEMALE' | 'OTHER';
  emergencyType: MedicalEmergencyType;
  reportedSymptoms: string;
  vitals: PassengerVitalsTelemetry;
  teleConsultingDoctorName: string;
  teleConsultingHospital: string; // e.g. Apollo Tele-Emergency 24x7
  doctorPrescribedFirstAid: string;
  onboardKitDeployed: 'AED_DEFIBRILLATOR' | 'PORTABLE_O2_CYLINDER' | 'TRAUMA_KIT' | 'ORAL_GLUCOSE_PACK';
  ambulance108RendezvousLocation?: string;
  ambulanceContactNumber?: string;
  urgencyLevel: MedicalIncidentUrgency;
  incidentTimestamp: string;
  status: 'TELE_CONSULT_ACTIVE' | 'AMBULANCE_HANDOVER_COMPLETE' | 'STABILIZED_JOURNEY_CONTINUED';
}
