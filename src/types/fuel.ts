export type FuelGrade = 'BS_VI_HSD_DIESEL' | 'ADBLUE_DEF_FLUID';

export interface UndergroundFuelTank {
  id: string;
  tankName: string;
  depotLocation: string;
  fuelGrade: FuelGrade;
  totalCapacityLiters: number;
  currentStockLiters: number;
  dipstickLevelMm: number;
  waterBottomLevelMm: number;
  fuelTemperatureCelsius: number;
  standardDensityAt15C: number;
  reorderLevelLiters: number;
  isLowStockAlert: boolean;
  lastDecantedAt: string;
}

export interface FuelDispensationIndent {
  id: string;
  indentSlipNumber: string; // e.g. IND-FUEL-2026-99120
  timestamp: string;
  busId: string;
  busNumber: string;
  tripCode?: string;
  fuelGrade: FuelGrade;
  driverName: string;
  driverLicenseNumber: string;
  pumpDispenserNumber: string;
  pumpMeterStart: number;
  pumpMeterEnd: number;
  quantityDispensedLiters: number;
  pricePerLiterInr: number;
  totalCostInr: number;
  currentOdometerReadingKm: number;
  previousOdometerReadingKm: number;
  distanceCoveredKm: number;
  calculatedMileageKmpl: number;
  isMileageAbnormal: boolean;
  fuelPumpAttendant: string;
  driverSignedOff: boolean;
  remarks?: string;
}

export interface TankerDecantationLog {
  id: string;
  invoiceNumber: string;
  oilMarketingCompany: 'IOCL' | 'BPCL' | 'HPCL';
  tankerVehicleNumber: string;
  invoiceQuantityLiters: number;
  actualDecantedLiters: number;
  varianceLiters: number;
  densityReportedAt15C: number;
  densityTestedAtTanker: number;
  temperatureCelsius: number;
  dipBeforeMm: number;
  dipAfterMm: number;
  decantationDate: string;
  qualityPassed: boolean;
  receivingSupervisor: string;
}
