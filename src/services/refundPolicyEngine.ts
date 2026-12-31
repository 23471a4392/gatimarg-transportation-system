export interface RefundPolicyResult {
  hoursBeforeDeparture: number;
  deductionPct: number;
  refundAmountInr: number;
  cancellationFeeInr: number;
  tier: 'FREE_WINDOW' | 'STANDARD_DEDUCTION' | 'LATE_CANCELLATION' | 'NON_REFUNDABLE';
}

export function calculateCancellationRefund(fareInr: number, hoursBeforeDeparture: number): RefundPolicyResult {
  const safeFare = Math.max(0, Number.isFinite(fareInr) ? fareInr : 0);
  const safeHours = Math.max(0, Number.isFinite(hoursBeforeDeparture) ? hoursBeforeDeparture : 0);

  let deductionPct = 100;
  let tier: RefundPolicyResult['tier'] = 'NON_REFUNDABLE';

  if (safeHours >= 24) {
    deductionPct = 10;
    tier = 'FREE_WINDOW';
  } else if (safeHours >= 12) {
    deductionPct = 25;
    tier = 'STANDARD_DEDUCTION';
  } else if (safeHours >= 4) {
    deductionPct = 50;
    tier = 'LATE_CANCELLATION';
  }

  const cancellationFeeInr = Math.round(safeFare * (deductionPct / 100));
  const refundAmountInr = Math.max(0, Math.round(safeFare - cancellationFeeInr));
  return {
    hoursBeforeDeparture: safeHours,
    deductionPct,
    refundAmountInr,
    cancellationFeeInr,
    tier,
  };
}
