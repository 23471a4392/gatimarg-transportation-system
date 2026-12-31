import type { ShelterDisplayUnit } from '../types/shelterSignage';

export const INITIAL_SHELTER_UNITS: ShelterDisplayUnit[] = [
  { unitId: 'LED-MGBS-01', stopName: 'Hyderabad MGBS Platform 4', nextTripCode: 'HYD-VJA-EXP-01', etaMinutes: 6, displayOnline: true, brightnessPercent: 85, languageCycle: ['EN', 'TE', 'HI'] },
  { unitId: 'LED-LBNG-03', stopName: 'LB Nagar Ring Road Boarding', nextTripCode: 'HYD-VJA-EXP-03', etaMinutes: 19, displayOnline: true, brightnessPercent: 78, languageCycle: ['EN', 'TE'] },
];

export class ShelterSignageService {
  public static computeUptimePercent(units: ShelterDisplayUnit[]): number {
    if (units.length === 0) return 0;
    const online = units.filter((u) => u.displayOnline).length;
    return Math.round((online / units.length) * 1000) / 10;
  }
}
