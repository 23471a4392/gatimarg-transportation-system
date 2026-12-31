export interface EmergencyHelpline {
  code: string;
  agency: string;
  dialNumber: string;
  coverage: string;
  responseTargetMin: number;
}

export const HIGHWAY_EMERGENCY_DIRECTORY: EmergencyHelpline[] = [
  { code: 'ERSS-112', agency: 'National Emergency Response Support System', dialNumber: '112', coverage: 'Pan-India Police / Fire / Medical', responseTargetMin: 12 },
  { code: 'NHAI-1033', agency: 'NHAI Highway Helpline & Patrol', dialNumber: '1033', coverage: 'All National Highways (NH-65/44/16/48)', responseTargetMin: 20 },
  { code: 'EMRI-108', agency: '108 Trauma Ambulance Network', dialNumber: '108', coverage: 'TS / AP / KA / TN / MH', responseTargetMin: 15 },
  { code: 'WOMEN-181', agency: 'Women Safety Helpline', dialNumber: '181', coverage: 'Pan-India 24x7', responseTargetMin: 10 },
  { code: 'GATIMARG-SOC', agency: 'GatiMarg Central Command & CCTV Desk', dialNumber: '1800-103-4500', coverage: 'Fleet Telemetry & SOS', responseTargetMin: 2 },
];
