import { TravelAgentFranchise, AgentWalletTransaction } from '../types/agent';

export class AgentCommissionEngine {
  /**
   * Computes commission, Section 194H TDS (5%), and net wallet debit amount
   */
  public static computeAgentTicketFinancials(
    grossFareInr: number,
    commissionPercentage: number
  ): {
    grossFareInr: number;
    commissionAmountInr: number;
    section194hTdsInr: number; // 5% TDS under Income Tax Act Section 194H
    netCommissionPayableInr: number;
    netWalletDebitAmountInr: number;
  } {
    const commissionAmountInr = Math.round((grossFareInr * (commissionPercentage / 100)) * 100) / 100;
    const section194hTdsInr = Math.round((commissionAmountInr * 0.05) * 100) / 100;
    const netCommissionPayableInr = Math.round((commissionAmountInr - section194hTdsInr) * 100) / 100;
    // Agent wallet is debited for gross fare minus commission plus TDS withheld
    const netWalletDebitAmountInr = Math.round((grossFareInr - netCommissionPayableInr) * 100) / 100;

    return {
      grossFareInr,
      commissionAmountInr,
      section194hTdsInr,
      netCommissionPayableInr,
      netWalletDebitAmountInr,
    };
  }

  /**
   * Verifies if agent has sufficient liquidity in prepaid wallet or overdraft allowance
   */
  public static canAffordBooking(
    agent: TravelAgentFranchise,
    netDebitInr: number
  ): { allowed: boolean; availableBalance: number; shortfallInr: number } {
    const totalPurchasingPower = agent.walletBalanceInr + agent.creditOverdraftLimitInr;
    const allowed = totalPurchasingPower >= netDebitInr;
    const shortfallInr = allowed ? 0 : Math.round(netDebitInr - totalPurchasingPower);

    return {
      allowed,
      availableBalance: totalPurchasingPower,
      shortfallInr,
    };
  }
}
