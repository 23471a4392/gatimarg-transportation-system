export type FastagAnomalyType = 
  | 'DOUBLE_DEDUCTION_SAME_PLAZA'
  | 'WRONG_VEHICLE_CLASS_OVERCHARGED'
  | 'FALSE_BLACKLIST_GATE_DENIAL'
  | 'FAILED_READER_CASH_PENALTY_DISPUTE';

export type NpciDisputeStatus = 
  | 'DISPUTE_LOGGED_WITH_NPCI'
  | 'ACQUIRER_BANK_UNDER_REVIEW'
  | 'REFUND_CREDITED_TO_FASTAG'
  | 'DISPUTE_REJECTED_BY_TOLL_OPERATOR';

export interface FastagTollTransactionDispute {
  disputeDocketId: string; // e.g. NPCI-FT-2026-9041
  busVehicleNumber: string;
  fastagTagId: string; // EPC/TID e.g. 34161FA820328900
  tollPlazaName: string;
  tollLaneNumber: string;
  deductedAmountInr: number;
  correctPermissibleAmountInr: number;
  excessOverchargedInr: number;
  anomalyType: FastagAnomalyType;
  tollOperatorAgency: string; // e.g. GMR Hyderabad-Vijayawada Expressways Ltd
  transactionTimestamp: string;
  npciDisputeReferenceNumber?: string;
  refundCreditReference?: string;
  status: NpciDisputeStatus;
  loggedTimestamp: string;
  resolvedTimestamp?: string;
}
