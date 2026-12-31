@
export interface FastagWalletAccount {
  id: string;
  vehicleNumber: string;
  tagIdHex: string;
  issuingBank: string;
  walletBalanceInr: number;
  minBalanceThresholdInr: number;
  vehicleClass: 'VC4_COMMERCIAL_BUS_2AXLE' | 'VC20_MULTI_AXLE_COACH';
  isLowBalance: boolean;
  isBlacklisted: boolean;
  lastRechargeDate: string;
}

export interface TollPlazaTransitRecord {
  id: string;
  transitReference: string;
  vehicleNumber: string;
  tollPlazaName: string;
  highwayNumber: string;
  concessionaireName: string;
  laneNumber: string;
  transitTimestamp: string;
  standardFeeInr: number;
  deductedAmountInr: number;
  returnDiscountInr: number;
  bankTxId: string;
  disputeStatus: 'VERIFIED_CLEARED' | 'DISPUTED_OVERCHARGE' | 'REFUND_CREDITED';
  disputeReason?: string;
}

