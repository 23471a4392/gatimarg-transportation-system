@
export type SparePartCategory = 
  | 'BRAKES_CHASSIS' 
  | 'ENGINE_DRIVETRAIN' 
  | 'AIR_SUSPENSION' 
  | 'HVAC_COOLING' 
  | 'ELECTRICAL_LIGHTING' 
  | 'CONSUMABLES_LUBRICANTS';

export type AbcClassification = 'CLASS_A_HIGH_VALUE' | 'CLASS_B_MEDIUM_VALUE' | 'CLASS_C_ROUTINE_CONSUMABLE';

export interface SparePartItem {
  id: string;
  skuCode: string;
  partName: string;
  category: SparePartCategory;
  oemBrand: string;
  compatibleBusModel: string;
  binLocation: string; // e.g. Rack B-04, Bin 12
  currentStockQty: number;
  minReorderLevel: number;
  unitOfMeasure: 'PCS' | 'LTR' | 'SETS' | 'KGS';
  unitCostInr: number;
  eoqUnits: number;
  abcClass: AbcClassification;
  isLowStock: boolean;
}

export interface StoreIssueSlip {
  id: string;
  issueSlipNumber: string;
  workOrderId: string;
  busVehicleNumber: string;
  issuedToMechanic: string;
  skuCode: string;
  partName: string;
  quantityIssued: number;
  unitCostInr: number;
  totalCostInr: number;
  timestamp: string;
  maintenanceReason: string;
}

export interface VendorPurchaseOrder {
  id: string;
  poNumber: string;
  vendorName: string;
  vendorGstin: string;
  orderDate: string;
  expectedDeliveryDate: string;
  totalAmountInr: number;
  status: 'ISSUED_TO_VENDOR' | 'GRN_RECEIVED' | 'PAYMENT_CLEARED';
  itemCount: number;
}

