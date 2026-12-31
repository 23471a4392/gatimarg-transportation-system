import { WorkshopBay, WorkshopJobCard, MaintenanceServiceGrade } from '../types/workshop';

export const INITIAL_WORKSHOP_BAYS: WorkshopBay[] = [
  {
    bayId: 'bay-1',
    bayNumber: 'BAY-01',
    bayName: 'Heavy 30-Ton Hydraulic Lift & Underbody Pit',
    bayType: 'HYDRAULIC_30T_PIT',
    isOccupied: true,
    currentBusVehicle: 'TS 09 UA 7788',
    assignedForeman: 'M. Prabhakar (Master Technician)',
  },
  {
    bayId: 'bay-2',
    bayNumber: 'BAY-02',
    bayName: 'Electro-Pneumatic Brake Roller & Suspension Dynamometer',
    bayType: 'BRAKE_DYNAMOMETER',
    isOccupied: false,
    assignedForeman: 'K. Somalingam (Brake Specialist)',
  },
  {
    bayId: 'bay-3',
    bayNumber: 'BAY-03',
    bayName: 'Common-Rail Computer Diagnostic & ECU Scan Hub',
    bayType: 'DIAGNOSTIC_SCAN_BAY',
    isOccupied: false,
    assignedForeman: 'T. Srinivas (Auto Electrical Engineer)',
  },
  {
    bayId: 'bay-4',
    bayNumber: 'BAY-04',
    bayName: 'Express 10K Lube & Periodic Filter Service Pit',
    bayType: 'FAST_LUBE_SERVICE',
    isOccupied: true,
    currentBusVehicle: 'TS 08 UB 9900',
    assignedForeman: 'D. Satyanarayana (Lube Foreman)',
  },
];

export const INITIAL_JOB_CARDS: WorkshopJobCard[] = [
  {
    id: 'jc-1',
    jobCardNumber: 'JC-HYD-2026-0810',
    busVehicleNumber: 'TS 09 UA 7788',
    serviceGrade: 'SERVICE_B_30K_KM',
    odometerKm: 184500,
    complaintSummary: '30,000 km Scheduled Class-B PM: Fuel filter replacement, air dryer desiccator canister renewal, and brake pad inspection.',
    assignedBayNumber: 'BAY-01',
    leadMechanicName: 'M. Prabhakar',
    assistantMechanicName: 'Ch. Ravi',
    sparesList: [
      { partNumber: 'SPR-VLV-FLT-09', partName: 'Volvo Primary Fuel Filter Cartridge', quantity: 2, unitCostInr: 2850 },
      { partNumber: 'SPR-WBR-ADR-01', partName: 'Wabco Air Dryer Desiccant Cartridge', quantity: 1, unitCostInr: 3400 },
    ],
    partsCostInr: 9100,
    laborHours: 4.5,
    laborCostInr: 2250, // ₹500/hr
    totalJobCostInr: 11350,
    jobStatus: 'IN_PROGRESS_ON_LIFT',
    openedTimestamp: '2026-09-03 11:00 IST',
  },
  {
    id: 'jc-2',
    jobCardNumber: 'JC-HYD-2026-0811',
    busVehicleNumber: 'TS 08 UB 9900',
    serviceGrade: 'SERVICE_A_10K_KM',
    odometerKm: 92300,
    complaintSummary: '10,000 km Periodic Lube: Synthetic engine oil drain & refill (32L 15W-40 CI-4), lube propeller shaft universal joint.',
    assignedBayNumber: 'BAY-04',
    leadMechanicName: 'D. Satyanarayana',
    assistantMechanicName: 'K. Venkatesh',
    sparesList: [
      { partNumber: 'SPR-ENG-OIL-15W40', partName: 'Castrol CRB Turbomax 15W-40 (Litres)', quantity: 32, unitCostInr: 340 },
      { partNumber: 'SPR-OIL-FLT-HD', partName: 'Heavy Duty Spin-On Oil Filter', quantity: 2, unitCostInr: 1200 },
    ],
    partsCostInr: 13280,
    laborHours: 2.5,
    laborCostInr: 1250,
    totalJobCostInr: 14530,
    jobStatus: 'ROAD_TESTING_QC',
    openedTimestamp: '2026-09-03 12:30 IST',
  },
];

export class WorkshopService {
  /**
   * Calculates total job card cost from parts and labor hours
   */
  public static calculateJobCost(
    partsList: { quantity: number; unitCostInr: number }[],
    laborHours: number,
    laborRatePerHourInr: number = 500
  ): {
    partsCostInr: number;
    laborCostInr: number;
    totalJobCostInr: number;
  } {
    const partsCostInr = partsList.reduce((acc, p) => acc + (p.quantity * p.unitCostInr), 0);
    const laborCostInr = Math.round(laborHours * laborRatePerHourInr);
    const totalJobCostInr = partsCostInr + laborCostInr;

    return {
      partsCostInr,
      laborCostInr,
      totalJobCostInr,
    };
  }
}
