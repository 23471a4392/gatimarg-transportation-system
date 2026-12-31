import type { CrewKitStockItem } from '../types/crewKitInventory';

export const INITIAL_CREW_KITS: CrewKitStockItem[] = [
  { sku: 'KIT-UNI-DRV-L', itemName: 'Khaki Pilot Uniform Shirt (L)', category: 'DRIVER_UNIFORM', inStockUnits: 140, reorderLevel: 50, unitCostInr: 680 },
  { sku: 'KIT-LIN-BLKT', itemName: 'RFID Sleeper Blanket Set (Sanitized)', category: 'SLEEPER_LINEN', inStockUnits: 42, reorderLevel: 60, unitCostInr: 450 },
  { sku: 'KIT-SAF-VEST', itemName: 'High-Vis Reflective Breakdown Vest', category: 'SAFETY_VEST', inStockUnits: 85, reorderLevel: 30, unitCostInr: 220 },
  { sku: 'KIT-MED-REFL', itemName: 'Onboard First-Aid Trauma Refill Pack', category: 'FIRST_AID_REFILL', inStockUnits: 18, reorderLevel: 25, unitCostInr: 540 },
];

export class CrewKitInventoryService {
  public static getLowStockItems(items: CrewKitStockItem[]): CrewKitStockItem[] {
    return items.filter((item) => item.inStockUnits < item.reorderLevel);
  }

  public static computeTotalStockValue(items: CrewKitStockItem[]): number {
    return items.reduce((sum, item) => sum + Math.max(0, item.inStockUnits) * Math.max(0, item.unitCostInr), 0);
  }
}
