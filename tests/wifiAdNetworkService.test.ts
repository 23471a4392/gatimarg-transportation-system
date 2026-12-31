import { describe, expect, it } from 'vitest';
import { WifiAdNetworkService } from '../src/services/wifiAdNetworkService';

describe('WifiAdNetworkService', () => {
  it('computes CPM revenue and CTR safely', () => {
    expect(WifiAdNetworkService.computeRevenue(50000, 180)).toBe(9000);
    expect(WifiAdNetworkService.computeCtrPercent(2500, 50000)).toBe(5);
    expect(WifiAdNetworkService.computeCtrPercent(10, 0)).toBe(0);
  });
});
