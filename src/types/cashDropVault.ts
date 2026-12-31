export type CurrencyDenomination = 500 | 200 | 100 | 50 | 20 | 10 | 5 | 1;

export type CashDropVerificationStatus = 
  | 'MATCHED_AND_VAULTED'
  | 'CASH_SHORTAGE_DETECTED'
  | 'CASH_EXCESS_SURPLUS'
  | 'COUNTERFEIT_NOTE_FLAGGED';

export interface CurrencyNoteBreakdown {
  notes500: number;
  notes200: number;
  notes100: number;
  notes50: number;
  notes20: number;
  notes10: number;
  coinsTotal: number;
}

export interface ConductorCashDropRecord {
  dropReceiptNumber: string; // e.g. CDR-2026-0819
  tripCode: string;
  conductorBadgeNumber: string;
  conductorName: string;
  depotVaultLocation: string; // Hyderabad MGBS or Vijayawada PNBS
  etmReportedCashInr: number;
  actualVaultPhysicalCashInr: number;
  varianceInr: number; // actual - etm
  denominations: CurrencyNoteBreakdown;
  counterfeitNotesCount: number;
  smartSafePneumaticSlipNumber: string;
  verificationStatus: CashDropVerificationStatus;
  cashierOfficerName: string;
  dropTimestamp: string;
  armoredCitTransitManifestId?: string;
}

export interface ArmoredCashTransitPickup {
  manifestId: string; // e.g. CIT-SIS-2026-904
  depotLocation: string;
  armoredAgency: 'CMS_INFO_SYSTEMS' | 'SIS_PROSEGUR_CASH_LOGISTICS';
  armoredVanRegistration: string;
  gunmanGuardId: string;
  custodianName: string;
  numberOfTamperBags: number;
  totalCashConsignmentInr: number;
  sealedBagsBarcodeList: string[];
  bankDepositDestination: string; // SBI Main Branch Corporate Current A/c
  pickupTimestamp: string;
  status: 'SEALED_VAULT_TRANSFER' | 'TRANSIT_TO_CURRENCY_CHEST' | 'BANK_CREDITED_ACKNOWLEDGED';
}
