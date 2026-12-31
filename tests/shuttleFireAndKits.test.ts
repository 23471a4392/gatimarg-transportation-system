import { describe, expect, it } from 'vitest';
import { CorporateShuttleService } from '../src/services/corporateShuttleService';
import { DepotFireSafetyService } from '../src/services/depotFireSafetyService';
import { CrewKitInventoryService, INITIAL_CREW_KITS } from '../src/services/crewKitInventoryService';

describe('CorporateShuttle, DepotFireSafety & CrewKitInventory Services', () => {
  it('computes SLA penalties accurately below 95% punctuality', () => {
    expect(CorporateShuttleService.computeSlaAdjustedBilling(1000000, 98).penaltyInr).toBe(0);
    const penalized = CorporateShuttleService.computeSlaAdjustedBilling(1000000, 93);
    expect(penalized.penaltyInr).toBe(30000);
    expect(penalized.netPayableInr).toBe(970000);
  });

  it('validates fire safety compliance and identifies low-stock crew kits', () => {
    expect(DepotFireSafetyService.isZoneCompliant(7.0, 80, 12, 12)).toBe(true);
    expect(DepotFireSafetyService.isZoneCompliant(6.0, 80, 12, 12)).toBe(false);
    expect(CrewKitInventoryService.getLowStockItems(INITIAL_CREW_KITS).length).toBe(2);
    expect(CrewKitInventoryService.computeTotalStockValue(INITIAL_CREW_KITS)).toBeGreaterThan(100000);
  });
});
