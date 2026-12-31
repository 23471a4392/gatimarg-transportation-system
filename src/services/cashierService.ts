import { CurrencyDenominations, ConductorRemittanceSlip } from '../types/cashier';

export class CashRemittanceService {
  /**
   * Computes exact total physical cash from currency denomination counts
   */
  public static calculateTotalPhysicalCash(denom: CurrencyDenominations): number {
    return (
      denom.note500 * 500 +
      denom.note200 * 200 +
      denom.note100 * 100 +
      denom.note50 * 50 +
      denom.note20 * 20 +
      denom.note10 * 10 +
      denom.coins
    );
  }

  /**
   * Assesses variance between expected waybill cash and physical note count
   */
  public static evaluateVariance(targetInr: number, actualInr: number): {
    discrepancyInr: number;
    hasVariance: boolean;
    type: 'EXACT_MATCH' | 'CASH_SHORTAGE' | 'CASH_EXCESS';
  } {
    const diff = actualInr - targetInr;
    if (diff === 0) {
      return { discrepancyInr: 0, hasVariance: false, type: 'EXACT_MATCH' };
    }
    if (diff < 0) {
      return { discrepancyInr: diff, hasVariance: true, type: 'CASH_SHORTAGE' };
    }
    return { discrepancyInr: diff, hasVariance: true, type: 'CASH_EXCESS' };
  }
}
