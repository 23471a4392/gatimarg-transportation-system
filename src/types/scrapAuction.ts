export type ScrapMaterialCategory = 
  | 'SPENT_LEAD_ACID_AND_LFP_BATTERIES'
  | 'SCRAP_CAST_IRON_BRAKE_DRUMS'
  | 'BALD_TYRE_CASINGS_CRUMB_RUBBER'
  | 'ALUMINUM_BODY_SHEETS_AND_CHASSIS'
  | 'DRAINED_WASTE_ENGINE_LUBE_OIL';

export type AuctionLotStatus = 
  | 'CATALOGED_IN_DEPOT_YARD'
  | 'LIVE_BIDDING_ACTIVE'
  | 'AUCTION_KNOCKED_DOWN_AWARDED'
  | 'LIFTED_FROM_YARD_GATE_PASS_ISSUED';

export interface ScrapMaterialLot {
  lotNumber: string; // e.g. LOT-HYD-2026-901
  depotLocation: 'HYDERABAD_CENTRAL_DEPOT' | 'VIJAYAWADA_DEPOT_2';
  category: ScrapMaterialCategory;
  lotDescription: string;
  quantityUnits: number;
  weightMetricTonnes: number;
  reservePriceInr: number;
  highestBidInr?: number;
  winningBidderName?: string;
  cpcbAuthorizedRecyclerRegNo?: string;
  status: AuctionLotStatus;
  eAuctionDate: string;
  gateOutwardPassNumber?: string;
}

export interface CpcbRecyclerBuyer {
  buyerId: string;
  agencyName: string;
  cpcbRegistrationNumber: string;
  statePcbPollutionClearanceValidUntil: string;
  authorizedWasteCategories: ScrapMaterialCategory[];
  registeredOffice: string;
  contactPersonPhone: string;
}
