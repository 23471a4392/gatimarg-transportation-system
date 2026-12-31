export interface BoardingPassData {
  pnr: string;
  passengerName: string;
  tripCode: string;
  busNumber: string;
  origin: string;
  destination: string;
  seatNumber: string;
  departureClock: string;
  reportingClock: string;
  boardingPoint: string;
  fareInr: number;
  gstInr: number;
  totalInr: number;
  journeyDate: string;
}

export function buildBoardingPassVerificationToken(data: BoardingPassData): string {
  const payload = `${data.pnr}|${data.tripCode}|${data.seatNumber}|${data.journeyDate}|${data.totalInr}`;
  let h1 = 0x811c9dc5;
  for (let i = 0; i < payload.length; i++) {
    h1 ^= payload.charCodeAt(i);
    h1 = Math.imul(h1, 0x01000193);
  }
  return `GM-BP-${(h1 >>> 0).toString(16).toUpperCase().padStart(8, '0')}`;
}

export function renderPrintableBoardingPassText(data: BoardingPassData): string {
  const token = buildBoardingPassVerificationToken(data);
  return [
    '================================================',
    '  GATIMARG INTERCITY TRANSIT — E-BOARDING PASS  ',
    '================================================',
    `PNR Number      : ${data.pnr}`,
    `Verify Token    : ${token}`,
    `Passenger       : ${data.passengerName}`,
    `Journey Date    : ${data.journeyDate}`,
    `Service / Bus   : ${data.tripCode} (${data.busNumber})`,
    `Corridor        : ${data.origin} -> ${data.destination}`,
    `Boarding Point  : ${data.boardingPoint}`,
    `Reporting Time  : ${data.reportingClock}`,
    `Departure Time  : ${data.departureClock}`,
    `Allocated Seat  : ${data.seatNumber}`,
    '------------------------------------------------',
    `Base Fare       : INR ${data.fareInr.toFixed(2)}`,
    `GST (5% SAC9964): INR ${data.gstInr.toFixed(2)}`,
    `Grand Total     : INR ${data.totalInr.toFixed(2)}`,
    '------------------------------------------------',
    'Carry a valid Govt ID proof during boarding.',
    '24x7 Command Helpline: 1800-103-4500 | SOS: 112',
    '================================================',
  ].join('\n');
}

export interface ShiftHandoverChecklistItem {
  id: string;
  department: 'DRIVER' | 'CONDUCTOR' | 'WORKSHOP' | 'SECURITY';
  checkLabel: string;
  mandatory: boolean;
  verified: boolean;
}

export function createDefaultShiftHandoverChecklist(): ShiftHandoverChecklistItem[] {
  return [
    { id: 'CHK-01', department: 'DRIVER', checkLabel: 'Breathalyzer BAC 0.00% certificate verified', mandatory: true, verified: false },
    { id: 'CHK-02', department: 'DRIVER', checkLabel: 'Headlights, indicators, wipers, and horn operational', mandatory: true, verified: false },
    { id: 'CHK-03', department: 'DRIVER', checkLabel: 'AIS-140 GPS lock and panic button heartbeat confirmed', mandatory: true, verified: false },
    { id: 'CHK-04', department: 'DRIVER', checkLabel: 'Brake air pressure >= 8.0 bar and retarder active', mandatory: true, verified: false },
    { id: 'CHK-05', department: 'DRIVER', checkLabel: 'Wheel nut fluorescent checkpoint indicators aligned', mandatory: true, verified: false },
    { id: 'CHK-06', department: 'CONDUCTOR', checkLabel: 'ETM battery >= 90% with spare thermal paper roll', mandatory: true, verified: false },
    { id: 'CHK-07', department: 'CONDUCTOR', checkLabel: 'Change float box counted and sealed', mandatory: true, verified: false },
    { id: 'CHK-08', department: 'CONDUCTOR', checkLabel: 'Passenger manifest synced for offline boarding', mandatory: true, verified: false },
    { id: 'CHK-09', department: 'WORKSHOP', checkLabel: 'Engine oil, coolant, and AdBlue levels within spec', mandatory: true, verified: false },
    { id: 'CHK-10', department: 'WORKSHOP', checkLabel: 'Spare tyre pressure and jack toolkit secured', mandatory: true, verified: false },
    { id: 'CHK-11', department: 'SECURITY', checkLabel: '4-channel CCTV DVR recording and SD card free >= 30%', mandatory: true, verified: false },
    { id: 'CHK-12', department: 'SECURITY', checkLabel: 'Fire extinguisher seal intact and expiry valid', mandatory: true, verified: false },
    { id: 'CHK-13', department: 'SECURITY', checkLabel: 'Emergency exit hammers placed at all window bays', mandatory: true, verified: false },
    { id: 'CHK-14', department: 'SECURITY', checkLabel: 'Belly-hold RFID security seals logged against manifest', mandatory: false, verified: false },
  ];
}

export function evaluateHandoverReadiness(items: ShiftHandoverChecklistItem[]): {
  readyForDispatch: boolean;
  totalChecks: number;
  verifiedCount: number;
  pendingMandatoryCount: number;
  completionPct: number;
} {
  const totalChecks = items.length;
  const verifiedCount = items.filter((i) => i.verified).length;
  const pendingMandatoryCount = items.filter((i) => i.mandatory && !i.verified).length;
  const completionPct = totalChecks > 0 ? Math.round((verifiedCount / totalChecks) * 100) : 0;
  return {
    readyForDispatch: pendingMandatoryCount === 0,
    totalChecks,
    verifiedCount,
    pendingMandatoryCount,
    completionPct,
  };
}
