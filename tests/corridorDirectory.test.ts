import { describe, expect, it } from 'vitest';
import {
  NATIONAL_CORRIDOR_DIRECTORY,
  computeTotalNetworkDistanceKm,
  findCorridorByCities,
  findCorridorsByState,
} from '../src/services/corridorDirectory';

describe('National Corridor Directory', () => {
  it('contains 10 verified Indian highway corridors with positive distances and fares', () => {
    expect(NATIONAL_CORRIDOR_DIRECTORY.length).toBe(10);
    expect(computeTotalNetworkDistanceKm()).toBeGreaterThan(3500);
    for (const c of NATIONAL_CORRIDOR_DIRECTORY) {
      expect(c.distanceKm).toBeGreaterThan(100);
      expect(c.baseSleeperFareInr).toBeGreaterThan(c.baseSeaterFareInr);
    }
  });

  it('filters corridors by state and exact city pair', () => {
    expect(findCorridorsByState('Telangana').length).toBeGreaterThanOrEqual(4);
    expect(findCorridorByCities('Hyderabad', 'Vijayawada')?.code).toBe('NH65-HYD-VJA');
    expect(findCorridorByCities('Nowhere', 'City')).toBeUndefined();
  });
});
