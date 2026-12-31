import {
  ScrapMaterialLot,
  CpcbRecyclerBuyer,
  ScrapMaterialCategory,
  AuctionLotStatus,
} from '../types/scrapAuction';

export const INITIAL_SCRAP_LOTS: ScrapMaterialLot[] = [
  {
    lotNumber: 'LOT-HYD-2026-0811',
    depotLocation: 'HYDERABAD_CENTRAL_DEPOT',
    category: 'SPENT_LEAD_ACID_AND_LFP_BATTERIES',
    lotDescription: '48 units spent Exide/Amaron 24V 150Ah commercial bus batteries & 2 degraded LFP EV modules (Total 2.4 MT)',
    quantityUnits: 50,
    weightMetricTonnes: 2.4,
    reservePriceInr: 228000, // ₹95/kg
    highestBidInr: 254000,
    winningBidderName: 'GreenEarth Battery Recyclers Pvt Ltd',
    cpcbAuthorizedRecyclerRegNo: 'CPCB/BWM-EPR/TS/2024/9912',
    status: 'AUCTION_KNOCKED_DOWN_AWARDED',
    eAuctionDate: '2026-09-02',
    gateOutwardPassNumber: 'SCRAP-GATE-PASS-2026-8801',
  },
  {
    lotNumber: 'LOT-HYD-2026-0812',
    depotLocation: 'HYDERABAD_CENTRAL_DEPOT',
    category: 'SCRAP_CAST_IRON_BRAKE_DRUMS',
    lotDescription: 'Worn Volvo and BharatBenz cast-iron brake drums & scored disc rotors (Total 4.8 MT)',
    quantityUnits: 80,
    weightMetricTonnes: 4.8,
    reservePriceInr: 182400, // ₹38/kg
    status: 'LIVE_BIDDING_ACTIVE',
    eAuctionDate: '2026-09-04',
  },
  {
    lotNumber: 'LOT-VJA-2026-0419',
    depotLocation: 'VIJAYAWADA_DEPOT_2',
    category: 'BALD_TYRE_CASINGS_CRUMB_RUBBER',
    lotDescription: '120 units rejected 295/80 R22.5 Michelin/Bridgestone bald tyre casings unsuitable for retreading',
    quantityUnits: 120,
    weightMetricTonnes: 6.2,
    reservePriceInr: 86800, // ₹14/kg
    highestBidInr: 98000,
    winningBidderName: 'Deccan Crumb Rubber & Pyrolysis Works',
    cpcbAuthorizedRecyclerRegNo: 'CPCB/TYRE-EPR/AP/2025/4412',
    status: 'AUCTION_KNOCKED_DOWN_AWARDED',
    eAuctionDate: '2026-08-30',
  },
];

export const INITIAL_CPCB_BUYERS: CpcbRecyclerBuyer[] = [
  {
    buyerId: 'byr-01',
    agencyName: 'GreenEarth Battery Recyclers Pvt Ltd',
    cpcbRegistrationNumber: 'CPCB/BWM-EPR/TS/2024/9912',
    statePcbPollutionClearanceValidUntil: '2028-06-30',
    authorizedWasteCategories: ['SPENT_LEAD_ACID_AND_LFP_BATTERIES'],
    registeredOffice: 'Cherlapally Industrial Estate, Hyderabad, Telangana',
    contactPersonPhone: '+91 98480 11990',
  },
  {
    buyerId: 'byr-02',
    agencyName: 'Deccan Crumb Rubber & Pyrolysis Works',
    cpcbRegistrationNumber: 'CPCB/TYRE-EPR/AP/2025/4412',
    statePcbPollutionClearanceValidUntil: '2027-12-31',
    authorizedWasteCategories: ['BALD_TYRE_CASINGS_CRUMB_RUBBER'],
    registeredOffice: 'Autonagar, Vijayawada, Andhra Pradesh',
    contactPersonPhone: '+91 98480 22881',
  },
];

export class ScrapAuctionService {
  /**
   * Calculates reserve price based on category and metric tonnage
   */
  public static calculateReservePrice(
    cat: ScrapMaterialCategory,
    tonnes: number
  ): number {
    let ratePerKg = 30;
    if (cat === 'SPENT_LEAD_ACID_AND_LFP_BATTERIES') ratePerKg = 95;
    if (cat === 'SCRAP_CAST_IRON_BRAKE_DRUMS') ratePerKg = 38;
    if (cat === 'BALD_TYRE_CASINGS_CRUMB_RUBBER') ratePerKg = 14;
    if (cat === 'ALUMINUM_BODY_SHEETS_AND_CHASSIS') ratePerKg = 185;
    if (cat === 'DRAINED_WASTE_ENGINE_LUBE_OIL') ratePerKg = 42;

    return Math.round(tonnes * 1000 * ratePerKg);
  }
}
