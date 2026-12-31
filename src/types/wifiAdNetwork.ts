export type AdPlacementSlot = 'CAPTIVE_LOGIN_BANNER' | 'PRE_ROLL_VIDEO_15S' | 'SEAT_BACK_SCREEN_CAROUSEL';

export interface WifiAdCampaign {
  campaignId: string;
  sponsorBrand: string;
  placement: AdPlacementSlot;
  corridorTarget: string;
  impressionsBooked: number;
  impressionsDelivered: number;
  cpmRateInr: number;
  revenueBookedInr: number;
  clicksRecorded: number;
  status: 'ACTIVE_LIVE' | 'PAUSED_BUDGET' | 'COMPLETED_BILLED';
  endDate: string;
}
