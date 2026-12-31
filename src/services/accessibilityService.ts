import { WheelchairLiftTelemetry, PrmAssistanceRequest } from '../types/accessibility';

export const INITIAL_LIFT_TELEMETRY: WheelchairLiftTelemetry[] = [
  {
    busVehicleNumber: 'TS 09 UA 7788',
    hydraulicPressureBar: 195,
    safeWorkingLoadKg: 350,
    interlockStatus: 'SAFETY_LOCKED_DRIVE_READY',
    cycleCount: 248,
    lastLoadTestedDate: '2026-08-15',
    isQStraintSecurementLocked: true,
  },
  {
    busVehicleNumber: 'TS 08 UB 9900',
    hydraulicPressureBar: 188,
    safeWorkingLoadKg: 350,
    interlockStatus: 'SAFETY_LOCKED_DRIVE_READY',
    cycleCount: 192,
    lastLoadTestedDate: '2026-07-28',
    isQStraintSecurementLocked: true,
  },
];

export const INITIAL_PRM_REQUESTS: PrmAssistanceRequest[] = [
  {
    id: 'prm-1',
    assistanceCode: 'PRM-HYD-2026-0811',
    pnr: 'PNR-884120',
    passengerName: 'M. S. Anjaneyulu (Senior Citizen)',
    passengerPhone: '+91 98480 33412',
    assistanceType: 'WHEELCHAIR_LIFT_BOARDING',
    assignedBerth: 'L-01 (PRM Wheelchair Bay)',
    boardingTerminal: 'MGBS Central Bus Station, Hyderabad (Bay 04)',
    assignedEscortName: 'G. Naresh (Terminal Accessibility Concierge)',
    status: 'SAFELY_BOARDED_SECURED',
    medicalNotes: 'Requires motorized wheelchair hydraulic hoist boarding and 4-point floor retractor lock.',
    timestamp: '2026-09-03 14:15 IST',
  },
  {
    id: 'prm-2',
    assistanceCode: 'PRM-HYD-2026-0812',
    pnr: 'PNR-772190',
    passengerName: 'K. Suneetha Devi',
    passengerPhone: '+91 99890 44102',
    assistanceType: 'VISUALLY_IMPAIRED_ESCORT',
    assignedBerth: 'L-02 (Lower Front Berth)',
    boardingTerminal: 'Ameerpet Pickup Lounge, Hyderabad',
    assignedEscortName: 'S. Ramu (Depot Concierge)',
    status: 'ESCORT_ASSIGNED',
    medicalNotes: 'Audio announcement guidance and assistance with luggage stowage requested.',
    timestamp: '2026-09-03 14:45 IST',
  },
];

export class AccessibilityService {
  /**
   * Evaluates hydraulic wheelchair lift safety health
   */
  public static evaluateLiftSafety(telemetry: WheelchairLiftTelemetry): {
    isSafeToDeploy: boolean;
    reason?: string;
  } {
    if (telemetry.hydraulicPressureBar < 170) {
      return {
        isSafeToDeploy: false,
        reason: 'Hydraulic pressure below 170 Bar minimum operating threshold. Check fluid reservoir.',
      };
    }
    return { isSafeToDeploy: true };
  }
}
