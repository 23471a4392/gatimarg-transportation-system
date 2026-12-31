import {
  HighwayMedicalEmergencyDocket,
  PassengerVitalsTelemetry,
  MedicalEmergencyType,
  MedicalIncidentUrgency,
} from '../types/healthEmergency';

export const INITIAL_MEDICAL_INCIDENTS: HighwayMedicalEmergencyDocket[] = [
  {
    docketId: 'MED-EMG-2026-0811',
    tripCode: 'HYD-VJA-EXP-01',
    busVehicleNumber: 'TS 09 UA 7788',
    passengerSeatBerth: 'L-07 (Lower Sleeper)',
    passengerName: 'M. Chenna Kesavulu',
    passengerAge: 62,
    passengerGender: 'MALE',
    emergencyType: 'CARDIAC_CHEST_PAIN_AED_ALERT',
    reportedSymptoms: 'Sudden retrosternal acute chest pain radiating to left arm with profuse sweating near Suryapet bypass',
    vitals: {
      pulseRateBpm: 118,
      bloodOxygenSpo2Percent: 93,
      systolicBp: 165,
      diastolicBp: 102,
      aedShockAdvised: false, // Sinus tachycardia, monitored
    },
    teleConsultingDoctorName: 'Dr. Anita Deshmukh (Emergency Specialist)',
    teleConsultingHospital: 'Apollo 24x7 Emergency Tele-Trauma Care',
    doctorPrescribedFirstAid: 'Administered 300mg chewable aspirin from onboard first-aid kit. High-flow oxygen initiated at 4 L/min via nasal cannula.',
    onboardKitDeployed: 'PORTABLE_O2_CYLINDER',
    ambulance108RendezvousLocation: 'NH-65 Suryapet Bypass Toll Plaza Gateway (108 Ambulance TS-08-G-1102)',
    ambulanceContactNumber: '108 (EMRI Telemetry)',
    urgencyLevel: 'CRITICAL_AMBULANCE_INTERCEPT',
    incidentTimestamp: '2026-09-03 14:10 IST',
    status: 'AMBULANCE_HANDOVER_COMPLETE',
  },
  {
    docketId: 'MED-EMG-2026-0812',
    tripCode: 'VJA-HYD-DLX-02',
    busVehicleNumber: 'TS 08 UB 9900',
    passengerSeatBerth: 'Seat 14 (Window)',
    passengerName: 'K. Sneha Latha',
    passengerAge: 29,
    passengerGender: 'FEMALE',
    emergencyType: 'DIABETIC_HYPOGLYCEMIA_SHOCK',
    reportedSymptoms: 'Tremors, dizziness, cold clammy extremities following skipped dinner',
    vitals: {
      pulseRateBpm: 92,
      bloodOxygenSpo2Percent: 98,
      systolicBp: 110,
      diastolicBp: 70,
      bloodSugarMgDl: 52, // Critical hypoglycemia
      aedShockAdvised: false,
    },
    teleConsultingDoctorName: 'Dr. V. Ramana (Yashoda Emergency Desk)',
    teleConsultingHospital: 'Yashoda Tele-Medicine Trauma Cell',
    doctorPrescribedFirstAid: 'Oral administration of 20g concentrated glucose energy gel from emergency first-aid kit. Re-check capillary glucose after 15 mins.',
    onboardKitDeployed: 'ORAL_GLUCOSE_PACK',
    urgencyLevel: 'STABILIZED_ONBOARD_OXYGEN',
    incidentTimestamp: '2026-09-03 11:20 IST',
    status: 'STABILIZED_JOURNEY_CONTINUED',
  },
];

export class HealthEmergencyService {
  /**
   * Evaluates vitals triage severity
   */
  public static evaluateVitals(
    spo2: number,
    pulse: number,
    systolicBp: number
  ): MedicalIncidentUrgency {
    if (spo2 < 90 || pulse > 130 || pulse < 45 || systolicBp > 180) {
      return 'CRITICAL_AMBULANCE_INTERCEPT';
    }
    if (spo2 < 94 || pulse > 105 || systolicBp > 150) {
      return 'STABILIZED_ONBOARD_OXYGEN';
    }
    return 'RESOLVED_FIRST_AID';
  }
}
