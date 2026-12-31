export interface TollPlazaEntry {
  plazaCode: string;
  plazaName: string;
  corridorCode: string;
  milestoneKm: number;
  singleBusFareInr: number;
  return24hFareInr: number;
  monthlyPassInr: number;
  operator: string;
  lanesCount: number;
}

export const NH65_TOLL_PLAZA_DIRECTORY: TollPlazaEntry[] = [
  { plazaCode: 'NH65-TP1', plazaName: 'Panthangi Toll Plaza', corridorCode: 'NH65-HYD-VJA', milestoneKm: 55, singleBusFareInr: 240, return24hFareInr: 360, monthlyPassInr: 7980, operator: 'GMR Expressways', lanesCount: 16 },
  { plazaCode: 'NH65-TP2', plazaName: 'Korlapahad Toll Plaza', corridorCode: 'NH65-HYD-VJA', milestoneKm: 118, singleBusFareInr: 255, return24hFareInr: 380, monthlyPassInr: 8420, operator: 'GMR Expressways', lanesCount: 14 },
  { plazaCode: 'NH65-TP3', plazaName: 'Chillakallu Toll Plaza', corridorCode: 'NH65-HYD-VJA', milestoneKm: 202, singleBusFareInr: 235, return24hFareInr: 355, monthlyPassInr: 7850, operator: 'NHAI PIU', lanesCount: 14 },
  { plazaCode: 'NH65-TP4', plazaName: 'Keesara Toll Plaza', corridorCode: 'NH65-HYD-VJA', milestoneKm: 240, singleBusFareInr: 230, return24hFareInr: 345, monthlyPassInr: 7620, operator: 'NHAI PIU', lanesCount: 12 },
];

export function computeCorridorTollTotal(plazas: TollPlazaEntry[], roundTrip = false): number {
  return plazas.reduce((sum, p) => sum + (roundTrip ? p.return24hFareInr : p.singleBusFareInr), 0);
}
