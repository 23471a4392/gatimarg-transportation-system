import type { WifiAdCampaign } from '../types/wifiAdNetwork';

export const INITIAL_WIFI_CAMPAIGNS: WifiAdCampaign[] = [
  {
    campaignId: 'AD-CAP-2026-01',
    sponsorBrand: 'Swiggy Highway Combos',
    placement: 'CAPTIVE_LOGIN_BANNER',
    corridorTarget: 'NH-65 Hyderabad-Vijayawada',
    impressionsBooked: 120000,
    impressionsDelivered: 84200,
    cpmRateInr: 180,
    revenueBookedInr: 21600,
    clicksRecorded: 3420,
    status: 'ACTIVE_LIVE',
    endDate: '2026-09-30',
  },
  {
    campaignId: 'AD-CAP-2026-02',
    sponsorBrand: 'Apollo Pharmacy Express',
    placement: 'PRE_ROLL_VIDEO_15S',
    corridorTarget: 'All AC Sleeper Coaches',
    impressionsBooked: 80000,
    impressionsDelivered: 61500,
    cpmRateInr: 320,
    revenueBookedInr: 25600,
    clicksRecorded: 2110,
    status: 'ACTIVE_LIVE',
    endDate: '2026-09-25',
  },
];

export class WifiAdNetworkService {
  public static computeRevenue(impressions: number, cpmRateInr: number): number {
    return Math.round((Math.max(0, impressions) / 1000) * Math.max(0, cpmRateInr) * 100) / 100;
  }

  public static computeCtrPercent(clicks: number, impressions: number): number {
    if (impressions <= 0) return 0;
    return Math.round((Math.max(0, clicks) / impressions) * 10000) / 100;
  }
}
