import {
  TerminalSolarPlantTelemetry,
  TerminalSubMeterLoad,
  SolarGridConnectionStatus,
} from '../types/rooftopSolar';

export const INITIAL_SOLAR_PLANTS: TerminalSolarPlantTelemetry[] = [
  {
    plantId: 'PV-MGBS-500KWP',
    terminalLocation: 'Hyderabad MGBS Central Bus Terminal Roof',
    installedCapacityKwp: 500,
    solarIrradianceWm2: 890,
    ambientTemperatureCelsius: 32,
    pvPanelSurfaceTempCelsius: 46,
    instantaneousGenerationKw: 418.5,
    todayCumulativeGenerationKwh: 2450,
    gridExportCumulativeKwh: 680,
    gridImportCumulativeKwh: 120,
    stateDiscomNetMeterNumber: 'TSSPDEL-HT-REV-441092',
    carbonOffsetAvoidedTodayKg: 2009, // 2,450 * 0.82 kg CO2/kWh
    co2CreditValueTodayInr: 1506.75, // ₹750/ton
    gridConnectionStatus: 'NET_METER_EXPORTING_SURPLUS',
    subMeters: [
      {
        meterId: 'SM-01-EV-CHARGERS',
        consumerArea: 'Depot 240kW CCS-2 Dual-Gun EV Fast Charging Gantry',
        currentKwDemand: 180,
        dailyConsumptionKwh: 1150,
        tariffPerKwhInr: 8.5,
        allocatedDailyCostInr: 9775,
      },
      {
        meterId: 'SM-02-AC-LOUNGE',
        consumerArea: 'Passenger Premium Air-Conditioned Executive Lounges',
        currentKwDemand: 45,
        dailyConsumptionKwh: 480,
        tariffPerKwhInr: 8.5,
        allocatedDailyCostInr: 4080,
      },
      {
        meterId: 'SM-03-FOOD-COURT',
        consumerArea: 'Platform 1 & 2 Concessionaire Restaurant Food Court',
        currentKwDemand: 62,
        dailyConsumptionKwh: 580,
        tariffPerKwhInr: 11.2,
        allocatedDailyCostInr: 6496,
      },
    ],
    telemetryTimestamp: '2026-09-04 12:45 IST',
  },
  {
    plantId: 'PV-PNBS-350KWP',
    terminalLocation: 'Vijayawada PNBS Terminal Elevated Shed',
    installedCapacityKwp: 350,
    solarIrradianceWm2: 840,
    ambientTemperatureCelsius: 34,
    pvPanelSurfaceTempCelsius: 48,
    instantaneousGenerationKw: 288,
    todayCumulativeGenerationKwh: 1720,
    gridExportCumulativeKwh: 340,
    gridImportCumulativeKwh: 90,
    stateDiscomNetMeterNumber: 'APCPDCL-HT-VJA-881204',
    carbonOffsetAvoidedTodayKg: 1410.4,
    co2CreditValueTodayInr: 1057.8,
    gridConnectionStatus: 'NET_METER_EXPORTING_SURPLUS',
    subMeters: [
      {
        meterId: 'SM-04-EV-VJA',
        consumerArea: 'Vijayawada Olectra EV Overnight Top-up Bays',
        currentKwDemand: 120,
        dailyConsumptionKwh: 760,
        tariffPerKwhInr: 8.2,
        allocatedDailyCostInr: 6232,
      },
      {
        meterId: 'SM-05-WORKSHOP',
        consumerArea: 'Depot Maintenance Hydraulic Lifts & Air Compressors',
        currentKwDemand: 38,
        dailyConsumptionKwh: 390,
        tariffPerKwhInr: 8.2,
        allocatedDailyCostInr: 3198,
      },
    ],
    telemetryTimestamp: '2026-09-04 12:45 IST',
  },
];

export class RooftopSolarService {
  /**
   * Calculates CO2 avoided and credit worth
   */
  public static computeCarbonValue(generationKwh: number): { co2Kg: number; creditInr: number } {
    const co2Kg = Math.round(generationKwh * 0.82 * 10) / 10;
    const creditInr = Math.round((co2Kg / 1000) * 750 * 100) / 100;
    return { co2Kg, creditInr };
  }
}
