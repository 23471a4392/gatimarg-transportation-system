import {
  StatutoryBusPermit,
  InterstateRoadTaxReceipt,
  ParivahanEChallan,
  CheckpostLocation,
  PermitCategory,
  ChallanOffenseType,
} from '../types/rtoPermits';

export const INITIAL_STATUTORY_PERMITS: StatutoryBusPermit[] = [
  {
    permitNumber: 'AITP-TG-2026-0811',
    busVehicleNumber: 'TS 09 UA 7788',
    permitType: 'ALL_INDIA_TOURIST_PERMIT_AITP',
    issuingRtoAuthority: 'RTO Hyderabad Central (TS-09)',
    authorizedStates: ['Telangana', 'Andhra Pradesh', 'Karnataka', 'Tamil Nadu', 'Maharashtra'],
    maxPassengerCapacity: 36,
    issueDate: '2026-01-10',
    expiryDate: '2027-01-09',
    annualFeePaidInr: 300000, // ₹3,00,000 MoRTH AITP fee
    isNocIssued: true,
    status: 'ACTIVE_COMPLIANT',
  },
  {
    permitNumber: 'STP-AP-2026-0492',
    busVehicleNumber: 'AP 16 TE 5503',
    permitType: 'STAGE_CARRIAGE_INTERSTATE_BILATERAL',
    issuingRtoAuthority: 'RTO Vijayawada (AP-16)',
    authorizedStates: ['Andhra Pradesh', 'Telangana'],
    maxPassengerCapacity: 40,
    issueDate: '2025-10-15',
    expiryDate: '2026-10-14',
    annualFeePaidInr: 180000,
    isNocIssued: true,
    status: 'ACTIVE_COMPLIANT',
  },
  {
    permitNumber: 'AITP-TG-2025-0104',
    busVehicleNumber: 'TS 08 UB 9900',
    permitType: 'ALL_INDIA_TOURIST_PERMIT_AITP',
    issuingRtoAuthority: 'RTO Hyderabad North (TS-08)',
    authorizedStates: ['Telangana', 'Andhra Pradesh', 'Karnataka'],
    maxPassengerCapacity: 32,
    issueDate: '2025-09-28',
    expiryDate: '2026-09-27', // Expiring in 24 days!
    annualFeePaidInr: 300000,
    isNocIssued: true,
    status: 'EXPIRING_IN_30_DAYS',
  },
];

export const INITIAL_ROAD_TAX_RECEIPTS: InterstateRoadTaxReceipt[] = [
  {
    receiptNumber: 'AP-RTO-TAX-2026-8812',
    busVehicleNumber: 'TS 09 UA 7788',
    originState: 'TELANGANA',
    destinationState: 'ANDHRA_PRADESH',
    checkpost: 'KODAD_BORDER_NH65_TG_AP',
    taxAmountInr: 1200,
    validityFrom: '2026-09-03 00:00 IST',
    validityUntil: '2026-09-09 23:59 IST',
    paymentMode: 'FASTAG_WALLET_DEBIT',
    rtoSealDigitalSignature: 'SHA256:AP-MVD-CHKPST-KODAD-CERT-8812',
  },
  {
    receiptNumber: 'TG-RTO-TAX-2026-9041',
    busVehicleNumber: 'AP 16 TE 5503',
    originState: 'ANDHRA_PRADESH',
    destinationState: 'TELANGANA',
    checkpost: 'GARIKAPADU_CHECKPOST_AP',
    taxAmountInr: 1200,
    validityFrom: '2026-09-02 00:00 IST',
    validityUntil: '2026-09-08 23:59 IST',
    paymentMode: 'PARIVAHAN_NETBANKING',
    rtoSealDigitalSignature: 'SHA256:TS-MVD-CHKPST-GARIKAPADU-CERT-9041',
  },
];

export const INITIAL_ECHALLANS: ParivahanEChallan[] = [
  {
    challanNumber: 'ECH-TS-2026-77881',
    busVehicleNumber: 'TS 09 UA 7788',
    driverLicenseNumber: 'DL-09-2015-88912',
    driverName: 'R. Keshava Rao',
    offenseType: 'SPEED_GOVERNOR_TAMPERING_MV183',
    offenseLocation: 'NH-65 Suryapet Bypass KM 142',
    speedDetectedKmph: 88,
    speedLimitKmph: 80,
    penaltyAmountInr: 2000,
    challanTimestamp: '2026-09-01 14:22 IST',
    status: 'PENDING_PAYMENT',
  },
  {
    challanNumber: 'ECH-AP-2026-44091',
    busVehicleNumber: 'TS 08 UB 9900',
    driverLicenseNumber: 'DL-08-2012-44102',
    driverName: 'S. Narsing Rao',
    offenseType: 'LANE_DISCIPLINE_EXPRESSWAY_MV177',
    offenseLocation: 'Vijayawada Outer Ring Road Flyover',
    penaltyAmountInr: 1000,
    challanTimestamp: '2026-08-28 11:15 IST',
    status: 'PAID_DISCHARGED',
    paymentReceiptNumber: 'PARI-RCPT-2026-88001',
  },
];

export class RtoPermitsService {
  /**
   * Calculates border entry tax based on passenger capacity and bus type
   */
  public static calculateBorderTax(
    busType: 'seater' | 'sleeper',
    passengerSeats: number,
    validityDays: number = 7
  ): number {
    const dailyRatePerSeat = busType === 'sleeper' ? 5 : 4;
    return passengerSeats * dailyRatePerSeat * validityDays;
  }

  /**
   * Evaluates permit validity status
   */
  public static evaluatePermitStatus(expiryDateStr: string): {
    isCompliant: boolean;
    daysRemaining: number;
    badgeColor: string;
  } {
    const today = new Date('2026-09-03');
    const expiry = new Date(expiryDateStr);
    const diffTime = expiry.getTime() - today.getTime();
    const daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (daysRemaining > 30) {
      return {
        isCompliant: true,
        daysRemaining,
        badgeColor: 'bg-emerald-950 text-emerald-400 border-emerald-800',
      };
    } else if (daysRemaining > 0) {
      return {
        isCompliant: true,
        daysRemaining,
        badgeColor: 'bg-amber-950 text-amber-400 border-amber-800',
      };
    } else {
      return {
        isCompliant: false,
        daysRemaining,
        badgeColor: 'bg-red-950 text-red-400 border-red-800',
      };
    }
  }
}
