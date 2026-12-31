import type {
  FranchiseTier,
  HubParcelTransferManifest,
  ParcelFranchiseAgent,
} from '../types/parcelFranchise';

export const INITIAL_FRANCHISE_AGENTS: ParcelFranchiseAgent[] = [
  {
    franchiseId: 'FRN-HYD-001',
    agencyName: 'Deccan Express Parcel Hub (Afzalgunj)',
    city: 'Hyderabad',
    state: 'Telangana',
    tier: 'REGIONAL_MASTER_HUB',
    gstinNumber: '36AABCD1122E1Z5',
    contactPerson: 'K. Raghavendra Rao',
    phone: '+91 98480 21455',
    commissionRatePercent: 14,
    monthlyVolumeParcels: 1840,
    grossFreightBookedInr: 492000,
    commissionPayableInr: 68880,
    tdsDeductedInr: 3444,
    netPayoutInr: 65436,
    securityDepositInr: 250000,
    activeSinceDate: '2024-03-15',
    settlementStatus: 'SETTLED_NEFT',
  },
  {
    franchiseId: 'FRN-VJA-004',
    agencyName: 'Krishna Freight Point (Autonagar Gate 2)',
    city: 'Vijayawada',
    state: 'Andhra Pradesh',
    tier: 'CITY_BOOKING_OFFICE',
    gstinNumber: '37AAECK8821K1Z8',
    contactPerson: 'P. Satyanarayana',
    phone: '+91 98490 77812',
    commissionRatePercent: 11,
    monthlyVolumeParcels: 960,
    grossFreightBookedInr: 268000,
    commissionPayableInr: 29480,
    tdsDeductedInr: 1474,
    netPayoutInr: 28006,
    securityDepositInr: 120000,
    activeSinceDate: '2024-11-02',
    settlementStatus: 'PENDING_RECONCILIATION',
  },
  {
    franchiseId: 'FRN-SYP-009',
    agencyName: 'Suryapet Highway Cargo Counter',
    city: 'Suryapet',
    state: 'Telangana',
    tier: 'HIGHWAY_FEEDER_AGENT',
    gstinNumber: '36AACFS4410M1Z1',
    contactPerson: 'M. Narsaiah',
    phone: '+91 97012 33908',
    commissionRatePercent: 8,
    monthlyVolumeParcels: 420,
    grossFreightBookedInr: 114000,
    commissionPayableInr: 9120,
    tdsDeductedInr: 456,
    netPayoutInr: 8664,
    securityDepositInr: 50000,
    activeSinceDate: '2025-05-19',
    settlementStatus: 'PENDING_RECONCILIATION',
  },
];

export const INITIAL_HUB_MANIFESTS: HubParcelTransferManifest[] = [
  {
    manifestId: 'HPM-2026-8841',
    originHubId: 'FRN-HYD-001',
    destinationHubId: 'FRN-VJA-004',
    busVehicleNumber: 'TS 09 UA 7788',
    parcelCount: 38,
    totalChargeableWeightKg: 412,
    freightValueInr: 18900,
    dispatchTimestamp: '2026-09-04 06:30 IST',
    status: 'IN_TRANSIT_NH65',
  },
];

export class ParcelFranchiseService {
  public static getDefaultCommissionRate(tier: FranchiseTier): number {
    if (tier === 'REGIONAL_MASTER_HUB') return 14;
    if (tier === 'CITY_BOOKING_OFFICE') return 11;
    return 8;
  }

  public static calculateSettlement(
    grossFreightInr: number,
    commissionRatePercent: number,
    tdsRatePercent = 5
  ): { commission: number; tds: number; netPayout: number } {
    const safeGross = Math.max(0, Number.isFinite(grossFreightInr) ? grossFreightInr : 0);
    const safeRate = Math.max(0, Math.min(35, Number.isFinite(commissionRatePercent) ? commissionRatePercent : 0));
    const commission = Math.round(safeGross * (safeRate / 100) * 100) / 100;
    const tds = Math.round(commission * (tdsRatePercent / 100) * 100) / 100;
    const netPayout = Math.round((commission - tds) * 100) / 100;
    return { commission, tds, netPayout };
  }

  public static summarizeNetwork(agents: ParcelFranchiseAgent[]): {
    totalGrossFreight: number;
    totalParcels: number;
    totalNetPayout: number;
    pendingSettlements: number;
  } {
    return agents.reduce(
      (acc, a) => ({
        totalGrossFreight: acc.totalGrossFreight + a.grossFreightBookedInr,
        totalParcels: acc.totalParcels + a.monthlyVolumeParcels,
        totalNetPayout: Math.round((acc.totalNetPayout + a.netPayoutInr) * 100) / 100,
        pendingSettlements: acc.pendingSettlements + (a.settlementStatus === 'PENDING_RECONCILIATION' ? 1 : 0),
      }),
      { totalGrossFreight: 0, totalParcels: 0, totalNetPayout: 0, pendingSettlements: 0 }
    );
  }
}
