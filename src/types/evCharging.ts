export type ChargerGunStatus = 
  | 'AVAILABLE_STANDBY'
  | 'CABLE_PLUGGED_HANDSHAKE'
  | 'DC_FAST_CHARGING_ACTIVE'
  | 'TRICKLE_CELL_BALANCING'
  | 'SESSION_COMPLETED'
  | 'ISOLATION_FAULT_LOCKOUT';

export type BatteryChemistry = 'LFP_422KWH' | 'NMC_350KWH' | 'SOLID_STATE_500KWH';

export interface EvChargerGun {
  gunId: string;
  gunLabel: string;
  connectorType: 'CCS_TYPE_2' | 'GB_T_DC';
  maxOutputKw: number; // e.g. 240 kW
  currentOutputKw: number;
  voltageOutputV: number;
  currentAmperesA: number;
  cableTemperatureC: number;
  gunStatus: ChargerGunStatus;
  pluggedBusId?: string;
  pluggedVehicleNumber?: string;
  sessionEnergyKwh: number;
  sessionDurationMinutes: number;
  sessionCostInr: number;
}

export interface EvChargingDispenser {
  dispenserId: string;
  dispenserBayNumber: string;
  dispenserName: string;
  peakPowerRatingKw: number;
  inputGridPhase: '3_PHASE_415V_AC';
  operatingStatus: 'ONLINE_ACTIVE' | 'MAINTENANCE_DEGRADED' | 'EMERGENCY_STOP_SHUTDOWN';
  guns: EvChargerGun[];
  gridMeterReadingKwh: number;
}

export interface BusBatteryTelemetry {
  busVehicleNumber: string;
  packChemistry: BatteryChemistry;
  nominalCapacityKwh: number;
  currentCapacityKwh: number;
  stateOfChargePercent: number; // 0 to 100
  stateOfHealthPercent: number; // 0 to 100
  packVoltageV: number;
  maxCellTemperatureC: number;
  minCellTemperatureC: number;
  bmsIsolationResistanceMegaOhms: number;
  estimatedHighwayRangeKm: number;
  averageConsumptionKwhPerKm: number;
  regenerativeBrakingHarvestTodayKwh: number;
  chargeCycleCount: number;
}

export interface EvChargingSessionLog {
  id: string;
  sessionReceiptNumber: string;
  dispenserBay: string;
  gunLabel: string;
  busVehicleNumber: string;
  startSocPercent: number;
  endSocPercent: number;
  energyDeliveredKwh: number;
  peakChargingRateKw: number;
  tariffPerKwhInr: number;
  totalCostInr: number;
  startTime: string;
  endTime: string;
  dispenserOperatorName: string;
}

export interface DepotGridSubstationTelemetry {
  substationName: string;
  sanctionedContractDemandKva: number;
  currentRealDemandKw: number;
  powerFactor: number; // e.g. 0.98
  solarRooftopSolarGenerationKw: number;
  dieselBackupGensetStandbyKva: number;
  tariffSlabActive: 'OFF_PEAK_NIGHT' | 'STANDARD_DAY' | 'PEAK_EVENING';
  tariffRatePerKwhInr: number;
}
