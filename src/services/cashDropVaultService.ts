import {
  ConductorCashDropRecord,
  ArmoredCashTransitPickup,
  CurrencyNoteBreakdown,
  CashDropVerificationStatus,
} from '../types/cashDropVault';

export const INITIAL_CASH_DROPS: ConductorCashDropRecord[] = [
  {
    dropReceiptNumber: 'CDR-2026-0819',
    tripCode: 'HYD-VJA-EXP-01',
    conductorBadgeNumber: 'CND-8812',
    conductorName: 'V. Prabhakar',
    depotVaultLocation: 'Hyderabad MGBS Central Vault Room',
    etmReportedCashInr: 34550,
    actualVaultPhysicalCashInr: 34550,
    varianceInr: 0,
    denominations: {
      notes500: 58, // ₹29,000
      notes200: 16, // ₹3,200
      notes100: 18, // ₹1,800
      notes50: 8,   // ₹400
      notes20: 5,   // ₹100
      notes10: 5,   // ₹50
      coinsTotal: 0,
    },
    counterfeitNotesCount: 0,
    smartSafePneumaticSlipNumber: 'SAFE-SLIP-MGBS-99120',
    verificationStatus: 'MATCHED_AND_VAULTED',
    cashierOfficerName: 'R. Somasekhar (Chief Cashier)',
    dropTimestamp: '2026-09-03 14:15 IST',
    armoredCitTransitManifestId: 'CIT-CMS-2026-881',
  },
  {
    dropReceiptNumber: 'CDR-2026-0820',
    tripCode: 'VJA-HYD-DLX-02',
    conductorBadgeNumber: 'CND-9041',
    conductorName: 'K. Somalingam',
    depotVaultLocation: 'Vijayawada PNBS Platform Vault',
    etmReportedCashInr: 28400,
    actualVaultPhysicalCashInr: 28300,
    varianceInr: -100, // Shortage
    denominations: {
      notes500: 48, // ₹24,000
      notes200: 15, // ₹3,000
      notes100: 11, // ₹1,100
      notes50: 3,   // ₹150
      notes20: 2,   // ₹40
      notes10: 1,   // ₹10
      coinsTotal: 0,
    },
    counterfeitNotesCount: 0,
    smartSafePneumaticSlipNumber: 'SAFE-SLIP-PNBS-44102',
    verificationStatus: 'CASH_SHORTAGE_DETECTED',
    cashierOfficerName: 'M. Venkataramana',
    dropTimestamp: '2026-09-03 13:45 IST',
  },
];

export const INITIAL_CIT_PICKUPS: ArmoredCashTransitPickup[] = [
  {
    manifestId: 'CIT-CMS-2026-881',
    depotLocation: 'Hyderabad Central Maintenance Depot & MGBS Vault',
    armoredAgency: 'CMS_INFO_SYSTEMS',
    armoredVanRegistration: 'TS 09 Z 4419 (B6 Bulletproof CIT)',
    gunmanGuardId: 'SEC-ARMED-9910',
    custodianName: 'Syed Moizuddin',
    numberOfTamperBags: 6,
    totalCashConsignmentInr: 1245000,
    sealedBagsBarcodeList: ['CIT-BAG-2026-001', 'CIT-BAG-2026-002', 'CIT-BAG-2026-003'],
    bankDepositDestination: 'State Bank of India (Corporate Current A/c 3099120488)',
    pickupTimestamp: '2026-09-03 11:00 IST',
    status: 'BANK_CREDITED_ACKNOWLEDGED',
  },
];

export class CashDropVaultService {
  /**
   * Sums currency denominations
   */
  public static calculateDenominationTotal(d: CurrencyNoteBreakdown): number {
    return (
      d.notes500 * 500 +
      d.notes200 * 200 +
      d.notes100 * 100 +
      d.notes50 * 50 +
      d.notes20 * 20 +
      d.notes10 * 10 +
      d.coinsTotal
    );
  }
}
