export type FleetStatus = 'active' | 'in_service' | 'maintenance' | 'depot_hold' | 'decommissioned';

export interface InspectionCheckItem {
  id: string;
  category: 'safety' | 'mechanical' | 'interior' | 'electrical' | 'hygiene';
  label: string;
  passed: boolean;
  notes?: string;
  requiresImmediateAttention: boolean;
}

export interface PreTripInspection {
  id: string;
  busId: string;
  busNumber: string;
  inspectorName: string;
  inspectorRole: 'driver' | 'depot_mechanic' | 'supervisor';
  inspectedAt: string;
  odometerReadingKm: number;
  fuelLevelPercent: number;
  adBlueLevelPercent: number;
  tyrePressureAllNormal: boolean;
  emergencyHammerPresent: boolean;
  fireExtinguisherCharged: boolean;
  firstAidBoxStocked: boolean;
  cleanlinessSignedOff: boolean;
  gpsDeviceOperational: boolean;
  speedGovernorTested: boolean;
  passed: boolean;
  gatePassIssued: boolean;
  gatePassId?: string;
  defectNotes?: string;
  items: InspectionCheckItem[];
}

export type WorkOrderPriority = 'low' | 'medium' | 'high' | 'critical';
export type WorkOrderStatus = 'draft' | 'scheduled' | 'in_progress' | 'awaiting_parts' | 'quality_audit' | 'completed';

export interface SparePartConsumed {
  partNumber: string;
  partName: string;
  quantity: number;
  unitCost: number;
  totalCost: number;
}

export interface WorkOrder {
  id: string;
  orderNumber: string;
  busId: string;
  busNumber: string;
  workType: 
    | 'preventative_10k' 
    | 'brake_system_overhaul' 
    | 'air_conditioning_service' 
    | 'suspension_bushing' 
    | 'electrical_battery' 
    | 'tyre_rotation_replacement' 
    | 'clutch_transmission' 
    | 'bodywork_glass';
  priority: WorkOrderPriority;
  status: WorkOrderStatus;
  reportedBy: string;
  assignedTechnician: string;
  depotLocation: string;
  openedAt: string;
  targetCompletionAt: string;
  completedAt?: string;
  estimatedLaborHours: number;
  actualLaborHours?: number;
  laborRatePerHour: number;
  partsUsed: SparePartConsumed[];
  totalPartsCost: number;
  totalLaborCost: number;
  totalCost: number;
  defectDescription: string;
  resolutionDetails?: string;
  mechanicSignOff: boolean;
}

export interface ComplianceCertificate {
  certificateType: 'fitness' | 'insurance' | 'puc' | 'national_permit' | 'road_tax' | 'speed_governor_cert';
  certificateNumber: string;
  issuingAuthority: string;
  issueDate: string;
  expiryDate: string;
  isValid: boolean;
  daysRemaining: number;
  scannedDocumentUrl?: string;
  renewalStatus: 'current' | 'expiring_soon' | 'expired' | 'renewal_in_progress';
}

export interface ExtendedFleetVehicle {
  id: string;
  busNumber: string;
  chassisNumber: string;
  engineNumber: string;
  makeModel: string;
  yearOfManufacture: number;
  seatingCapacity: number;
  sleeperCapacity: number;
  currentOdometerKm: number;
  fuelType: 'diesel' | 'lng' | 'ev';
  emissionStandard: 'BS-IV' | 'BS-VI';
  tankCapacityLiters: number;
  averageFuelMileageKmpl: number;
  assignedDepot: string;
  operatorId: string;
  operatorName: string;
  status: FleetStatus;
  currentDriverId?: string;
  currentDriverName?: string;
  currentConductorId?: string;
  currentConductorName?: string;
  certificates: ComplianceCertificate[];
  latestInspection?: PreTripInspection;
  openWorkOrdersCount: number;
  totalMaintenanceSpendYearToDate: number;
}
