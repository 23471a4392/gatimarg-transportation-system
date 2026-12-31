export interface TripDelayRecord {
  tripCode: string;
  delayMinutes: number;
  cause: 'TRAFFIC' | 'WEATHER' | 'BREAKDOWN' | 'CREW_LATE' | 'ON_TIME';
}

export function computeSlaReport(records: TripDelayRecord[]) {
  if (records.length === 0) {
    return {
      totalTrips: 0,
      onTimePct: 100,
      minorDelayCount: 0,
      severeDelayCount: 0,
      averageDelayMinutes: 0,
      grade: 'A' as const,
      byCause: {} as Record<string, number>,
    };
  }

  let onTime = 0;
  let minor = 0;
  let severe = 0;
  let totalDelay = 0;
  const byCause: Record<string, number> = {};

  for (const r of records) {
    totalDelay += Math.max(0, r.delayMinutes);
    byCause[r.cause] = (byCause[r.cause] || 0) + 1;
    if (r.delayMinutes <= 10) onTime += 1;
    else if (r.delayMinutes <= 30) minor += 1;
    else severe += 1;
  }

  const onTimePct = Math.round((onTime / records.length) * 1000) / 10;
  let grade: 'A' | 'B' | 'C' | 'D' = 'A';
  if (onTimePct < 75) grade = 'D';
  else if (onTimePct < 85) grade = 'C';
  else if (onTimePct < 93) grade = 'B';

  return {
    totalTrips: records.length,
    onTimePct,
    minorDelayCount: minor,
    severeDelayCount: severe,
    averageDelayMinutes: Math.round((totalDelay / records.length) * 10) / 10,
    grade,
    byCause,
  };
}
