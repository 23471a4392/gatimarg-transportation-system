export type CrewRole = 'driver' | 'conductor';

export interface CrewMemberProfile {
  id: string;
  name: string;
  role: CrewRole;
  depotCode: string;
  licensedCorridors: string[];
  hoursWorkedThisWeek: number;
  lastShiftEndedHour: number;
  restDayAssigned: boolean;
  nightDutiesCount: number;
  availableForStandby: boolean;
}

export interface DutySlotRequirement {
  slotId: string;
  corridorCode: string;
  startHour: number;
  durationHours: number;
  isNightDuty: boolean;
  requiredRole: CrewRole;
  priority: 'standard' | 'express' | 'vip';
}

export interface RosterAssignment {
  slotId: string;
  crewId: string | null;
  crewName: string;
  corridorCode: string;
  requiredRole: CrewRole;
  durationHours: number;
  complianceStatus: 'compliant' | 'warning' | 'unassigned';
  violations: string[];
}

export interface RosterOptimizationResult {
  assignments: RosterAssignment[];
  assignedCount: number;
  unassignedCount: number;
  violationCount: number;
  fairnessScore: number;
  utilizationPercent: number;
}

export const MTWA_MAX_WEEKLY_HOURS = 48;
export const MTWA_MAX_CONTINUOUS_DUTY_HOURS = 8;
export const MTWA_MIN_REST_HOURS_BETWEEN_SHIFTS = 10;
export const MTWA_MAX_NIGHT_DUTIES_PER_WEEK = 3;

export const SAMPLE_CREW_POOL: CrewMemberProfile[] = [
  {
    id: 'DRV-101',
    name: 'K. Venkatesh',
    role: 'driver',
    depotCode: 'HYD-MGBS',
    licensedCorridors: ['HYD-VJA', 'HYD-BLR', 'HYD-MUM'],
    hoursWorkedThisWeek: 24,
    lastShiftEndedHour: -14,
    restDayAssigned: false,
    nightDutiesCount: 1,
    availableForStandby: true,
  },
  {
    id: 'DRV-102',
    name: 'M. Srinivas',
    role: 'driver',
    depotCode: 'HYD-MGBS',
    licensedCorridors: ['HYD-VJA', 'VJA-VSP'],
    hoursWorkedThisWeek: 36,
    lastShiftEndedHour: -12,
    restDayAssigned: false,
    nightDutiesCount: 2,
    availableForStandby: true,
  },
  {
    id: 'DRV-103',
    name: 'R. Farooq',
    role: 'driver',
    depotCode: 'HYD-MGBS',
    licensedCorridors: ['HYD-BLR', 'BLR-CHN', 'HYD-MUM'],
    hoursWorkedThisWeek: 44,
    lastShiftEndedHour: -6,
    restDayAssigned: false,
    nightDutiesCount: 3,
    availableForStandby: false,
  },
  {
    id: 'DRV-104',
    name: 'S. Naresh',
    role: 'driver',
    depotCode: 'HYD-MGBS',
    licensedCorridors: ['HYD-VJA', 'HYD-BLR', 'BLR-CHN'],
    hoursWorkedThisWeek: 18,
    lastShiftEndedHour: -18,
    restDayAssigned: false,
    nightDutiesCount: 0,
    availableForStandby: true,
  },
  {
    id: 'CND-201',
    name: 'P. Kavitha',
    role: 'conductor',
    depotCode: 'HYD-MGBS',
    licensedCorridors: ['HYD-VJA', 'HYD-BLR', 'BLR-CHN'],
    hoursWorkedThisWeek: 22,
    lastShiftEndedHour: -16,
    restDayAssigned: false,
    nightDutiesCount: 1,
    availableForStandby: true,
  },
  {
    id: 'CND-202',
    name: 'T. Ramesh',
    role: 'conductor',
    depotCode: 'HYD-MGBS',
    licensedCorridors: ['HYD-VJA', 'HYD-MUM', 'VJA-VSP'],
    hoursWorkedThisWeek: 30,
    lastShiftEndedHour: -11,
    restDayAssigned: false,
    nightDutiesCount: 1,
    availableForStandby: true,
  },
];

export const SAMPLE_DUTY_SLOTS: DutySlotRequirement[] = [
  {
    slotId: 'SL-01',
    corridorCode: 'HYD-VJA',
    startHour: 6,
    durationHours: 6.5,
    isNightDuty: false,
    requiredRole: 'driver',
    priority: 'vip',
  },
  {
    slotId: 'SL-02',
    corridorCode: 'HYD-BLR',
    startHour: 8,
    durationHours: 8,
    isNightDuty: false,
    requiredRole: 'driver',
    priority: 'express',
  },
  {
    slotId: 'SL-03',
    corridorCode: 'HYD-MUM',
    startHour: 21,
    durationHours: 8.5,
    isNightDuty: true,
    requiredRole: 'driver',
    priority: 'express',
  },
  {
    slotId: 'SL-04',
    corridorCode: 'HYD-VJA',
    startHour: 6,
    durationHours: 6.5,
    isNightDuty: false,
    requiredRole: 'conductor',
    priority: 'standard',
  },
  {
    slotId: 'SL-05',
    corridorCode: 'HYD-BLR',
    startHour: 22,
    durationHours: 7.5,
    isNightDuty: true,
    requiredRole: 'conductor',
    priority: 'vip',
  },
];

