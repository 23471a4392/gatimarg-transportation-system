export type AgentTier = 'GOLD_PREMIER' | 'SILVER_REGULAR' | 'BRONZE_ENTRY' | 'OTA_API_AGGREGATOR';

export interface TravelAgentFranchise {
  id: string;
  agentCode: string; // e.g. AGT-HYD-DILSUKHNAGAR-04
  agencyTradeName: string;
  proprietorName: string;
  mobileNumber: string;
  emailAddress: string;
  businessCity: string;
  officeAddress: string;
  gstin?: string;
  panCardNumber: string; // Statutory for 194H TDS
  agentTier: AgentTier;
  commissionPercentage: number; // e.g. 10% for Gold, 8% for Silver
  walletBalanceInr: number;
  securityDepositInr: number;
  creditOverdraftLimitInr: number;
  lifetimeBookingsCount: number;
  lifetimeGmvInr: number;
  isActive: boolean;
  registeredDate: string;
}

export type WalletTxType = 
  | 'PREPAID_NEFT_TOPUP' 
  | 'TICKET_BOOKING_DEBIT' 
  | 'TICKET_CANCELLATION_CREDIT' 
  | 'COMMISSION_CREDIT' 
  | 'SECTION_194H_TDS_DEDUCTION';

export interface AgentWalletTransaction {
  id: string;
  transactionReference: string; // e.g. WAL-TX-2026-98421
  agentId: string;
  agentCode: string;
  timestamp: string;
  transactionType: WalletTxType;
  amountInr: number;
  balanceBeforeInr: number;
  balanceAfterInr: number;
  relatedPnr?: string;
  bankUtrNumber?: string;
  remarks: string;
  performedBy: string;
}

export interface OtaPartnerIntegration {
  id: string;
  otaName: 'redBus India' | 'AbhiBus' | 'MakeMyTrip' | 'Paytm Travel';
  apiClientId: string;
  webhookUrl: string;
  currentApiStatus: 'CONNECTED_200_OK' | 'RATE_LIMITED' | 'AUTH_REFRESH_REQUIRED';
  commissionRatePercent: number;
  todayBookingsCount: number;
  todayGmvInr: number;
  lastWebhookPingAt: string;
}
