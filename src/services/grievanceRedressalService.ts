import {
  ConsumerGrievanceDocket,
  SlaPolicyRule,
  GrievanceCategory,
  GrievanceResolutionStatus,
} from '../types/grievanceRedressal';

export const SLA_POLICY_RULES: SlaPolicyRule[] = [
  {
    category: 'AIR_CONDITIONING_DEFECT_SLA',
    slaCriteria: 'Cabin HVAC failure lasting longer than 45 minutes on highway',
    mandatedCompensationInr: 250,
    turnaroundTimeHours: 4,
  },
  {
    category: 'TRIP_DELAY_EXCEEDING_2_HOURS',
    slaCriteria: 'Operational delay exceeding 120 minutes without advance 3-hour notice',
    mandatedCompensationInr: 450,
    turnaroundTimeHours: 6,
  },
  {
    category: 'SEAT_BERTH_ALLOCATION_DISPUTE',
    slaCriteria: 'Involuntary seat downgrade from lower sleeper to semi-seater',
    mandatedCompensationInr: 350,
    turnaroundTimeHours: 12,
  },
  {
    category: 'LUGGAGE_DAMAGE_OR_LOSS_CLAIM',
    slaCriteria: 'Checked-in baggage damage verified by conductor waybill seal inspection',
    mandatedCompensationInr: 1500,
    turnaroundTimeHours: 24,
  },
];

export const INITIAL_GRIEVANCE_DOCKETS: ConsumerGrievanceDocket[] = [
  {
    docketNumber: 'NCH-GM-2026-08101',
    pnrNumber: 'GM-PNR-88123',
    passengerName: 'M. Ramesh Babu',
    passengerPhone: '+91 98480 77112',
    passengerEmail: 'ramesh.m@gmail.com',
    tripCode: 'HYD-VJA-EXP-01',
    busVehicleNumber: 'TS 09 UA 7788',
    grievanceCategory: 'AIR_CONDITIONING_DEFECT_SLA',
    complaintDescription: 'Rear AC duct stopped blowing cool air between Choutuppal and Suryapet for 1 hour. Temperature reached 31C inside upper berth.',
    escalationLevel: 'LEVEL_1_DEPOT_HELPDESK',
    slaCompensationAmountInr: 250,
    assignedOmbudsmanOfficer: 'K. Somalingam (Customer Care Executive)',
    investigationFindings: 'Telematics HVAC log confirmed compressor tripped at 14:10 IST due to sensor glitch. Auxiliary blower was activated at 15:05 IST.',
    resolutionStatus: 'SLA_COMPENSATION_APPROVED',
    compensationPaymentUpiId: 'ramesh.m@okaxis',
    filedTimestamp: '2026-09-03 13:30 IST',
  },
  {
    docketNumber: 'NCH-GM-2026-08102',
    pnrNumber: 'GM-PNR-88124',
    passengerName: 'K. Sunitha Devi',
    passengerPhone: '+91 98480 88223',
    passengerEmail: 'sunitha.devi@yahoo.com',
    tripCode: 'VJA-HYD-DLX-02',
    busVehicleNumber: 'TS 08 UB 9900',
    grievanceCategory: 'TRIP_DELAY_EXCEEDING_2_HOURS',
    complaintDescription: 'Bus departed 2 hours 15 mins late from Vijayawada PNBS platform due to tyre puncture replacement.',
    escalationLevel: 'LEVEL_2_REGIONAL_OMBUDSMAN',
    slaCompensationAmountInr: 450,
    assignedOmbudsmanOfficer: 'V. Prabhakar (Regional Claims Ombudsman)',
    investigationFindings: 'Depot tyre overhaul log verified delay of 135 mins. Passenger is eligible for 50% statutory delay rebate.',
    resolutionStatus: 'SETTLED_AND_DISCHARGED',
    compensationPaymentUpiId: 'sunitha88@ybl',
    compensationReceiptNumber: 'CMP-UPI-2026-88019',
    filedTimestamp: '2026-09-02 19:45 IST',
    resolvedTimestamp: '2026-09-03 09:15 IST',
  },
];

export class GrievanceRedressalService {
  /**
   * Retrieves mandated compensation for category
   */
  public static getMandatedCompensation(cat: GrievanceCategory): number {
    const rule = SLA_POLICY_RULES.find((r) => r.category === cat);
    return rule ? rule.mandatedCompensationInr : 0;
  }
}
