export type DisruptionCategory =
  | 'monsoon_flood'
  | 'highway_closure'
  | 'festival_gridlock'
  | 'cng_outage'
  | 'civic_bandh'
  | 'dense_fog'
  | 'vehicle_pileup';

export type DisruptionSeverity = 'low' | 'moderate' | 'high' | 'critical';

export interface DetourOption {
  id: string;
  corridorCode: string;
  viaPoints: string[];
  extraDistanceKm: number;
  extraMinutes: number;
  tollDeltaInr: number;
  heavyCoachAllowed: boolean;
  maxAxleWeightTons: number;
  surfaceCondition: 'paved' | 'patched' | 'restricted';
}

export interface DisruptionIncident {
  id: string;
  corridorCode: string;
  highwayRef: string;
  category: DisruptionCategory;
  severity: DisruptionSeverity;
  headline: string;
  affectedKmMarker: string;
  startedAtIso: string;
  expectedClearMinutes: number;
  affectedTripsCount: number;
  activeDetourId: string | null;
  status: 'active' | 'monitoring' | 'cleared';
  reportedBy: string;
}

export interface EscalationContact {
  tier: 1 | 2 | 3;
  role: string;
  slaMinutes: number;
  channel: string;
  autoNotifySeverity: DisruptionSeverity[];
}

export interface DisruptionImpactSummary {
  incidentId: string;
  corridorCode: string;
  estimatedDelayMinutes: number;
  extraFuelLitresPerBus: number;
  extraFuelCostInrTotal: number;
  tollImpactInrTotal: number;
  totalEstimatedCostInr: number;
  rescueCoachRequired: boolean;
  refundExposureBand: 'none' | 'partial_10' | 'partial_25' | 'full_option';
  recommendedActions: string[];
  escalationTier: 1 | 2 | 3;
}

export interface AdvisoryTemplateBundle {
  en: string;
  te: string;
  hi: string;
}

export const CORRIDOR_DETOUR_CATALOG: DetourOption[] = [
  {
    id: 'DET-HYD-VJA-01',
    corridorCode: 'HYD-VJA',
    viaPoints: ['Narketpally', 'Nalgonda', 'Miryalaguda', 'Kodad'],
    extraDistanceKm: 34,
    extraMinutes: 48,
    tollDeltaInr: 165,
    heavyCoachAllowed: true,
    maxAxleWeightTons: 18,
    surfaceCondition: 'paved',
  },
  {
    id: 'DET-HYD-VJA-02',
    corridorCode: 'HYD-VJA',
    viaPoints: ['Bhongir', 'Jangaon', 'Khammam', 'Nandigama'],
    extraDistanceKm: 62,
    extraMinutes: 85,
    tollDeltaInr: 290,
    heavyCoachAllowed: true,
    maxAxleWeightTons: 16,
    surfaceCondition: 'patched',
  },
  {
    id: 'DET-HYD-BLR-01',
    corridorCode: 'HYD-BLR',
    viaPoints: ['Shadnagar', 'Mahabubnagar', 'Raichur', 'Anantapur'],
    extraDistanceKm: 49,
    extraMinutes: 64,
    tollDeltaInr: 210,
    heavyCoachAllowed: true,
    maxAxleWeightTons: 18,
    surfaceCondition: 'paved',
  },
  {
    id: 'DET-BLR-CHN-01',
    corridorCode: 'BLR-CHN',
    viaPoints: ['Kolar', 'Chittoor', 'Ranipet', 'Sriperumbudur'],
    extraDistanceKm: 28,
    extraMinutes: 42,
    tollDeltaInr: 140,
    heavyCoachAllowed: true,
    maxAxleWeightTons: 18,
    surfaceCondition: 'paved',
  },
  {
    id: 'DET-HYD-MUM-01',
    corridorCode: 'HYD-MUM',
    viaPoints: ['Zaheerabad', 'Bidar', 'Latur', 'Solapur'],
    extraDistanceKm: 56,
    extraMinutes: 74,
    tollDeltaInr: 245,
    heavyCoachAllowed: true,
    maxAxleWeightTons: 16,
    surfaceCondition: 'patched',
  },
  {
    id: 'DET-VJA-VSP-01',
    corridorCode: 'VJA-VSP',
    viaPoints: ['Eluru', 'Bhimavaram', 'Rajahmundry Bypass', 'Tuni'],
    extraDistanceKm: 41,
    extraMinutes: 58,
    tollDeltaInr: 180,
    heavyCoachAllowed: false,
    maxAxleWeightTons: 12,
    surfaceCondition: 'restricted',
  },
];

