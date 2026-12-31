import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { Bus, Route, Trip, User, BusType, BusStatus } from '../../types';
import { formatCurrency, formatActualDateTime, getTodayDateString } from '../../utils/formatters';
import { SparePartsInventoryManager } from '../inventory/SparePartsInventoryManager';
import {
  Bus as BusIcon,
  MapPin,
  Calendar,
  Wrench,
  UserCheck,
  Plus,
  ShieldCheck,
  AlertTriangle,
  Clock,
  DollarSign,
  CheckCircle2,
  FileCheck,
  Package,
} from 'lucide-react';

export const OperatorDashboard: React.FC = () => {
  const { buses, routes, trips, users, leaveRequests, store } = useStore();
  const today = getTodayDateString();

  const [activeTab, setActiveTab] = useState<'fleet' | 'maintenance' | 'spares_inventory' | 'schedule' | 'routes'>('fleet');

  // Add Bus Modal State
  const [showAddBusModal, setShowAddBusModal] = useState(false);
  const [busNumber, setBusNumber] = useState('');
  const [regNumber, setRegNumber] = useState('');
  const [busType, setBusType] = useState<BusType>('Volvo 9600 Multi-Axle AC Sleeper');
  const [capacity, setCapacity] = useState(36);
  const [layoutType, setLayoutType] = useState<'sleeper_2x1' | 'seater_2x2'>('sleeper_2x1');

  // Create Schedule Modal State
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [schedBusId, setSchedBusId] = useState(buses[0]?.id || '');
  const [schedRouteId, setSchedRouteId] = useState(routes[0]?.id || '');
  const [schedDate, setSchedDate] = useState(today);
  const [schedDepTime, setSchedDepTime] = useState('10:30 PM');
  const [schedArrTime, setSchedArrTime] = useState('04:00 AM');
  const [schedBaseFare, setSchedBaseFare] = useState(850);
  const [schedDriverId, setSchedDriverId] = useState('');
  const [schedConductorId, setSchedConductorId] = useState('');

  const drivers = users.filter((u) => u.role === 'driver');
  const conductors = users.filter((u) => u.role === 'conductor');

  const handleCreateBus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!busNumber.trim() || !regNumber.trim()) {
      alert('Please fill all bus registration fields');
      return;
    }

    const res = store.addBus({
      busNumber: busNumber.trim().toUpperCase(),
      registrationNumber: regNumber.trim().toUpperCase(),
      busType,
      operatorId: 'op-garuda',
      operatorName: 'Garuda Transways Fleet',
      capacity,
      layoutType,
      status: 'active',
      amenities: ['WiFi', 'Charging Ports', 'Sanitized Linen', 'Water Bottle', 'GPS Telemetry'],
      maintenance: {
        lastServiceDate: today,
        nextServiceDue: '2026-11-15',
        engineHealth: 'Excellent',
        tyreCondition: 'Good',
        insuranceExpiry: '2027-08-30',
        fitnessCertExpiry: '2027-09-15',
        pucExpiry: '2027-02-28',
        isAvailableForBooking: true,
        notes: 'Pre-delivery inspection passed with zero non-conformances.',
      },
    });

    if (res.success) {
      setShowAddBusModal(false);
      setBusNumber('');
      setRegNumber('');
      alert(`Bus ${res.bus?.busNumber} added to active fleet inventory!`);
    }
  };

  const handleToggleBusMaintenance = (busId: string, currentStatus: BusStatus) => {
    const newStatus: BusStatus = currentStatus === 'active' ? 'maintenance' : 'active';
    const isAvailable = newStatus === 'active';
    store.updateBusStatus(busId, newStatus, isAvailable);
    alert(`Bus status changed to ${newStatus.toUpperCase()}. (Available for booking: ${isAvailable ? 'YES' : 'NO'})`);
  };

  const handleCreateTripSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!schedDriverId || !schedConductorId) {
      alert('Driver and Conductor assignments are mandatory.');
      return;
    }

    const res = store.createSchedule({
      busId: schedBusId,
      routeId: schedRouteId,
      travelDate: schedDate,
      departureTime: schedDepTime,
      arrivalTime: schedArrTime,
      baseFare: schedBaseFare,
      driverId: schedDriverId,
      conductorId: schedConductorId,
    });

    if (res.success) {
      setShowScheduleModal(false);
      alert(`Trip Schedule ${res.trip?.tripCode} created! Driver & conductor notified.`);
    } else {
      alert(res.error || 'Failed to create schedule');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 text-ivory-100">
      
      {/* Top Banner */}
      <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest font-semibold">
            FLEET ASSETS & SCHEDULING DISPATCH
          </span>
          <h1 className="text-2xl font-black tracking-tight text-ivory-100 mt-0.5">
            Fleet Operator Workbench
          </h1>
          <p className="text-xs text-charcoal-400">
            Bus Registry, Compliance Certifications, Route Timetables & Validated Crew Allocations
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-charcoal-950 p-1.5 rounded-xl border border-charcoal-800 text-xs font-bold">
          {[
            { id: 'fleet', label: `Buses (${buses.length})` },
            { id: 'maintenance', label: 'Compliance & Fitness' },
            { id: 'spares_inventory', label: 'Depot Spares ERP' },
            { id: 'schedule', label: 'Create Schedule' },
            { id: 'routes', label: `Routes (${routes.length})` },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`px-3.5 py-1.5 rounded-lg transition ${
                activeTab === t.id
                  ? 'bg-burgundy-800 text-ivory-100 shadow-md'
                  : 'text-charcoal-400 hover:text-ivory-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: FLEET INVENTORY */}
      {activeTab === 'fleet' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-charcoal-400">
              Active Commercial Bus Registry &bull; Total Assets: {buses.length}
            </span>
            <button
              type="button"
              onClick={() => setShowAddBusModal(true)}
              className="px-4 py-2 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 text-xs font-bold transition flex items-center space-x-1.5 shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Bus to Fleet</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {buses.map((bus) => (
              <div
                key={bus.id}
                className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-lg space-y-3"
              >
                <div className="flex items-center justify-between border-b border-charcoal-800 pb-2">
                  <div>
                    <span className="font-bold text-gold-400 font-mono text-base">{bus.busNumber}</span>
                    <span className="text-[10px] text-charcoal-400 font-mono ml-2">[{bus.registrationNumber}]</span>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase font-mono ${
                    bus.status === 'active'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : bus.status === 'maintenance'
                      ? 'bg-amber-950 text-amber-300 border border-amber-800'
                      : 'bg-burgundy-950 text-burgundy-400 border border-burgundy-800'
                  }`}>
                    {bus.status}
                  </span>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="font-semibold text-ivory-100">{bus.busType}</div>
                  <div className="text-charcoal-400">
                    Capacity: <strong className="text-ivory-200 font-mono">{bus.capacity} Berths/Seats</strong> &bull; Layout: {bus.layoutType}
                  </div>
                  <div className="text-charcoal-400">
                    Trips Completed: <strong className="text-gold-400 font-mono">{bus.totalTripsCompleted}</strong> &bull; Passenger Rating: {bus.rating} ★
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-charcoal-800 text-xs">
                  <div className="text-[11px] text-charcoal-400">
                    Booking Locked:{' '}
                    <strong className={bus.maintenance.isAvailableForBooking ? 'text-emerald-400' : 'text-burgundy-400'}>
                      {bus.maintenance.isAvailableForBooking ? 'NO (Bookable)' : 'YES (Locked)'}
                    </strong>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleToggleBusMaintenance(bus.id, bus.status)}
                    className="px-3 py-1 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 text-gold-400 font-bold text-[11px] transition"
                  >
                    {bus.status === 'active' ? 'Mark In Maintenance' : 'Mark Available'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: COMPLIANCE & FITNESS CERTS (Requirement #23) */}
      {activeTab === 'maintenance' && (
        <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="border-b border-charcoal-800 pb-3">
            <h3 className="text-sm font-bold text-ivory-100 flex items-center space-x-2">
              <FileCheck className="w-4 h-4 text-emerald-400" />
              <span>Fleet Regulatory Compliance & Fitness Certificates (Requirement #23)</span>
            </h3>
            <p className="text-xs text-charcoal-400">
              Government Fitness Certificates, Insurance Policies, Pollution Under Control (PUC), Engine Health
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-charcoal-800 text-xs">
              <thead>
                <tr className="text-charcoal-400 uppercase font-mono text-[10px]">
                  <th className="py-2.5 text-left">Bus Number</th>
                  <th className="py-2.5 text-left">Engine Health</th>
                  <th className="py-2.5 text-left">Tyre Condition</th>
                  <th className="py-2.5 text-left">Fitness Certificate</th>
                  <th className="py-2.5 text-left">Insurance Expiry</th>
                  <th className="py-2.5 text-left">PUC Expiry</th>
                  <th className="py-2.5 text-left">Next Service Due</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-800/60 font-mono">
                {buses.map((bus) => (
                  <tr key={bus.id} className="hover:bg-charcoal-850/50">
                    <td className="py-3 font-bold text-gold-400">{bus.busNumber}</td>
                    <td className="py-3 font-sans">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        bus.maintenance.engineHealth === 'Excellent' ? 'text-emerald-400' : 'text-amber-400'
                      }`}>
                        {bus.maintenance.engineHealth}
                      </span>
                    </td>
                    <td className="py-3 font-sans text-ivory-200">{bus.maintenance.tyreCondition}</td>
                    <td className="py-3 text-ivory-100">{bus.maintenance.fitnessCertExpiry}</td>
                    <td className="py-3 text-ivory-100">{bus.maintenance.insuranceExpiry}</td>
                    <td className="py-3 text-ivory-100">{bus.maintenance.pucExpiry}</td>
                    <td className="py-3 text-gold-400 font-bold">{bus.maintenance.nextServiceDue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* DEPOT SPARE PARTS INVENTORY ERP & MECHANIC ISSUE SLIPS */}
      {activeTab === 'spares_inventory' && (
        <SparePartsInventoryManager />
      )}

      {/* TAB 3: CREATE SCHEDULE WITH VALIDATED CREW ALLOCATION (Requirement #22) */}
      {activeTab === 'schedule' && (
        <div className="max-w-2xl mx-auto bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="border-b border-charcoal-800 pb-3">
            <h3 className="text-base font-bold text-ivory-100 flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-gold-400" />
              <span>Schedule New Interstate Bus Service</span>
            </h3>
            <p className="text-xs text-charcoal-400">
              Validates bus availability and prevents assigning staff on approved leaves
            </p>
          </div>

          <form onSubmit={handleCreateTripSchedule} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-charcoal-300 font-semibold mb-1">Select Bus:</label>
                <select
                  value={schedBusId}
                  onChange={(e) => setSchedBusId(e.target.value)}
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl p-2.5 text-ivory-100 focus:outline-none focus:border-gold-500"
                >
                  {buses.map((b) => (
                    <option key={b.id} value={b.id} disabled={b.status !== 'active'}>
                      {b.busNumber} ({b.busType}) {b.status !== 'active' ? `[LOCKED: ${b.status}]` : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-charcoal-300 font-semibold mb-1">Select Route:</label>
                <select
                  value={schedRouteId}
                  onChange={(e) => setSchedRouteId(e.target.value)}
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl p-2.5 text-ivory-100 focus:outline-none focus:border-gold-500"
                >
                  {routes.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} ({r.distanceKm} km)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-charcoal-300 font-semibold mb-1">Date of Journey:</label>
                <input
                  type="date"
                  required
                  value={schedDate}
                  onChange={(e) => setSchedDate(e.target.value)}
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl p-2.5 text-ivory-100 font-mono focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="block text-charcoal-300 font-semibold mb-1">Departure Time:</label>
                <input
                  type="text"
                  required
                  value={schedDepTime}
                  onChange={(e) => setSchedDepTime(e.target.value)}
                  placeholder="e.g. 10:30 PM"
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl p-2.5 text-ivory-100 font-mono focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="block text-charcoal-300 font-semibold mb-1">Arrival Time:</label>
                <input
                  type="text"
                  required
                  value={schedArrTime}
                  onChange={(e) => setSchedArrTime(e.target.value)}
                  placeholder="e.g. 04:00 AM"
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl p-2.5 text-ivory-100 font-mono focus:outline-none focus:border-gold-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-charcoal-300 font-semibold mb-1">Base Seat Fare (₹):</label>
                <input
                  type="number"
                  required
                  min={100}
                  value={schedBaseFare}
                  onChange={(e) => setSchedBaseFare(parseInt(e.target.value, 10))}
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl p-2.5 text-ivory-100 font-mono focus:outline-none focus:border-gold-500"
                />
              </div>

              {/* Verified Driver Selector (Requirement #22: Never assign unavailable employees) */}
              <div>
                <label className="block text-charcoal-300 font-semibold mb-1">Assign Driver:</label>
                <select
                  required
                  value={schedDriverId}
                  onChange={(e) => setSchedDriverId(e.target.value)}
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl p-2.5 text-ivory-100 focus:outline-none focus:border-gold-500"
                >
                  <option value="">-- Choose verified driver --</option>
                  {drivers.map((d) => {
                    const onLeave = leaveRequests.some(
                      (l) => l.userId === d.id && l.status === 'approved' && l.leaveDate === schedDate
                    );
                    return (
                      <option key={d.id} value={d.id} disabled={onLeave}>
                        {d.name} {onLeave ? '[LOCKED: ON LEAVE]' : ''}
                      </option>
                    );
                  })}
                </select>
              </div>

              {/* Verified Conductor Selector */}
              <div>
                <label className="block text-charcoal-300 font-semibold mb-1">Assign Conductor:</label>
                <select
                  required
                  value={schedConductorId}
                  onChange={(e) => setSchedConductorId(e.target.value)}
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl p-2.5 text-ivory-100 focus:outline-none focus:border-gold-500"
                >
                  <option value="">-- Choose verified conductor --</option>
                  {conductors.map((c) => {
                    const onLeave = leaveRequests.some(
                      (l) => l.userId === c.id && l.status === 'approved' && l.leaveDate === schedDate
                    );
                    return (
                      <option key={c.id} value={c.id} disabled={onLeave}>
                        {c.name} {onLeave ? '[LOCKED: ON LEAVE]' : ''}
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs transition shadow-lg flex items-center justify-center space-x-2"
            >
              <span>Publish Schedule & Dispatch Crew Assignment</span>
            </button>
          </form>
        </div>
      )}

      {/* TAB 4: ROUTES DIRECTORY */}
      {activeTab === 'routes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {routes.map((r) => (
            <div
              key={r.id}
              className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-lg space-y-3"
            >
              <div className="flex items-center justify-between border-b border-charcoal-800 pb-2">
                <span className="font-mono font-bold text-gold-400">{r.code}</span>
                <span className="text-xs font-mono text-charcoal-400">{r.distanceKm} km</span>
              </div>
              <h4 className="text-sm font-bold text-ivory-100">{r.name}</h4>
              <div className="text-xs text-charcoal-400">
                Estimated Duration: <strong className="text-ivory-200">{Math.floor(r.estimatedMinutes / 60)}h {r.estimatedMinutes % 60}m</strong>
              </div>

              <div className="space-y-1 pt-2 border-t border-charcoal-800 text-[11px] text-charcoal-300">
                <span className="font-bold text-charcoal-400 font-mono uppercase text-[10px]">Highway Stops:</span>
                {r.stops.map((s) => (
                  <div key={s.id} className="flex justify-between font-mono">
                    <span>&bull; {s.name}</span>
                    <span className="text-charcoal-500">+{s.scheduledOffsetMinutes}m</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Bus Modal */}
      {showAddBusModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-charcoal-900 border border-charcoal-750 rounded-2xl p-6 shadow-2xl space-y-4 text-ivory-100">
            <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
              <h3 className="text-base font-bold text-ivory-100 flex items-center space-x-2">
                <BusIcon className="w-5 h-5 text-gold-400" />
                <span>Register Bus in Fleet Inventory</span>
              </h3>
              <button
                onClick={() => setShowAddBusModal(false)}
                className="p-1 text-charcoal-400 hover:text-ivory-100"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateBus} className="space-y-3 text-xs">
              <div>
                <label className="block text-charcoal-300 font-semibold mb-1">Bus Number (Plate):</label>
                <input
                  type="text"
                  required
                  value={busNumber}
                  onChange={(e) => setBusNumber(e.target.value)}
                  placeholder="e.g. AP 09 TA 9988"
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg p-2 text-ivory-100 font-mono uppercase focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="block text-charcoal-300 font-semibold mb-1">Registration Chassis ID:</label>
                <input
                  type="text"
                  required
                  value={regNumber}
                  onChange={(e) => setRegNumber(e.target.value)}
                  placeholder="e.g. IND-AP09-2026-9988"
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg p-2 text-ivory-100 font-mono uppercase focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="block text-charcoal-300 font-semibold mb-1">Vehicle Model:</label>
                <select
                  value={busType}
                  onChange={(e) => setBusType(e.target.value as any)}
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg p-2 text-ivory-100 focus:outline-none focus:border-gold-500"
                >
                  <option value="Volvo 9600 Multi-Axle AC Sleeper">Volvo 9600 Multi-Axle AC Sleeper</option>
                  <option value="Scania Metrolink Semi-Sleeper">Scania Metrolink Semi-Sleeper</option>
                  <option value="BharatBenz AC Executive Seater">BharatBenz AC Executive Seater</option>
                  <option value="Ashok Leyland Super Luxury">Ashok Leyland Super Luxury</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-charcoal-300 font-semibold mb-1">Capacity:</label>
                  <input
                    type="number"
                    value={capacity}
                    onChange={(e) => setCapacity(parseInt(e.target.value, 10))}
                    className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg p-2 text-ivory-100 font-mono focus:outline-none focus:border-gold-500"
                  />
                </div>
                <div>
                  <label className="block text-charcoal-300 font-semibold mb-1">Layout:</label>
                  <select
                    value={layoutType}
                    onChange={(e) => setLayoutType(e.target.value as any)}
                    className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg p-2 text-ivory-100 focus:outline-none focus:border-gold-500"
                  >
                    <option value="sleeper_2x1">Sleeper 2+1 (Upper/Lower)</option>
                    <option value="seater_2x2">Seater 2+2</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 pt-2 border-t border-charcoal-800">
                <button
                  type="button"
                  onClick={() => setShowAddBusModal(false)}
                  className="px-4 py-2 rounded-lg border border-charcoal-700 text-charcoal-300 hover:bg-charcoal-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold shadow-md"
                >
                  Add Bus
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
