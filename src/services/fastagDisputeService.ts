import {
  FastagTollTransactionDispute,
  FastagAnomalyType,
  NpciDisputeStatus,
} from '../types/fastagDispute';

export const INITIAL_FASTAG_DISPUTES: FastagTollTransactionDispute[] = [
  {
    disputeDocketId: 'NPCI-FT-2026-0810',
    busVehicleNumber: 'TS 09 UA 7788',
    fastagTagId: '34161FA820328900-TS09UA7788',
    tollPlazaName: 'Panthangi Toll Plaza (KM 55 NH-65)',
    tollLaneNumber: 'Lane 04 (ETC Fast Lane)',
    deductedAmountInr: 480, // Charged as 4-Axle Heavy Truck
    correctPermissibleAmountInr: 240, // 3-Axle Bus standard
    excessOverchargedInr: 240,
    anomalyType: 'WRONG_VEHICLE_CLASS_OVERCHARGED',
    tollOperatorAgency: 'GMR Hyderabad Vijayawada Expressways Ltd',
    transactionTimestamp: '2026-09-03 10:24 IST',
    npciDisputeReferenceNumber: 'NPCI-NETC-2026-990142',
    status: 'ACQUIRER_BANK_UNDER_REVIEW',
    loggedTimestamp: '2026-09-03 11:15 IST',
  },
  {
    disputeDocketId: 'NPCI-FT-2026-0811',
    busVehicleNumber: 'TS 08 UB 9900',
    fastagTagId: '34161FA820328901-TS08UB9900',
    tollPlazaName: 'Chillakallu Toll Plaza (KM 202 NH-65)',
    tollLaneNumber: 'Lane 02 (ETC Dedicated)',
    deductedAmountInr: 260,
    correctPermissibleAmountInr: 0, // Duplicate debit within 2 minutes
    excessOverchargedInr: 260,
    anomalyType: 'DOUBLE_DEDUCTION_SAME_PLAZA',
    tollOperatorAgency: 'NHAI Toll Management Division',
    transactionTimestamp: '2026-09-02 18:40 IST',
    npciDisputeReferenceNumber: 'NPCI-NETC-2026-880912',
    refundCreditReference: 'REV-ICICI-NETC-441092',
    status: 'REFUND_CREDITED_TO_FASTAG',
    loggedTimestamp: '2026-09-02 19:10 IST',
    resolvedTimestamp: '2026-09-03 09:30 IST',
  },
];

export class FastagDisputeService {
  /**
   * Calculates excess deduction
   */
  public static calculateExcess(deducted: number, permissible: number): number {
    return Math.max(0, deducted - permissible);
  }
}