export function evaluateCrewSlotEligibility(
  crew: CrewMemberProfile,
  slot: DutySlotRequirement
): string[] {
  const violations: string[] = [];

  if (crew.role !== slot.requiredRole) {
    violations.push(`Role mismatch: expected ${slot.requiredRole}`);
  }
  if (crew.restDayAssigned) {
    violations.push('Scheduled on mandatory weekly rest day');
  }
  if (!crew.licensedCorridors.includes(slot.corridorCode)) {
    violations.push(`Not route-certified for ${slot.corridorCode}`);
  }
  if (crew.hoursWorkedThisWeek + slot.durationHours > MTWA_MAX_WEEKLY_HOURS) {
    violations.push(`Exceeds ${MTWA_MAX_WEEKLY_HOURS}h weekly MTWA limit`);
  }
  const restGap = slot.startHour - crew.lastShiftEndedHour;
  if (restGap < MTWA_MIN_REST_HOURS_BETWEEN_SHIFTS) {
    violations.push(`Rest gap ${restGap}h is below ${MTWA_MIN_REST_HOURS_BETWEEN_SHIFTS}h minimum`);
  }
  if (slot.isNightDuty && crew.nightDutiesCount >= MTWA_MAX_NIGHT_DUTIES_PER_WEEK) {
    violations.push(`Night duty cap (${MTWA_MAX_NIGHT_DUTIES_PER_WEEK}/wk) reached`);
  }
  if (slot.durationHours > MTWA_MAX_CONTINUOUS_DUTY_HOURS) {
    violations.push(`Continuous duty ${slot.durationHours}h requires mid-route relief check`);
  }

  return violations;
}

export function computeCrewFairnessScore(hoursList: number[]): number {
  if (hoursList.length <= 1) return 100;
  const mean = hoursList.reduce((acc, h) => acc + h, 0) / hoursList.length;
  if (mean === 0) return 100;
  const variance = hoursList.reduce((acc, h) => acc + (h - mean) ** 2, 0) / hoursList.length;
  const stdDev = Math.sqrt(variance);
  const cv = stdDev / mean;
  return Math.max(0, Math.min(100, Math.round(100 - cv * 100)));
}

export function generateBalancedRoster(
  crewPool: CrewMemberProfile[],
  slots: DutySlotRequirement[]
): RosterOptimizationResult {
  const workingCrew = crewPool.map((c) => ({ ...c }));
  const priorityWeight: Record<DutySlotRequirement['priority'], number> = {
    vip: 3,
    express: 2,
    standard: 1,
  };
  const orderedSlots = [...slots].sort((a, b) => priorityWeight[b.priority] - priorityWeight[a.priority]);
  const assignments: RosterAssignment[] = [];
  let assignedCount = 0;
  let unassignedCount = 0;
  let violationCount = 0;

  for (const slot of orderedSlots) {
    const candidates = workingCrew
      .filter((c) => c.role === slot.requiredRole && c.licensedCorridors.includes(slot.corridorCode))
      .map((crew) => ({ crew, violations: evaluateCrewSlotEligibility(crew, slot) }))
      .sort((a, b) => {
        if (a.violations.length !== b.violations.length) {
          return a.violations.length - b.violations.length;
        }
        return a.crew.hoursWorkedThisWeek - b.crew.hoursWorkedThisWeek;
      });

    if (candidates.length === 0) {
      assignments.push({
        slotId: slot.slotId,
        crewId: null,
        crewName: 'Unassigned',
        corridorCode: slot.corridorCode,
        requiredRole: slot.requiredRole,
        durationHours: slot.durationHours,
        complianceStatus: 'unassigned',
        violations: ['No route-certified crew available'],
      });
      unassignedCount += 1;
      violationCount += 1;
      continue;
    }

    const best = candidates[0];
    const hasHardBlock = best.violations.some(
      (v) => v.includes('weekly MTWA') || v.includes('mandatory weekly rest') || v.includes('Rest gap')
    );
    assignments.push({
      slotId: slot.slotId,
      crewId: best.crew.id,
      crewName: best.crew.name,
      corridorCode: slot.corridorCode,
      requiredRole: slot.requiredRole,
      durationHours: slot.durationHours,
      complianceStatus: hasHardBlock || best.violations.length > 0 ? 'warning' : 'compliant',
      violations: best.violations,
    });
    violationCount += best.violations.length;

    best.crew.hoursWorkedThisWeek += slot.durationHours;
    best.crew.lastShiftEndedHour = slot.startHour + slot.durationHours;
    if (slot.isNightDuty) {
      best.crew.nightDutiesCount += 1;
    }
    assignedCount += 1;
  }

  const capacityHours = Math.max(workingCrew.length * MTWA_MAX_WEEKLY_HOURS, 1);
  const fairnessScore = computeCrewFairnessScore(workingCrew.map((c) => c.hoursWorkedThisWeek));
  const totalPoolHours = workingCrew.reduce((acc, c) => acc + c.hoursWorkedThisWeek, 0);
  const utilizationPercent = Math.min(100, Math.round((totalPoolHours / capacityHours) * 100));

  return {
    assignments,
    assignedCount,
    unassignedCount,
    violationCount,
    fairnessScore,
    utilizationPercent,
  };
}
