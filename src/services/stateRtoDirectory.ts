export interface IndianStateRtoCode {
  stateCode: string;
  stateName: string;
  capitalRto: string;
  borderCheckpost: string;
  aitpDailyTaxInr: number;
  maxSleeperHeightMm: number;
  pucValidityMonths: number;
}

export const STATE_RTO_DIRECTORY: IndianStateRtoCode[] = [
  { stateCode: 'TS', stateName: 'Telangana', capitalRto: 'TS09', borderCheckpost: 'Kodad / Adilabad', aitpDailyTaxInr: 1400, maxSleeperHeightMm: 3800, pucValidityMonths: 6 },
  { stateCode: 'AP', stateName: 'Andhra Pradesh', capitalRto: 'AP16', borderCheckpost: 'Garikapadu / Tada', aitpDailyTaxInr: 1350, maxSleeperHeightMm: 3800, pucValidityMonths: 6 },
  { stateCode: 'KA', stateName: 'Karnataka', capitalRto: 'KA01', borderCheckpost: 'Attibele / Zalki', aitpDailyTaxInr: 1650, maxSleeperHeightMm: 3800, pucValidityMonths: 6 },
  { stateCode: 'TN', stateName: 'Tamil Nadu', capitalRto: 'TN01', borderCheckpost: 'Hosur / Gummidipoondi', aitpDailyTaxInr: 1800, maxSleeperHeightMm: 3800, pucValidityMonths: 6 },
  { stateCode: 'MH', stateName: 'Maharashtra', capitalRto: 'MH01', borderCheckpost: 'Talasari / Kagalkar', aitpDailyTaxInr: 1750, maxSleeperHeightMm: 3800, pucValidityMonths: 6 },
  { stateCode: 'DL', stateName: 'Delhi NCT', capitalRto: 'DL01', borderCheckpost: 'Singhu / Badarpur', aitpDailyTaxInr: 1200, maxSleeperHeightMm: 3800, pucValidityMonths: 3 },
  { stateCode: 'KL', stateName: 'Kerala', capitalRto: 'KL01', borderCheckpost: 'Walayar / Manjeswaram', aitpDailyTaxInr: 1900, maxSleeperHeightMm: 3800, pucValidityMonths: 6 },
  { stateCode: 'GJ', stateName: 'Gujarat', capitalRto: 'GJ01', borderCheckpost: 'Bhilad / Shamlaji', aitpDailyTaxInr: 1500, maxSleeperHeightMm: 3800, pucValidityMonths: 6 },
  { stateCode: 'RJ', stateName: 'Rajasthan', capitalRto: 'RJ14', borderCheckpost: 'Shahjahanpur / Ratanpur', aitpDailyTaxInr: 1450, maxSleeperHeightMm: 3800, pucValidityMonths: 6 },
  { stateCode: 'UP', stateName: 'Uttar Pradesh', capitalRto: 'UP32', borderCheckpost: 'Ghazipur / Noida DND', aitpDailyTaxInr: 1300, maxSleeperHeightMm: 3800, pucValidityMonths: 6 },
];

export function lookupStateRto(codeOrName: string): IndianStateRtoCode | undefined {
  const q = codeOrName.trim().toLowerCase();
  return STATE_RTO_DIRECTORY.find(
    (s) => s.stateCode.toLowerCase() === q || s.stateName.toLowerCase() === q
  );
}

export function estimateInterstatePermitTax(stateCodes: string[], days: number): number {
  const safeDays = Math.max(1, Math.round(days));
  return stateCodes.reduce((sum, code) => {
    const info = lookupStateRto(code);
    return sum + (info ? info.aitpDailyTaxInr * safeDays : 0);
  }, 0);
}
