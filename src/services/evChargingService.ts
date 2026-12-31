import {
  EvChargingDispenser,
  BusBatteryTelemetry,
  EvChargingSessionLog,
  DepotGridSubstationTelemetry,
  ChargerGunStatus,
} from '../types/evCharging';

export const INITIAL_DISPENSERS: EvChargingDispenser[] = [
  {
    dispenserId: 'dsp-01',
    dispenserBayNumber: 'EV-BAY-01',
    dispenserName: 'Delta Ultra-Fast CCS-2 Dual 240kW Dispenser',
    peakPowerRatingKw: 240,
    inputGridPhase: '3_PHASE_415V_AC',
    operatingStatus: 'ONLINE_ACTIVE',
    gridMeterReadingKwh: 489200,
    guns: [
      {
        gunId: 'gun-1a',
        gunLabel: 'Gun-A (High-Voltage Liquid Cooled)',
        connectorType: 'CCS_TYPE_2',
        maxOutputKw: 240,
        currentOutputKw: 180,
        voltageOutputV: 680,
        currentAmperesA: 264.7,
        cableTemperatureC: 38.5,
        gunStatus: 'DC_FAST_CHARGING_ACTIVE',
        pluggedBusId: 'bus-ev-01',
        pluggedVehicleNumber: 'TS 09 EA 4401',
        sessionEnergyKwh: 142.6,
        sessionDurationMinutes: 48,
        sessionCostInr: 1069.5,
      },
      {
        gunId: 'gun-1b',
        gunLabel: 'Gun-B (Air Cooled CCS-2)',
        connectorType: 'CCS_TYPE_2',
        maxOutputKw: 120,
        currentOutputKw: 0,
        voltageOutputV: 0,
        currentAmperesA: 0,
        cableTemperatureC: 28.2,
        gunStatus: 'AVAILABLE_STANDBY',
        sessionEnergyKwh: 0,
        sessionDurationMinutes: 0,
        sessionCostInr: 0,
      },
    ],
  },
  {
    dispenserId: 'dsp-02',
    dispenserBayNumber: 'EV-BAY-02',
    dispenserName: 'ABB Terra HP 360kW Mega-Watt Corridor Charger',
    peakPowerRatingKw: 360,
    inputGridPhase: '3_PHASE_415V_AC',
    operatingStatus: 'ONLINE_ACTIVE',
    gridMeterReadingKwh: 612450,
    guns: [
      {
        gunId: 'gun-2a',
        gunLabel: 'Gun-A (Pantograph & CCS-2 Cooled)',
        connectorType: 'CCS_TYPE_2',
        maxOutputKw: 360,
        currentOutputKw: 0,
        voltageOutputV: 0,
        currentAmperesA: 0,
        cableTemperatureC: 26.4,
        gunStatus: 'AVAILABLE_STANDBY',
        sessionEnergyKwh: 0,
        sessionDurationMinutes: 0,
        sessionCostInr: 0,
      },
      {
        gunId: 'gun-2b',
        gunLabel: 'Gun-B (Standard 180kW)',
        connectorType: 'CCS_TYPE_2',
        maxOutputKw: 180,
        currentOutputKw: 0,
        voltageOutputV: 0,
        currentAmperesA: 0,
        cableTemperatureC: 27.0,
        gunStatus: 'AVAILABLE_STANDBY',
        sessionEnergyKwh: 0,
        sessionDurationMinutes: 0,
        sessionCostInr: 0,
      },
    ],
  },
];

export const INITIAL_BATTERY_TELEMETRY: BusBatteryTelemetry[] = [
  {
    busVehicleNumber: 'TS 09 EA 4401',
    packChemistry: 'LFP_422KWH',
    nominalCapacityKwh: 422,
    currentCapacityKwh: 412.5,
    stateOfChargePercent: 68,
    stateOfHealthPercent: 97.8,
    packVoltageV: 682.4,
    maxCellTemperatureC: 34.2,
    minCellTemperatureC: 31.8,
    bmsIsolationResistanceMegaOhms: 450,
    estimatedHighwayRangeKm: 245,
    averageConsumptionKwhPerKm: 1.15,
    regenerativeBrakingHarvestTodayKwh: 48.6,
    chargeCycleCount: 312,
  },
  {
    busVehicleNumber: 'TS 09 EA 4402',
    packChemistry: 'LFP_422KWH',
    nominalCapacityKwh: 422,
    currentCapacityKwh: 408.0,
    stateOfChargePercent: 92,
    stateOfHealthPercent: 96.6,
    packVoltageV: 712.0,
    maxCellTemperatureC: 29.5,
    minCellTemperatureC: 28.1,
    bmsIsolationResistanceMegaOhms: 510,
    estimatedHighwayRangeKm: 330,
    averageConsumptionKwhPerKm: 1.14,
    regenerativeBrakingHarvestTodayKwh: 62.4,
    chargeCycleCount: 384,
  },
  {
    busVehicleNumber: 'AP 16 TE 5503',
    packChemistry: 'NMC_350KWH',
    nominalCapacityKwh: 350,
    currentCapacityKwh: 336.0,
    stateOfChargePercent: 24,
    stateOfHealthPercent: 96.0,
    packVoltageV: 620.5,
    maxCellTemperatureC: 33.1,
    minCellTemperatureC: 30.5,
    bmsIsolationResistanceMegaOhms: 480,
    estimatedHighwayRangeKm: 72,
    averageConsumptionKwhPerKm: 1.18,
    regenerativeBrakingHarvestTodayKwh: 35.1,
    chargeCycleCount: 420,
  },
];

