export type CascadeSafetyStatus = 'SAFE_NORMAL' | 'PRESSURE_WARNING' | 'EMERGENCY_LEAK_SHUTOFF';

export interface CngCascadeBank {
  bankId: string;
  depotLocation: string;
  cylinderCount: number;
  manifoldPressureBar: number;
  methanePpmAmbient: number;
  hydroTestExpiryDate: string;
  esdValveOperational: boolean;
  status: CascadeSafetyStatus;
  lastCheckedAt: string;
}
