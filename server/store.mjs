export function createInitialSeedState() {
  return {
    version: 1,
    corridors: [
      { code: 'NH-65-HYD-VJA', origin: 'Hyderabad (MGBS)', destination: 'Vijayawada (PNBS)', distanceKm: 274, tollPlazas: 4 },
      { code: 'NH-44-HYD-BLR', origin: 'Hyderabad (MGBS)', destination: 'Bengaluru (Majestic)', distanceKm: 569, tollPlazas: 8 },
      { code: 'NH-16-VJA-VIZ', origin: 'Vijayawada (PNBS)', destination: 'Visakhapatnam', distanceKm: 350, tollPlazas: 5 },
    ],
    fleet: [
      { busNumber: 'TS 09 UA 7788', model: 'Volvo 9600 Multi-Axle Sleeper', fuelType: 'DIESEL_BS6', capacity: 40, status: 'EN_ROUTE' },
      { busNumber: 'AP 16 TE 5503', model: 'Olectra CX2 Electric Intercity', fuelType: 'ELECTRIC_EV', capacity: 41, status: 'CHARGING' },
      { busNumber: 'TS 08 UB 9900', model: 'BharatBenz AC Seater 53', fuelType: 'DIESEL_BS6', capacity: 53, status: 'AVAILABLE' },
    ],
    trips: [
      { tripCode: 'HYD-VJA-EXP-01', busNumber: 'TS 09 UA 7788', corridor: 'NH-65-HYD-VJA', departure: '21:30', status: 'ON_TIME', occupancy: 36 },
      { tripCode: 'VJA-HYD-DLX-02', busNumber: 'TS 08 UB 9900', corridor: 'NH-65-HYD-VJA', departure: '22:00', status: 'BOARDING', occupancy: 44 },
    ],
    bookings: [
      { pnr: 'PNR-2026-9041', tripCode: 'HYD-VJA-EXP-01', passengerName: 'Suresh Nambiar', seatNumber: 'L-04', fareInr: 1150, status: 'CONFIRMED' },
    ],
    remittances: [],
    incidents: [],
  };
}

export class FleetApiStore {
  constructor(initialState) {
    this.state = initialState ? structuredClone(initialState) : createInitialSeedState();
    this.seq = 1000;
  }

  getCorridors() {
    return this.state.corridors;
  }

  getFleet() {
    return this.state.fleet;
  }

  getTrips() {
    return this.state.trips;
  }

  getBookings() {
    return this.state.bookings;
  }

  addBooking(entry) {
    const record = {
      pnr: `PNR-2026-${++this.seq}`,
      ...entry,
      status: 'CONFIRMED',
      createdAt: new Date().toISOString(),
    };
    this.state.bookings.unshift(record);
    return record;
  }

  getRemittances() {
    return this.state.remittances;
  }

  addRemittance(entry) {
    const record = {
      receiptId: `REM-${++this.seq}`,
      ...entry,
      status: entry.varianceInr === 0 ? 'BALANCED' : 'DISCREPANCY_FLAGGED',
      recordedAt: new Date().toISOString(),
    };
    this.state.remittances.unshift(record);
    return record;
  }

  getIncidents() {
    return this.state.incidents;
  }

  addIncident(entry) {
    const record = {
      incidentId: `INC-${++this.seq}`,
      ...entry,
      status: 'OPEN',
      reportedAt: new Date().toISOString(),
    };
    this.state.incidents.unshift(record);
    return record;
  }

  getStats() {
    return {
      corridors: this.state.corridors.length,
      fleetSize: this.state.fleet.length,
      activeTrips: this.state.trips.length,
      bookingsCount: this.state.bookings.length,
      remittancesCount: this.state.remittances.length,
      openIncidents: this.state.incidents.filter((i) => i.status === 'OPEN').length,
      totalBookingRevenueInr: this.state.bookings.reduce((acc, b) => acc + Number(b.fareInr || 0), 0),
    };
  }

  exportSnapshot() {
    return {
      exportedAt: new Date().toISOString(),
      version: this.state.version,
      snapshot: structuredClone(this.state),
    };
  }

  restoreSnapshot(snapshot) {
    if (!snapshot || typeof snapshot !== 'object' || !Array.isArray(snapshot.fleet) || !Array.isArray(snapshot.trips)) {
      throw new Error('Invalid backup snapshot format');
    }
    this.state = structuredClone(snapshot);
    return this.getStats();
  }
}