export const INITIAL_SUBSTATION_TELEMETRY: DepotGridSubstationTelemetry = {
  substationName: 'MGBS Central Depot 11kV Dedicated Dedicated Substation',
  sanctionedContractDemandKva: 1500,
  currentRealDemandKw: 385,
  powerFactor: 0.99,
  solarRooftopSolarGenerationKw: 92.5,
  dieselBackupGensetStandbyKva: 750,
  tariffSlabActive: 'OFF_PEAK_NIGHT',
  tariffRatePerKwhInr: 5.5,
};

export const INITIAL_CHARGING_LOGS: EvChargingSessionLog[] = [
  {
    id: 'chg-log-01',
    sessionReceiptNumber: 'EV-RCPT-2026-901',
    dispenserBay: 'EV-BAY-01',
    gunLabel: 'Gun-A',
    busVehicleNumber: 'TS 09 EA 4402',
    startSocPercent: 22,
    endSocPercent: 92,
    energyDeliveredKwh: 295.4,
    peakChargingRateKw: 215,
    tariffPerKwhInr: 5.5,
    totalCostInr: 1624.7,
    startTime: '2026-09-03 01:15 IST',
    endTime: '2026-09-03 02:40 IST',
    dispenserOperatorName: 'K. Jagadish (HT Electrical Tech)',
  },
  {
    id: 'chg-log-02',
    sessionReceiptNumber: 'EV-RCPT-2026-902',
    dispenserBay: 'EV-BAY-02',
    gunLabel: 'Gun-A',
    busVehicleNumber: 'AP 16 TE 5503',
    startSocPercent: 18,
    endSocPercent: 88,
    energyDeliveredKwh: 245.0,
    peakChargingRateKw: 240,
    tariffPerKwhInr: 5.5,
    totalCostInr: 1347.5,
    startTime: '2026-09-03 03:00 IST',
    endTime: '2026-09-03 04:10 IST',
    dispenserOperatorName: 'K. Jagadish (HT Electrical Tech)',
  },
];

export class EvChargingService {
  /**
   * Calculates time required to charge from current SoC to target SoC
   */
  public static calculateChargingDuration(
    batteryCapacityKwh: number,
    currentSoc: number,
    targetSoc: number,
    chargingPowerKw: number
  ): {
    energyRequiredKwh: number;
    durationMinutes: number;
    estimatedCostInr: number;
  } {
    if (targetSoc <= currentSoc) {
      return { energyRequiredKwh: 0, durationMinutes: 0, estimatedCostInr: 0 };
    }

    const socDifference = (targetSoc - currentSoc) / 100;
    const energyRequiredKwh = Math.round(batteryCapacityKwh * socDifference * 10) / 10;
    
    // Efficiency factor 92% due to AC-DC conversion and thermal cooling
    const effectivePowerKw = Math.max(20, chargingPowerKw * 0.92);
    const durationHours = energyRequiredKwh / effectivePowerKw;
    const durationMinutes = Math.round(durationHours * 60);

    // Standard off-peak depot tariff ₹5.50 / kWh
    const estimatedCostInr = Math.round(energyRequiredKwh * 5.5);

    return {
      energyRequiredKwh,
      durationMinutes,
      estimatedCostInr,
    };
  }

  /**
   * Evaluates highway range based on SoC, battery chemistry and terrain
   */
  public static estimateHighwayRange(
    currentSocPercent: number,
    packCapacityKwh: number,
    consumptionRateKwhPerKm: number = 1.15
  ): number {
    const usableEnergyKwh = (currentSocPercent / 100) * packCapacityKwh;
    // Keep 10% reserve buffer for AC, air compressor and safety
    const netUsableKwh = Math.max(0, usableEnergyKwh - (packCapacityKwh * 0.10));
    return Math.round(netUsableKwh / consumptionRateKwhPerKm);
  }

  /**
   * Evaluates battery health status
   */
  public static getBatteryHealthStatus(sohPercent: number): {
    status: 'OPTIMAL_FACTORY_GRADE' | 'NORMAL_OPERATIONAL' | 'RETIREMENT_SECOND_LIFE';
    description: string;
    badgeColor: string;
  } {
    if (sohPercent >= 95) {
      return {
        status: 'OPTIMAL_FACTORY_GRADE',
        description: 'Battery health is pristine. Full intercity range available.',
        badgeColor: 'text-emerald-400 border-emerald-800 bg-emerald-950',
      };
    } else if (sohPercent >= 80) {
      return {
        status: 'NORMAL_OPERATIONAL',
        description: 'Standard cyclic degradation within manufacturer warranty warranty curve.',
        badgeColor: 'text-amber-400 border-amber-800 bg-amber-950',
      };
    } else {
      return {
        status: 'RETIREMENT_SECOND_LIFE',
        description: 'SoH under 80%. Re-allocate to short-haul feeders or depot BESS storage.',
        badgeColor: 'text-red-400 border-red-800 bg-red-950',
      };
    }
  }
}