export const DISRUPTION_ESCALATION_MATRIX: EscalationContact[] = [
  {
    tier: 1,
    role: 'Corridor Traffic Controller',
    slaMinutes: 10,
    channel: 'VHF + Operations Desk Alert',
    autoNotifySeverity: ['low', 'moderate', 'high', 'critical'],
  },
  {
    tier: 2,
    role: 'Regional Depot Manager & Relief Desk',
    slaMinutes: 20,
    channel: 'SMS + Control Room Bridge',
    autoNotifySeverity: ['moderate', 'high', 'critical'],
  },
  {
    tier: 3,
    role: 'Chief Operations Officer & Safety Officer',
    slaMinutes: 35,
    channel: 'Executive Escalation Pager + Email',
    autoNotifySeverity: ['high', 'critical'],
  },
];

export const INITIAL_DISRUPTION_INCIDENTS: DisruptionIncident[] = [
  {
    id: 'INC-2026-041',
    corridorCode: 'HYD-VJA',
    highwayRef: 'NH-65',
    category: 'monsoon_flood',
    severity: 'high',
    headline: 'Underpass waterlogging near Choutuppal toll approach',
    affectedKmMarker: 'KM 52 - KM 58',
    startedAtIso: '2026-09-02T05:20:00.000Z',
    expectedClearMinutes: 95,
    affectedTripsCount: 7,
    activeDetourId: 'DET-HYD-VJA-01',
    status: 'active',
    reportedBy: 'Shift Controller Rao',
  },
  {
    id: 'INC-2026-042',
    corridorCode: 'BLR-CHN',
    highwayRef: 'NH-44',
    category: 'festival_gridlock',
    severity: 'moderate',
    headline: 'Heavy outbound queue at Hosur border plaza',
    affectedKmMarker: 'KM 38 - KM 46',
    startedAtIso: '2026-09-02T06:05:00.000Z',
    expectedClearMinutes: 50,
    affectedTripsCount: 5,
    activeDetourId: null,
    status: 'monitoring',
    reportedBy: 'Dispatch Desk BLR-2',
  },
  {
    id: 'INC-2026-043',
    corridorCode: 'HYD-MUM',
    highwayRef: 'NH-65',
    category: 'cng_outage',
    severity: 'low',
    headline: 'Compressor trip at Zaheerabad depot mother station',
    affectedKmMarker: 'KM 104',
    startedAtIso: '2026-09-02T04:40:00.000Z',
    expectedClearMinutes: 40,
    affectedTripsCount: 2,
    activeDetourId: null,
    status: 'active',
    reportedBy: 'Fuel Supervisor Prasad',
  },
];

const SEVERITY_BASE_BUFFER: Record<DisruptionSeverity, number> = {
  low: 15,
  moderate: 30,
  high: 55,
  critical: 90,
};

