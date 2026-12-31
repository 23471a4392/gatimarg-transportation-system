import { BusInsurancePolicy, PucCertificate } from '../types/insurancePortfolio';

export const INITIAL_FLEET_POLICIES: BusInsurancePolicy[] = [
  {
    id: 'pol-1',
    policyNumber: 'POL-NIA-2025-44910',
    busVehicleNumber: 'TS 09 UA 7788',
    underwriterName: 'The New India Assurance Co. Ltd.',
    policyType: 'COMPREHENSIVE_PACKAGE',
    idvAmountInr: 9500000,
    basicOdPremiumInr: 85000,
    tpLiabilityPremiumInr: 44250,
    passengerPaCoverInr: 12500,
    ncbPercent: 35,
    netPremiumInr: 112000,
    gst18Inr: 20160,
    totalPayableInr: 132160,
    startDate: '2025-10-15',
    expiryDate: '2026-10-14',
    daysRemaining: 41,
    status: 'ACTIVE_VALID',
    financierHypothecation: 'HDFC Bank Ltd. Commercial Vehicle Division',
  },
  {
    id: 'pol-2',
    policyNumber: 'POL-ICICI-2025-99201',
    busVehicleNumber: 'TS 08 UB 9900',
    underwriterName: 'ICICI Lombard General Insurance Co.',
    policyType: 'COMPREHENSIVE_PACKAGE',
    idvAmountInr: 7800000,
    basicOdPremiumInr: 72000,
    tpLiabilityPremiumInr: 44250,
    passengerPaCoverInr: 12500,
    ncbPercent: 25,
    netPremiumInr: 110750,
    gst18Inr: 19935,
    totalPayableInr: 130685,
    startDate: '2025-09-20',
    expiryDate: '2026-09-19',
    daysRemaining: 16,
    status: 'EXPIRING_SOON',
    financierHypothecation: 'Kotak Mahindra Prime Ltd.',
  },
];

export const INITIAL_PUC_CERTS: PucCertificate[] = [
  {
    id: 'puc-1',
    certificateNumber: 'PUC-TS-2026-4401',
    busVehicleNumber: 'TS 09 UA 7788',
    emissionNorm: 'BHARAT_STAGE_VI',
    smokeDensityHsu: 24.5,
    testedDate: '2026-04-10',
    validUntil: '2026-10-09',
    testingStationCode: 'TS-RTA-HYD-CENTRAL-09',
    status: 'VALID',
  },
  {
    id: 'puc-2',
    certificateNumber: 'PUC-TS-2026-4402',
    busVehicleNumber: 'TS 08 UB 9900',
    emissionNorm: 'BHARAT_STAGE_VI',
    smokeDensityHsu: 31.2,
    testedDate: '2026-03-25',
    validUntil: '2026-09-24',
    testingStationCode: 'TS-RTA-SEC-NORTH-04',
    status: 'EXPIRING_SOON',
  },
];

export class InsurancePortfolioService {
  /**
   * Calculates insurance quote given IDV and NCB discount
   */
  public static calculateQuote(idvInr: number, ncbPercent: number): {
    basicOdPremiumInr: number;
    discountedOdPremiumInr: number;
    tpPremiumInr: number;
    passengerPaInr: number;
    netPremiumInr: number;
    gst18Inr: number;
    totalPayableInr: number;
  } {
    const basicOdPremiumInr = Math.round(idvInr * 0.009); // ~0.9% of IDV
    const discountedOdPremiumInr = Math.round(basicOdPremiumInr * (1 - ncbPercent / 100));
    const tpPremiumInr = 44250; // IRDAI tariff for bus > 36 seats
    const passengerPaInr = 12500; // 36 passengers @ ₹10L PA cover
    const netPremiumInr = discountedOdPremiumInr + tpPremiumInr + passengerPaInr;
    const gst18Inr = Math.round(netPremiumInr * 0.18);
    const totalPayableInr = netPremiumInr + gst18Inr;

    return {
      basicOdPremiumInr,
      discountedOdPremiumInr,
      tpPremiumInr,
      passengerPaInr,
      netPremiumInr,
      gst18Inr,
      totalPayableInr,
    };
  }
}
