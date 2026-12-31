export interface RouteStopTiming {
  stopCode: string;
  stopName: string;
  milestoneKm: number;
  arrivalOffsetMinutes: number;
  haltMinutes: number;
}

export interface TimetableSchedule {
  routeCode: string;
  origin: string;
  destination: string;
  totalDistanceKm: number;
  departureTime: string;
  stops: RouteStopTiming[];
}

export function calculateArrivalClock(departureTimeHHMM: string, offsetMinutes: number): string {
  const match = /^(\d{1,2}):(\d{2})$/.exec(departureTimeHHMM.trim());
  if (!match) return departureTimeHHMM;
  const baseMins = Number(match[1]) * 60 + Number(match[2]);
  const total = ((baseMins + Math.round(offsetMinutes)) % 1440 + 1440) % 1440;
  const hh = String(Math.floor(total / 60)).padStart(2, '0');
  const mm = String(total % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function expandScheduleStops(schedule: TimetableSchedule) {
  return schedule.stops.map((stop) => ({
    ...stop,
    arrivalClock: calculateArrivalClock(schedule.departureTime, stop.arrivalOffsetMinutes),
    departureClock: calculateArrivalClock(schedule.departureTime, stop.arrivalOffsetMinutes + stop.haltMinutes),
  }));
}

export const NH65_EXPRESS_TIMETABLE: TimetableSchedule = {
  routeCode: 'NH-65-EXP-01',
  origin: 'Hyderabad MGBS',
  destination: 'Vijayawada PNBS',
  totalDistanceKm: 274,
  departureTime: '21:30',
  stops: [
    { stopCode: 'MGBS', stopName: 'Hyderabad MGBS Platform 4', milestoneKm: 0, arrivalOffsetMinutes: 0, haltMinutes: 0 },
    { stopCode: 'LBNG', stopName: 'LB Nagar Junction', milestoneKm: 14, arrivalOffsetMinutes: 35, haltMinutes: 5 },
    { stopCode: 'SYPT', stopName: 'Suryapet Highway Motel', milestoneKm: 135, arrivalOffsetMinutes: 165, haltMinutes: 20 },
    { stopCode: 'KODD', stopName: 'Kodad Bypass', milestoneKm: 185, arrivalOffsetMinutes: 225, haltMinutes: 5 },
    { stopCode: 'PNBS', stopName: 'Vijayawada PNBS', milestoneKm: 274, arrivalOffsetMinutes: 330, haltMinutes: 0 },
  ],
};
