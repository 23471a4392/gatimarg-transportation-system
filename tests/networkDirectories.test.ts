import { describe, expect, it } from 'vitest';
import { COACH_FLEET_CATALOG, filterCoachesByPowertrain, getTotalPassengerCapacity } from '../src/services/coachCatalog';
import { NH65_TOLL_PLAZA_DIRECTORY, computeCorridorTollTotal } from '../src/services/tollPlazaDirectory';
import { getMandatoryComplianceRules } from '../src/services/complianceChecklist';
import { REGIONAL_DEPOT_DIRECTORY, summarizeDepotCapacity } from '../src/services/depotDirectory';
import { quoteDynamicSeatFare } from '../src/services/seasonalFareRules';

describe('Catalog, Tolls, Compliance, Depots & Seasonal Pricing', () => {
  it('filters coach fleet and summarizes toll, depot, and mandatory checklist metrics', () => {
    expect(COACH_FLEET_CATALOG.length).toBe(6);
    expect(filterCoachesByPowertrain('ELECTRIC_EV').length).toBe(1);
    expect(getTotalPassengerCapacity(COACH_FLEET_CATALOG[0])).toBe(40);
    expect(computeCorridorTollTotal(NH65_TOLL_PLAZA_DIRECTORY, false)).toBe(960);
    expect(computeCorridorTollTotal(NH65_TOLL_PLAZA_DIRECTORY, true)).toBe(1440);
    expect(getMandatoryComplianceRules().length).toBe(7);
    expect(summarizeDepotCapacity(REGIONAL_DEPOT_DIRECTORY).totalChargers).toBe(28);
  });

  it('quotes GST-inclusive dynamic seasonal fares accurately', () => {
    const festival = quoteDynamicSeatFare(1000, 'FESTIVAL_PEAK', 90);
    expect(festival.multiplier).toBe(1.6);
    expect(festival.finalFareBeforeGstInr).toBe(1600);
    expect(festival.gst5PctInr).toBe(80);
    expect(festival.payableTotalInr).toBe(1680);
  });
});
