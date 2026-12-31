export interface CrewKitStockItem {
  sku: string;
  itemName: string;
  category: 'DRIVER_UNIFORM' | 'SAFETY_VEST' | 'SLEEPER_LINEN' | 'FIRST_AID_REFILL';
  inStockUnits: number;
  reorderLevel: number;
  unitCostInr: number;
}
