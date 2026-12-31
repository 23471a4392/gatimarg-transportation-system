export interface CoachSpecification {
  modelCode: string;
  manufacturer: string;
  displayName: string;
  powertrain: 'DIESEL_BS6' | 'ELECTRIC_EV' | 'CNG';
  axleConfig: '4x2' | '6x2_MULTI_AXLE';
  lengthMeters: number;
  seatCount: number;
  berthCount: number;
  rangeKm: number;
  tankOrBatterySpec: string;
  absRetarderEquipped: boolean;
  ais140Compliant: boolean;
}

export const COACH_FLEET_CATALOG: CoachSpecification[] = [
  { modelCode: 'VOLVO-9600-15M', manufacturer: 'Volvo Buses India', displayName: 'Volvo 9600s Multi-Axle Sleeper', powertrain: 'DIESEL_BS6', axleConfig: '6x2_MULTI_AXLE', lengthMeters: 15.0, seatCount: 0, berthCount: 40, rangeKm: 1100, tankOrBatterySpec: '450 L Diesel + AdBlue 45 L', absRetarderEquipped: true, ais140Compliant: true },
  { modelCode: 'OLECTRA-CX2-12M', manufacturer: 'Olectra Greentech', displayName: 'Olectra CX2 Electric Coach', powertrain: 'ELECTRIC_EV', axleConfig: '4x2', lengthMeters: 12.0, seatCount: 41, berthCount: 0, rangeKm: 320, tankOrBatterySpec: '360 kWh LFP Battery (240 kW CCS2)', absRetarderEquipped: true, ais140Compliant: true },
  { modelCode: 'BB-1824-SEATER', manufacturer: 'BharatBenz / Daimler', displayName: 'BharatBenz AC Glider 53-Seater', powertrain: 'DIESEL_BS6', axleConfig: '4x2', lengthMeters: 12.5, seatCount: 53, berthCount: 0, rangeKm: 920, tankOrBatterySpec: '380 L Diesel BS-VI', absRetarderEquipped: true, ais140Compliant: true },
  { modelCode: 'SCANIA-MTRK-14M', manufacturer: 'Scania India', displayName: 'Scania Metrolink HD 14.5m', powertrain: 'DIESEL_BS6', axleConfig: '6x2_MULTI_AXLE', lengthMeters: 14.5, seatCount: 45, berthCount: 0, rangeKm: 1050, tankOrBatterySpec: '465 L Diesel + Hydraulic Retarder', absRetarderEquipped: true, ais140Compliant: true },
  { modelCode: 'TATA-STARBUS-CNG', manufacturer: 'Tata Motors', displayName: 'Tata Starbus Ultra CNG Intercity', powertrain: 'CNG', axleConfig: '4x2', lengthMeters: 11.0, seatCount: 42, berthCount: 0, rangeKm: 380, tankOrBatterySpec: '960 L Water-Capacity Type-1 Cylinders', absRetarderEquipped: true, ais140Compliant: true },
  { modelCode: 'FORCE-URB-17', manufacturer: 'Force Motors', displayName: 'Force Urbania Executive Charter', powertrain: 'DIESEL_BS6', axleConfig: '4x2', lengthMeters: 7.0, seatCount: 17, berthCount: 0, rangeKm: 680, tankOrBatterySpec: '70 L Diesel BS-VI', absRetarderEquipped: false, ais140Compliant: true },
];

export function filterCoachesByPowertrain(powertrain: CoachSpecification['powertrain']): CoachSpecification[] {
  return COACH_FLEET_CATALOG.filter((c) => c.powertrain === powertrain);
}

export function getTotalPassengerCapacity(spec: CoachSpecification): number {
  return spec.seatCount + spec.berthCount;
}