const CATEGORY_PLAYBOOK_ACTIONS: Record<DisruptionCategory, string[]> = {
  monsoon_flood: [
    'Verify water depth below 250 mm before clearing any coach',
    'Route coaches onto elevated bypass detour where heavy axles are allowed',
    'Enable windshield defogger and speed governor cap at 60 km/h',
  ],
  highway_closure: [
    'Confirm official NHAI reopening ETA before holding departing trips',
    'Activate pre-approved detour corridor and push revised ETA via SMS',
    'Pre-position relief water and snacks at holding lay-by',
  ],
  festival_gridlock: [
    'Switch FASTag lane tracking to manual backup voucher mode if queue exceeds 2 km',
    'Stagger departure headways by 15 minutes from origin hub',
    'Update platform LED signage with revised boarding slots',
  ],
  cng_outage: [
    'Shift affected trips to secondary refuelling cascade station',
    'Restrict non-revenue deadhead movement until pressure stabilizes',
    'Flag standby diesel/EV coach for priority peak departure',
  ],
  civic_bandh: [
    'Hold trips inside secured depot boundary until police escort clearance',
    'Issue fee-free reschedule option to booked passengers',
    'Escalate to Tier 3 operations and state control room',
  ],
  dense_fog: [
    'Enforce convoy spacing of 100 m and mandatory hazard lighting',
    'Cap cruising speed at 45 km/h on highway blackspots',
    'Postpone non-essential night repositioning trips',
  ],
  vehicle_pileup: [
    'Dispatch breakdown recovery van and medical liaison immediately',
    'Divert following coaches 10 km prior to incident marker',
    'Log official police clearance reference before resuming corridor',
  ],
};

export function getDetoursForCorridor(corridorCode: string, requireHeavyCoach = true): DetourOption[] {
  return CORRIDOR_DETOUR_CATALOG.filter(
    (d) => d.corridorCode === corridorCode && (!requireHeavyCoach || d.heavyCoachAllowed)
  );
}

export function resolveEscalationTier(severity: DisruptionSeverity, affectedTripsCount: number): 1 | 2 | 3 {
  if (severity === 'critical' || affectedTripsCount >= 10) return 3;
  if (severity === 'high' || affectedTripsCount >= 5) return 2;
  return 1;
}

export function evaluateDisruptionImpact(
  incident: DisruptionIncident,
  dieselPriceInr = 96.5,
  fleetKmPerLitre = 4.2
): DisruptionImpactSummary {
  const detour = incident.activeDetourId
    ? CORRIDOR_DETOUR_CATALOG.find((d) => d.id === incident.activeDetourId) ?? null
    : null;
  const severityBuffer = SEVERITY_BASE_BUFFER[incident.severity];
  const estimatedDelayMinutes = detour
    ? Math.max(detour.extraMinutes, Math.round(incident.expectedClearMinutes * 0.45)) + Math.round(severityBuffer * 0.4)
    : incident.expectedClearMinutes + severityBuffer;

  const extraKm = detour ? detour.extraDistanceKm : Math.round(estimatedDelayMinutes * 0.12);
  const extraFuelLitresPerBus = Number((extraKm / Math.max(fleetKmPerLitre, 1)).toFixed(2));
  const extraFuelCostPerBus = extraFuelLitresPerBus * dieselPriceInr;
  const extraFuelCostInrTotal = Math.round(extraFuelCostPerBus * Math.max(incident.affectedTripsCount, 1));
  const tollImpactInrTotal = detour ? detour.tollDeltaInr * Math.max(incident.affectedTripsCount, 1) : 0;
  const totalEstimatedCostInr = extraFuelCostInrTotal + tollImpactInrTotal;

  let refundExposureBand: DisruptionImpactSummary['refundExposureBand'] = 'none';
  if (estimatedDelayMinutes >= 180) refundExposureBand = 'full_option';
  else if (estimatedDelayMinutes >= 90) refundExposureBand = 'partial_25';
  else if (estimatedDelayMinutes >= 45) refundExposureBand = 'partial_10';

  const rescueCoachRequired =
    incident.severity === 'critical' ||
    (incident.category === 'vehicle_pileup' && incident.affectedTripsCount >= 2) ||
    (incident.category === 'monsoon_flood' && incident.expectedClearMinutes >= 120);

  const recommendedActions = [...CATEGORY_PLAYBOOK_ACTIONS[incident.category]];
  if (detour) {
    recommendedActions.push(`Apply detour ${detour.id} via ${detour.viaPoints.join(' -> ')} (+${detour.extraDistanceKm} km)`);
  }
  if (rescueCoachRequired) {
    recommendedActions.push('Stage standby rescue coach at nearest upstream depot hub');
  }

  return {
    incidentId: incident.id,
    corridorCode: incident.corridorCode,
    estimatedDelayMinutes,
    extraFuelLitresPerBus,
    extraFuelCostInrTotal,
    tollImpactInrTotal,
    totalEstimatedCostInr,
    rescueCoachRequired,
    refundExposureBand,
    recommendedActions,
    escalationTier: resolveEscalationTier(incident.severity, incident.affectedTripsCount),
  };
}

