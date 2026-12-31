import type { CascadeSafetyStatus, CngCascadeBank } from '../types/cngCascadeSafety';

export const INITIAL_CNG_BANKS: CngCascadeBank[] = [
  {
    bankId: 'CNG-HYD-BANK-A',
    depotLocation: 'Hyderabad MGBS Alternate Fuel Bay 1',
    cylinderCount: 40,
    manifoldPressureBar: 204,
    methanePpmAmbient: 18,
    hydroTestExpiryDate: '2028-06-30',
    esdValveOperational: true,
    status: 'SAFE_NORMAL',
    lastCheckedAt: '2026-09-04 09:00 IST',
  },
  {
    bankId: 'CNG-VJA-BANK-B',
    depotLocation: 'Vijayawada Autonagar CNG Skid',
    cylinderCount: 32,
    manifoldPressureBar: 238,
    methanePpmAmbient: 145,
    hydroTestExpiryDate: '2027-11-15',
    esdValveOperational: true,
    status: 'PRESSURE_WARNING',
    lastCheckedAt: '2026-09-04 09:10 IST',
  },
];

export class CngCascadeSafetyService {
  public static evaluateBank(
    pressureBar: number,
    methanePpm: number,
    esdOperational: boolean
  ): CascadeSafetyStatus {
    if (!esdOperational || methanePpm >= 500 || pressureBar >= 255) {
      return 'EMERGENCY_LEAK_SHUTOFF';
    }
    if (methanePpm >= 100 || pressureBar >= 235) {
      return 'PRESSURE_WARNING';
    }
    return 'SAFE_NORMAL';
  }
}
