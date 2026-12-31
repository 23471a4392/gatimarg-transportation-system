export type CargoConsignmentType = 
  | 'commercial_carton'
  | 'electronics_fragile'
  | 'textiles_garments'
  | 'documents_stationery'
  | 'auto_spare_parts'
  | 'perishable_agri';

export type ConsignmentStatus = 
  | 'booked_at_counter'
  | 'manifested'
  | 'loaded_in_bus_hold'
  | 'in_transit_corridor'
  | 'unloaded_at_destination_depot'
  | 'ready_for_consignee_pickup'
  | 'delivered_successfully'
  | 'held_for_inspection';

export interface ConsignorConsigneeInfo {
  name: string;
  phone: string;
  email?: string;
  gstin?: string;
  address: string;
  city: string;
}

export interface CargoConsignment {
  id: string;
  lrNumber: string; // Lorry Receipt / Waybill number e.g. LR-HYD-VJA-99214
  bookingDate: string;
  originDepot: string;
  destinationDepot: string;
  assignedTripId?: string;
  assignedTripCode?: string;
  assignedBusNumber?: string;
  consignor: ConsignorConsigneeInfo;
  consignee: ConsignorConsigneeInfo;
  consignmentType: CargoConsignmentType;
  description: string;
  numberOfPackages: number;
  actualWeightKg: number;
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  volumetricWeightKg: number;
  chargeableWeightKg: number;
  declaredValueInr: number;
  freightRatePerKg: number;
  basicFreightInr: number;
  doorDeliveryFeeInr: number;
  handlingChargesInr: number;
  cargoGstInr: number;
  totalFreightPayableInr: number;
  paymentMode: 'paid_at_booking' | 'to_pay_at_delivery' | 'billing_account';
  paymentStatus: 'paid' | 'pending';
  status: ConsignmentStatus;
  deliveryOtp: string;
  loadedAt?: string;
  unloadedAt?: string;
  deliveredAt?: string;
  recipientIdProofType?: string;
  recipientIdProofNumber?: string;
  handlingInstructions?: string;
}

export interface BusCargoHoldManifest {
  busId: string;
  busNumber: string;
  tripId: string;
  tripCode: string;
  maxWeightCapacityKg: number;
  currentLoadedWeightKg: number;
  capacityUtilizationPercent: number;
  consignments: CargoConsignment[];
  totalFreightValueInr: number;
  loadingSupervisor: string;
}
