import { SparePartItem, StoreIssueSlip } from '../types/inventory';

export class DepotInventoryService {
  /**
   * Calculates Economic Order Quantity (EOQ) using standard inventory formula: sqrt((2*D*S)/H)
   */
  public static calculateEoq(annualDemand: number, orderingCostInr: number, unitCostInr: number, holdingRate = 0.18): number {
    const holdingCostPerUnit = unitCostInr * holdingRate;
    if (holdingCostPerUnit <= 0) return 10;
    const eoq = Math.sqrt((2 * annualDemand * orderingCostInr) / holdingCostPerUnit);
    return Math.max(1, Math.round(eoq));
  }

  /**
   * Evaluates if item is low stock and creates restock recommendation
   */
  public static evaluateStockLevel(item: SparePartItem): {
    needsReorder: boolean;
    deficitUnits: number;
    estimatedReorderCostInr: number;
  } {
    const needsReorder = item.currentStockQty <= item.minReorderLevel;
    const deficitUnits = needsReorder ? Math.max(0, item.minReorderLevel - item.currentStockQty + item.eoqUnits) : 0;
    const estimatedReorderCostInr = deficitUnits * item.unitCostInr;

    return {
      needsReorder,
      deficitUnits,
      estimatedReorderCostInr,
    };
  }

  /**
   * Formats SKU category for human display
   */
  public static getCategoryLabel(cat: SparePartItem['category']): string {
    switch (cat) {
      case 'BRAKES_CHASSIS': return 'Brakes & Chassis';
      case 'ENGINE_DRIVETRAIN': return 'Engine & Powertrain';
      case 'AIR_SUSPENSION': return 'Air Bellows & Suspension';
      case 'HVAC_COOLING': return 'Bus AC & Radiator Cooling';
      case 'ELECTRICAL_LIGHTING': return 'Electrical & LED Lighting';
      case 'CONSUMABLES_LUBRICANTS': return 'DEF / AdBlue & Oils';
      default: return 'General Store Consumables';
    }
  }
}