export function buildPassengerAdvisoryBundle(
  incident: DisruptionIncident,
  delayMinutes: number
): AdvisoryTemplateBundle {
  const safeDelay = Math.max(0, Math.round(delayMinutes));
  const detour = incident.activeDetourId
    ? CORRIDOR_DETOUR_CATALOG.find((d) => d.id === incident.activeDetourId)
    : undefined;
  const routeNoteEn = detour ? ` Services are diverting via ${detour.viaPoints.join(', ')}.` : '';
  const routeNoteTe = detour ? ` బస్సులు ${detour.viaPoints.join(', ')} మీదుగా మళ్లించబడుతున్నాయి.` : '';
  const routeNoteHi = detour ? ` बसें ${detour.viaPoints.join(', ')} मार्ग से चलाई जा रही हैं।` : '';

  return {
    en: `GatiMarg Alert [${incident.corridorCode}]: ${incident.headline} on ${incident.highwayRef}. Expected delay: ~${safeDelay} mins.${routeNoteEn} Live status is available on your e-boarding pass link.`,
    te: `గతిమార్గ్ హెచ్చరిక [${incident.corridorCode}]: ${incident.highwayRef} పై అంతరాయం కారణంగా సుమారు ${safeDelay} నిమిషాల ఆలస్యం.${routeNoteTe} తాజా వివరాల కోసం మీ ఇ-బోర్డింగ్ పాస్ చూడండి.`,
    hi: `गतिमार्ग सूचना [${incident.corridorCode}]: ${incident.highwayRef} पर व्यवधान के कारण लगभग ${safeDelay} मिनट की देरी संभावित है।${routeNoteHi} ताजा स्थिति के लिए अपना ई-बोर्डिंग पास देखें।`,
  };
}

export function createDisruptionIncident(
  existing: DisruptionIncident[],
  input: Omit<DisruptionIncident, 'id' | 'status' | 'startedAtIso'>
): DisruptionIncident {
  const trimmedHeadline = input.headline.trim();
  if (!trimmedHeadline) {
    throw new Error('Disruption headline is required');
  }
  const nextSeq = existing.length + 41;
  return {
    ...input,
    id: `INC-2026-${String(nextSeq).padStart(3, '0')}`,
    headline: trimmedHeadline,
    expectedClearMinutes: Math.max(5, Math.round(input.expectedClearMinutes)),
    affectedTripsCount: Math.max(1, Math.round(input.affectedTripsCount)),
    status: 'active',
    startedAtIso: new Date().toISOString(),
  };
}

export function summarizeNetworkDisruptions(incidents: DisruptionIncident[]): {
  activeCount: number;
  criticalCount: number;
  totalAffectedTrips: number;
  estimatedTotalCostInr: number;
} {
  let activeCount = 0;
  let criticalCount = 0;
  let totalAffectedTrips = 0;
  let estimatedTotalCostInr = 0;

  for (const inc of incidents) {
    if (inc.status === 'cleared') continue;
    activeCount += 1;
    if (inc.severity === 'critical' || inc.severity === 'high') criticalCount += 1;
    totalAffectedTrips += inc.affectedTripsCount;
    estimatedTotalCostInr += evaluateDisruptionImpact(inc).totalEstimatedCostInr;
  }

  return {
    activeCount,
    criticalCount,
    totalAffectedTrips,
    estimatedTotalCostInr,
  };
}
