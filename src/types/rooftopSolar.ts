export type SolarGridConnectionStatus = 'NET_METER_EXPORTING_SURPLUS' | 'GRID_IMPORT_PEAK_SHAVING' | 'ISLANDED_MICROGRID_ACTIVE';

export interface TerminalSubMeterLoad {
  meterId: string;
  consumerArea: string; // e.g. EV High-Power Chargers, Premium AC Saloon Lounge, Food Court
  currentKwDemand: number;
  dailyConsumptionKwh: number;
  tariffPerKwhInr: number;
  allocatedDailyCostInr: number;
}

export interface TerminalSolarPlantTelemetry {
  plantId: string; // e.g. PV-MGBS-500KWP
  terminalLocation: string; // Hyderabad MGBS Central Bus Station
  installedCapacityKwp: number; // 500 kWp
  solarIrradianceWm2: number; // e.g. 885 W/m²
  ambientTemperatureCelsius: number;
  pvPanelSurfaceTempCelsius: number;
  instantaneousGenerationKw: number;
  todayCumulativeGenerationKwh: number;
  gridExportCumulativeKwh: number;
  gridImportCumulativeKwh: number;
  stateDiscomNetMeterNumber: string; // TSSPDEL-LT6-990142
  carbonOffsetAvoidedTodayKg: number;
  co2CreditValueTodayInr: number;
  gridConnectionStatus: SolarGridConnectionStatus;
  subMeters: TerminalSubMeterLoad[];
  telemetryTimestamp: string;
}
