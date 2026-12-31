@
export type MaintenanceServiceGrade = 
  | 'SERVICE_A_10K_KM' 
  | 'SERVICE_B_30K_KM' 
  | 'SERVICE_C_100K_MAJOR' 
  | 'RUNNING_REPAIR_DEFECT';

export type WorkshopJobStatus = 
  | 'JOB_CARD_OPENED' 
  | 'IN_PROGRESS_ON_LIFT' 
  | 'ROAD_TESTING_QC' 
  | 'FITNESS_CERTIFIED_CLOSED';

export interface WorkshopBay {
  bayId: string;
  bayNumber: string;
  bayName: string;
  bayType: 'HYDRAULIC_30T_PIT' | 'BRAKE_DYNAMOMETER' | 'DIAGNOSTIC_SCAN_BAY' | 'FAST_LUBE_SERVICE';
  isOccupied: boolean;
  currentBusVehicle?: string;
  assignedForeman: string;
}

export interface JobCardPartItem {
  partNumber: string;
  partName: string;
  quantity: number;
  unitCostInr: number;
}

export interface WorkshopJobCard {
  id: string;
  jobCardNumber: string; // e.g. JC-HYD-2026-9912
  busVehicleNumber: string;
  serviceGrade: MaintenanceServiceGrade;
  odometerKm: number;
  complaintSummary: string;
  assignedBayNumber: string;
  leadMechanicName: string;
  assistantMechanicName: string;
  sparesList: JobCardPartItem[];
  partsCostInr: number;
  laborHours: number;
  laborCostInr: number;
  totalJobCostInr: number;
  jobStatus: WorkshopJobStatus;
  openedTimestamp: string;
  closedTimestamp?: string;
}

