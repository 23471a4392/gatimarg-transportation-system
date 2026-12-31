import { describe, expect, it } from 'vitest';
import { RooftopSolarService } from '../src/services/rooftopSolarService';
import { LostLuggageCourierService } from '../src/services/lostLuggageCourierService';
import { PetTransitService } from '../src/services/petTransitService';
import { CrewAcademyService } from '../src/services/crewAcademyService';

describe('Solar, Courier, PetTransit & CrewAcademy Services', () => {
  it('computes solar carbon value, courier shipping, pet fees, and simulator pass/fail', () => {
    const solar = RooftopSolarService.computeCarbonValue(1000);
    expect(solar.co2Kg).toBe(820);
    expect(solar.creditInr).toBeCloseTo(615, 1);

    expect(LostLuggageCourierService.calculateShipping(2, 10000)).toBe(340);
    expect(PetTransitService.calculateFees('CERTIFIED_SERVICE_GUIDE_DOG', 30)).toEqual({ surcharge: 0, deposit: 0 });
    expect(PetTransitService.calculateFees('DOG_CANINE', 14)).toEqual({ surcharge: 600, deposit: 500 });
    expect(PetTransitService.calculateFees('CAT_FELINE', 4)).toEqual({ surcharge: 350, deposit: 500 });

    expect(CrewAcademyService.evaluateScore(90, 85).passed).toBe(true);
    expect(CrewAcademyService.evaluateScore(72, 85).passed).toBe(false);
  });
});
