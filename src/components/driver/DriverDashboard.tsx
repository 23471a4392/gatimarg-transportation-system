import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { Trip, AttendanceRecord, LeaveRequest } from '../../types';
import { formatCurrency, formatActualDateTime, formatActualTime, getTodayDateString } from '../../utils/formatters';
import {
  Bus,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Play,
  MapPin,
  Users,
  CheckSquare,
  LogOut,
  LogIn,
  Send,
  Wrench,
  Calendar,
  FileText,
  ShieldCheck,
  Phone,
  ArrowRight,
  Siren,
  ClipboardCheck,
  HeartPulse,
} from 'lucide-react';
import { HighwayRescueManager } from '../dispatch/HighwayRescueManager';
import { DriverLogbookView } from './DriverLogbookView';
import { DriverHealthBioKiosk } from './DriverHealthBioKiosk';

export const DriverDashboard: React.FC = () => {
  const { currentUser, trips, attendance, leaveRequests, bookings, store } = useStore();

  const today = getTodayDateString();
  const driverId = currentUser?.id || 'usr-drv-1';

  // Driver's attendance for today
  const myAttendance = attendance.find((a) => a.userId === driverId && a.date === today);

  // Driver's assigned trips for today
  const myTrips = trips.filter((t) => t.driverId === driverId && t.travelDate === today);
  // Default to first assigned trip or active trip
  const activeTrip = myTrips.find((t) => t.status === 'started' || t.status === 'delayed') || myTrips[0];

  // Rejection modal state
  const [rejectingTripId, setRejectingTripId] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState<
    'Operational issue' | 'Bus issue' | 'Route issue' | 'Capacity issue' | 'Emergency' | 'Other'
  >('Operational issue');
  const [rejectionNotes, setRejectionNotes] = useState('');

  // Delay modal state
  const [reportingDelayTripId, setReportingDelayTripId] = useState<string | null>(null);
  const [delayMinutes, setDelayMinutes] = useState(30);
  const [delayReason, setDelayReason] = useState<
    'Traffic' | 'Vehicle problem' | 'Weather' | 'Road blockage' | 'Accident / Emergency' | 'Late departure' | 'Passenger issue' | 'Other'
  >('Traffic');
  const [delayNotes, setDelayNotes] = useState('');

  // Breakdown modal state
  const [reportingBreakdown, setReportingBreakdown] = useState(false);
  const [showRescueModal, setShowRescueModal] = useState(false);
  const [showLogbookModal, setShowLogbookModal] = useState(false);
  const [showHealthModal, setShowHealthModal] = useState(false);
  const [breakdownLocation, setBreakdownLocation] = useState('NH65 Highway near Suryapet Toll');
  const [breakdownNotes, setBreakdownNotes] = useState('Front engine cooling overheating & coolant leak detected.');

  // Leave modal state
  const [showLeaveModal, setShowLeaveModal] = useState(false);
  const [leaveDate, setLeaveDate] = useState('2026-09-08');
  const [leaveReason, setLeaveReason] = useState('Family social obligation in native place');
  const [leaveType, setLeaveType] = useState<'casual' | 'sick' | 'emergency'>('casual');

  // Attendance Handlers (Requirement #7: ACTUAL SYSTEM DATE AND TIME)
  const handleCheckIn = () => {
    const res = store.staffCheckIn(driverId, 'driver');
    if (!res.success) {
      alert(res.error || 'Check-in failed');
    } else {
      alert(`Punched In Successfully at actual time: ${res.actualTime}`);
    }
  };

  const handleCheckOut = () => {
    const res = store.staffCheckOut(driverId, 'driver');
    if (!res.success) {
      alert(res.error || 'Check-out failed');
    } else {
      alert(`Punched Out Successfully at actual time: ${res.actualTime}`);
    }
  };

  // Trip Assignment Handlers (Requirement #5)
  const handleAcceptTrip = (tripId: string) => {
    const res = store.driverAcceptTrip(tripId, driverId);
    if (res.success) {
      alert('Trip accepted! Passenger notifications and operations dispatch updated.');
    }
  };

  const handleConfirmReject = () => {
    if (!rejectingTripId) return;
    const res = store.driverRejectTrip(rejectingTripId, driverId, rejectionReason, rejectionNotes);
    if (res.success) {
      alert('Trip rejection logged. Operations Manager alerted for immediate relief driver dispatch.');
      setRejectingTripId(null);
      setRejectionNotes('');
    }
  };

  // Trip Execution Handlers (Requirement #6, #14)
  const handleStartTrip = (tripId: string) => {
    const res = store.driverStartTrip(tripId);
    if (res.success) {
      alert('Trip Started! Actual departure time recorded and transmitted to Central Dispatch.');
    }
  };

  const handleReachedStop = (tripId: string, stopId: string) => {
    const res = store.driverReachedStop(tripId, stopId);
    if (res.success) {
      alert(`Stop [${res.stopName}] recorded at actual time ${res.actualTime}. Delay against scheduled timetable: ${res.delayMinutes} minutes.`);
    }
  };

  const handleConfirmDelay = () => {
    if (!reportingDelayTripId) return;
    const res = store.driverReportDelay(reportingDelayTripId, delayMinutes, delayReason, delayNotes);
    if (res.success) {
      alert(`Delay of ${delayMinutes} min recorded. Operations Manager notified and SMS/in-app delay alert dispatched to all passengers on this bus.`);
      setReportingDelayTripId(null);
      setDelayNotes('');
    }
  };

  const handleConfirmBreakdown = () => {
    if (!activeTrip) return;
    const res = store.driverReportBreakdown(activeTrip.id, breakdownLocation, breakdownNotes);
    if (res.success) {
      alert('HIGH PRIORITY BREAKDOWN ALERT TRANSMITTED to Manager and Fleet Operator.');
      setReportingBreakdown(false);
    }
  };

  const handleCompleteTrip = (tripId: string) => {
    if (window.confirm('Confirm trip completion? This will initiate bus cleaning and passenger feedback.')) {
      const res = store.driverCompleteTrip(tripId);
      if (res.success) {
        alert('Trip marked Completed! Bus cleaning task created for depot crew.');
      }
    }
  };

  const handleApplyLeave = (e: React.FormEvent) => {
    e.preventDefault();
    const res = store.applyLeave({
      userId: driverId,
      leaveDate,
      returnDate: leaveDate,
      reason: leaveReason,
      leaveType,
    });
    if (res.success) {
      alert('Leave application submitted to Operations Manager for review.');
      setShowLeaveModal(false);
    }
  };

  // Passengers booked on active trip
  const tripBookings = bookings.filter(
    (b) => b.tripId === activeTrip?.id && b.bookingStatus === 'confirmed'
  );
  const totalPassengers = tripBookings.reduce((acc, b) => acc + b.passengers.length, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 text-ivory-100">
      
      {/* Top Header Card with Attendance Punch Controls */}
      <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest font-semibold">
              COMMERCIAL DRIVER WORKBENCH
            </span>
            <span className="text-charcoal-500">&bull;</span>
            <span className="text-xs font-mono text-charcoal-400">
              ID: {currentUser?.employeeId || 'DRV-882'}
            </span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-ivory-100 mt-0.5">
            Captain {currentUser?.name || 'Ramesh Kumar'}
          </h1>
          <p className="text-xs text-charcoal-400">
            License: <strong className="text-ivory-200">{currentUser?.licenseNumber || 'TS-09-2015-0041289'}</strong> &bull; Heavy Passenger Transport Endorsed
          </p>
        </div>

        {/* Attendance Controls (Requirement #7: Real System Clock) */}
        <div className="bg-charcoal-950 border border-charcoal-800 rounded-xl p-3.5 flex flex-wrap items-center gap-3">
          <div className="text-xs">
            <span className="text-charcoal-500 block text-[10px] uppercase font-mono">Today's Duty Status</span>
            <div className="font-bold flex items-center space-x-1.5">
              <span className={`w-2 h-2 rounded-full ${myAttendance?.status === 'present' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              <span className="capitalize text-ivory-100">
                {myAttendance ? myAttendance.status.toUpperCase() : 'PENDING CHECK-IN'}
              </span>
            </div>
            {myAttendance?.checkInTime && (
              <span className="text-[10px] text-charcoal-400 font-mono block">
                In: {myAttendance.checkInTime}
              </span>
            )}
            {myAttendance?.checkOutTime && (
              <span className="text-[10px] text-emerald-400 font-mono block">
                Out: {myAttendance.checkOutTime}
              </span>
            )}
          </div>

          <div className="flex items-center space-x-2 pl-2 border-l border-charcoal-800">
            <button
              type="button"
              disabled={!!myAttendance?.checkInTime}
              onClick={handleCheckIn}
              className="px-3.5 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-700 disabled:opacity-40 disabled:hover:bg-emerald-800 text-ivory-100 text-xs font-bold transition flex items-center space-x-1.5 shadow-sm"
              title="Record live punch-in with actual system timestamp"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{myAttendance?.checkInTime ? 'Checked In' : 'Check In'}</span>
            </button>

            <button
              type="button"
              disabled={!myAttendance?.checkInTime || !!myAttendance?.checkOutTime}
              onClick={handleCheckOut}
              className="px-3.5 py-2 rounded-lg bg-charcoal-800 hover:bg-burgundy-900 border border-charcoal-700 disabled:opacity-40 text-ivory-100 text-xs font-bold transition flex items-center space-x-1.5"
              title="Record live punch-out with actual system timestamp"
            >
              <LogOut className="w-3.5 h-3.5 text-burgundy-400" />
              <span>{myAttendance?.checkOutTime ? 'Checked Out' : 'Check Out'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowLeaveModal(true)}
              className="px-2.5 py-2 rounded-lg bg-charcoal-800 text-charcoal-300 hover:text-ivory-100 text-xs font-medium border border-charcoal-700"
              title="Apply for Planned / Emergency Leave"
            >
              <Calendar className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Active Trip & Pending Assignments */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Active Assigned Trip Control Panel */}
        <div className="lg:col-span-2 space-y-6">
          {activeTrip ? (
            <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-5">
              
              {/* Trip Header Banner */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-charcoal-800 pb-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-mono font-bold text-gold-400">
                      {activeTrip.tripCode}
                    </span>
                    <span className="text-xs font-mono bg-charcoal-950 px-2 py-0.5 rounded border border-charcoal-700 text-ivory-200">
                      Bus: {activeTrip.busNumber}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      activeTrip.status === 'started'
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                        : activeTrip.status === 'delayed'
                        ? 'bg-amber-950 text-amber-300 border border-amber-700 animate-pulse'
                        : activeTrip.status === 'completed'
                        ? 'bg-charcoal-800 text-charcoal-400'
                        : 'bg-burgundy-950 text-burgundy-300 border border-burgundy-700'
                    }`}>
                      {activeTrip.status}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-ivory-100 mt-1">
                    {activeTrip.routeName}
                  </h2>
                  <p className="text-xs text-charcoal-400">
                    {activeTrip.busType} &bull; Conductor: <strong className="text-ivory-200">{activeTrip.conductorName}</strong>
                  </p>
                </div>

                {/* Accept / Reject Buttons if Pending (Requirement #5) */}
                {activeTrip.driverStatus === 'pending' && (
                  <div className="flex items-center space-x-2 bg-charcoal-950 p-2 rounded-xl border border-gold-500/40">
                    <button
                      type="button"
                      onClick={() => handleAcceptTrip(activeTrip.id)}
                      className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-ivory-100 text-xs font-bold transition shadow-sm flex items-center space-x-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Accept Trip</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setRejectingTripId(activeTrip.id)}
                      className="px-3 py-1.5 rounded-lg bg-burgundy-900/60 hover:bg-burgundy-800 text-burgundy-300 border border-burgundy-700 text-xs font-bold transition flex items-center space-x-1"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Reject</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Trip Statistics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-charcoal-950 p-3.5 rounded-xl border border-charcoal-850 text-xs">
                <div>
                  <span className="text-charcoal-500 block text-[10px]">Scheduled Departure</span>
                  <div className="font-bold text-ivory-100 font-mono text-sm">{activeTrip.departureTime}</div>
                  <span className="text-[10px] text-charcoal-400">{activeTrip.sourceCity}</span>
                </div>
                <div>
                  <span className="text-charcoal-500 block text-[10px]">Scheduled Arrival</span>
                  <div className="font-bold text-ivory-100 font-mono text-sm">{activeTrip.arrivalTime}</div>
                  <span className="text-[10px] text-charcoal-400">{activeTrip.destinationCity}</span>
                </div>
                <div>
                  <span className="text-charcoal-500 block text-[10px]">Seat Occupancy</span>
                  <div className="font-bold text-gold-400 font-mono text-sm">
                    {activeTrip.seats.filter((s) => s.state === 'booked').length} / {activeTrip.seats.length}
                  </div>
                  <span className="text-[10px] text-charcoal-400">{totalPassengers} Passengers Booked</span>
                </div>
                <div>
                  <span className="text-charcoal-500 block text-[10px]">Delay Status</span>
                  <div className={`font-bold font-mono text-sm ${activeTrip.currentDelayMinutes > 0 ? 'text-amber-400' : 'text-emerald-400'}`}>
                    +{activeTrip.currentDelayMinutes} min
                  </div>
                  <span className="text-[10px] text-charcoal-400">
                    {activeTrip.delayReason || 'On Timetable'}
                  </span>
                </div>
              </div>

              {/* Highway Stops Checklist & "Reached Stop" Buttons (Requirement #14) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <h3 className="font-bold text-ivory-200 uppercase tracking-wider font-mono">
                    Route Timetable & Stop Arrival Logging
                  </h3>
                  <span className="text-[10px] text-charcoal-400">
                    Captures actual system time vs scheduled time
                  </span>
                </div>

                <div className="space-y-2">
                  {activeTrip.stopProgress.map((stop, idx) => (
                    <div
                      key={stop.stopId}
                      className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs transition ${
                        stop.reached
                          ? 'bg-charcoal-950/60 border-charcoal-800 text-charcoal-400'
                          : 'bg-charcoal-950 border-charcoal-700 text-ivory-100'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center font-mono font-bold text-[10px] ${
                          stop.reached
                            ? 'bg-emerald-950 text-emerald-400 border border-emerald-700'
                            : 'bg-charcoal-800 text-gold-400 border border-charcoal-700'
                        }`}>
                          {stop.reached ? '✓' : idx + 1}
                        </div>

                        <div>
                          <div className="font-semibold">{stop.stopName}</div>
                          <div className="text-[11px] text-charcoal-500 font-mono">
                            Scheduled: {stop.scheduledTime}
                            {stop.actualTime && (
                              <span className="text-emerald-400 ml-2">
                                &bull; Actual: {stop.actualTime} ({stop.delayMinutes}m delay)
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Action Button */}
                      {!stop.reached && activeTrip.status !== 'scheduled' && (
                        <button
                          type="button"
                          onClick={() => handleReachedStop(activeTrip.id, stop.stopId)}
                          className="px-3 py-1.5 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 text-xs font-bold transition flex items-center space-x-1 self-start sm:self-auto"
                        >
                          <MapPin className="w-3.5 h-3.5" />
                          <span>Mark Reached Stop</span>
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* In-Transit Driver Operational Actions */}
              <div className="pt-3 border-t border-charcoal-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {activeTrip.status === 'scheduled' && (
                    <button
                      type="button"
                      onClick={() => handleStartTrip(activeTrip.id)}
                      className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-ivory-100 text-xs font-bold transition flex items-center space-x-2 shadow-md"
                    >
                      <Play className="w-4 h-4 fill-white" />
                      <span>Depart / Start Trip</span>
                    </button>
                  )}

                  {(activeTrip.status === 'started' || activeTrip.status === 'delayed') && (
                    <>
                      <button
                        type="button"
                        onClick={() => setReportingDelayTripId(activeTrip.id)}
                        className="px-3.5 py-2 rounded-xl bg-charcoal-800 hover:bg-charcoal-700 text-amber-400 border border-amber-600/40 text-xs font-bold transition flex items-center space-x-1.5"
                      >
                        <Clock className="w-3.5 h-3.5" />
                        <span>Report Delay</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setReportingBreakdown(true)}
                        className="px-3.5 py-2 rounded-xl bg-burgundy-950 hover:bg-burgundy-900 text-burgundy-300 border border-burgundy-700 text-xs font-bold transition flex items-center space-x-1.5"
                      >
                        <Wrench className="w-3.5 h-3.5 text-burgundy-400" />
                        <span>Report Breakdown</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowRescueModal(true)}
                        className="px-3.5 py-2 rounded-xl bg-red-950 hover:bg-red-900 text-red-300 border border-red-700 text-xs font-bold transition flex items-center space-x-1.5 shadow-md"
                      >
                        <Siren className="w-3.5 h-3.5 text-red-400 animate-pulse" />
                        <span>Highway SOS & Towing</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowLogbookModal(true)}
                        className="px-3.5 py-2 rounded-xl bg-charcoal-800 hover:bg-charcoal-700 text-gold-400 border border-gold-600/40 text-xs font-bold transition flex items-center space-x-1.5 shadow-md"
                      >
                        <ClipboardCheck className="w-3.5 h-3.5" />
                        <span>Pre-Trip DVIR & Shift Log</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowHealthModal(true)}
                        className="px-3.5 py-2 rounded-xl bg-charcoal-800 hover:bg-charcoal-700 text-emerald-400 border border-emerald-600/40 text-xs font-bold transition flex items-center space-x-1.5 shadow-md"
                      >
                        <HeartPulse className="w-3.5 h-3.5" />
                        <span>BAC & Health Bio-Kiosk</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCompleteTrip(activeTrip.id)}
                        className="px-4 py-2 rounded-xl bg-forest-700 hover:bg-forest-600 text-ivory-100 text-xs font-bold transition flex items-center space-x-1.5 shadow-md"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Complete Trip</span>
                      </button>
                    </>
                  )}
                </div>

                <div className="text-[11px] text-charcoal-500 font-mono">
                  Depot Telemetry Active
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-12 text-center text-charcoal-400 space-y-3">
              <Bus className="w-12 h-12 mx-auto text-charcoal-600" />
              <h3 className="text-sm font-bold text-ivory-200">No Active Trip Assigned</h3>
              <p className="text-xs text-charcoal-500 max-w-sm mx-auto">
                You do not have any trips scheduled for today. Check in with Operations Dispatch for relief assignments.
              </p>
            </div>
          )}
        </div>

        {/* Right 1 Col: Passenger Manifest & Contact Details */}
        <div className="space-y-6">
          <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="border-b border-charcoal-800 pb-3 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-ivory-100 flex items-center space-x-2">
                  <Users className="w-4 h-4 text-gold-400" />
                  <span>Passenger Manifest</span>
                </h3>
                <p className="text-[11px] text-charcoal-400">
                  {tripBookings.length} Bookings &bull; {totalPassengers} Passengers
                </p>
              </div>
            </div>

            <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
              {tripBookings.length === 0 ? (
                <div className="text-center py-8 text-charcoal-500 text-xs">
                  No confirmed passengers yet on this trip.
                </div>
              ) : (
                tripBookings.map((b) => (
                  <div
                    key={b.id}
                    className="p-3 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-gold-400 font-mono">{b.pnr}</span>
                      <span className="px-2 py-0.5 rounded bg-charcoal-800 font-mono text-[10px] text-ivory-200 border border-charcoal-700">
                        Seats: {b.seatNumbers.join(', ')}
                      </span>
                    </div>

                    <div className="text-ivory-200 font-medium">
                      {b.passengers.map((p) => p.name).join(', ')}
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-charcoal-400 pt-1 border-t border-charcoal-850">
                      <span>Pickup: {b.boardingPoint.name}</span>
                      <span className="font-mono text-gold-400">{b.customerPhone}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Driver Rejection Modal (Requirement #5: Mandatory Reason) */}
      {rejectingTripId && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-charcoal-900 border border-burgundy-700 rounded-2xl p-6 shadow-2xl space-y-4 text-ivory-100">
            <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
              <h3 className="text-base font-bold text-burgundy-300 flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-burgundy-400" />
                <span>Reject Trip Assignment</span>
              </h3>
              <button
                onClick={() => setRejectingTripId(null)}
                className="p-1 text-charcoal-400 hover:text-ivory-100"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-charcoal-300">
              Commercial drivers must record an official operational rationale. Manager will be alerted immediately for replacement driver dispatch.
            </p>

            <div>
              <label className="block text-xs font-semibold text-charcoal-300 mb-1">
                Mandatory Rejection Reason:
              </label>
              <select
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value as any)}
                className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
              >
                <option value="Operational issue">Operational issue</option>
                <option value="Bus issue">Bus issue</option>
                <option value="Route issue">Route issue</option>
                <option value="Capacity issue">Capacity issue</option>
                <option value="Emergency">Emergency / Medical</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal-300 mb-1">
                Operational Notes:
              </label>
              <textarea
                rows={3}
                value={rejectionNotes}
                onChange={(e) => setRejectionNotes(e.target.value)}
                placeholder="Specify details for Operations Controller..."
                className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg p-2.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
              />
            </div>

            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setRejectingTripId(null)}
                className="px-4 py-2 rounded-lg border border-charcoal-700 text-charcoal-300 text-xs hover:bg-charcoal-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmReject}
                className="px-5 py-2 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md"
              >
                Confirm Rejection & Alert Manager
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delay Report Modal (Requirement #11, #12, #13) */}
      {reportingDelayTripId && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-charcoal-900 border border-amber-600 rounded-2xl p-6 shadow-2xl space-y-4 text-ivory-100">
            <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
              <h3 className="text-base font-bold text-amber-300 flex items-center space-x-2">
                <Clock className="w-5 h-5 text-amber-400" />
                <span>Report Highway Delay</span>
              </h3>
              <button
                onClick={() => setReportingDelayTripId(null)}
                className="p-1 text-charcoal-400 hover:text-ivory-100"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-charcoal-300">
              Reporting a delay notifies Central Operations and automatically pushes delay alerts to all passengers booked on this bus.
            </p>

            <div>
              <label className="block text-xs font-semibold text-charcoal-300 mb-1">
                Estimated Delay Duration (Minutes):
              </label>
              <input
                type="number"
                min={5}
                max={360}
                step={5}
                value={delayMinutes}
                onChange={(e) => setDelayMinutes(parseInt(e.target.value, 10))}
                className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg p-2 text-xs font-mono text-ivory-100 focus:outline-none focus:border-gold-500"
              />
              {delayMinutes >= 60 && (
                <span className="text-[11px] text-burgundy-400 font-semibold block mt-1">
                  ⚠ Major delay (&ge; 60 mins) triggers HIGH PRIORITY Manager emergency protocol.
                </span>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal-300 mb-1">
                Delay Reason:
              </label>
              <select
                value={delayReason}
                onChange={(e) => setDelayReason(e.target.value as any)}
                className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
              >
                <option value="Traffic">Traffic Congestion / FASTag Toll Queue</option>
                <option value="Vehicle problem">Vehicle Problem / Tyre Puncture</option>
                <option value="Weather">Adverse Weather / Heavy Rain / Fog</option>
                <option value="Road blockage">Road Blockage / Diversion</option>
                <option value="Accident / Emergency">Accident / Highway Emergency</option>
                <option value="Late departure">Late Departure from City Hub</option>
                <option value="Passenger issue">Passenger Medical / Boarding Issue</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal-300 mb-1">
                Optional Notes for Passenger Alert:
              </label>
              <input
                type="text"
                value={delayNotes}
                onChange={(e) => setDelayNotes(e.target.value)}
                placeholder="e.g. Traffic near Suryapet flyover toll plaza"
                className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
              />
            </div>

            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setReportingDelayTripId(null)}
                className="px-4 py-2 rounded-lg border border-charcoal-700 text-charcoal-300 text-xs hover:bg-charcoal-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelay}
                className="px-5 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-charcoal-950 font-bold text-xs shadow-md"
              >
                Broadcast Delay Notice
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Breakdown Report Modal */}
      {reportingBreakdown && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-charcoal-900 border border-burgundy-600 rounded-2xl p-6 shadow-2xl space-y-4 text-ivory-100">
            <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
              <h3 className="text-base font-bold text-burgundy-400 flex items-center space-x-2">
                <Wrench className="w-5 h-5 text-burgundy-500" />
                <span>Emergency Vehicle Breakdown Report</span>
              </h3>
              <button
                onClick={() => setReportingBreakdown(false)}
                className="p-1 text-charcoal-400 hover:text-ivory-100"
              >
                ✕
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal-300 mb-1">
                Current Location (Highway / Landmark):
              </label>
              <input
                type="text"
                value={breakdownLocation}
                onChange={(e) => setBreakdownLocation(e.target.value)}
                className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal-300 mb-1">
                Breakdown Description:
              </label>
              <textarea
                rows={3}
                value={breakdownNotes}
                onChange={(e) => setBreakdownNotes(e.target.value)}
                className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
              />
            </div>

            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setReportingBreakdown(false)}
                className="px-4 py-2 rounded-lg border border-charcoal-700 text-charcoal-300 text-xs hover:bg-charcoal-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmBreakdown}
                className="px-5 py-2 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md"
              >
                Transmit Emergency Breakdown Alert
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Leave Application Modal (Requirement #16) */}
      {showLeaveModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-charcoal-900 border border-charcoal-750 rounded-2xl p-6 shadow-2xl space-y-4 text-ivory-100">
            <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
              <h3 className="text-base font-bold text-ivory-100 flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-gold-400" />
                <span>Apply for Staff Leave</span>
              </h3>
              <button
                onClick={() => setShowLeaveModal(false)}
                className="p-1 text-charcoal-400 hover:text-ivory-100"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-charcoal-400">
              Leave must normally be submitted at least one day in advance. Approved leave locks you out of new trip assignments for that date.
            </p>

            <form onSubmit={handleApplyLeave} className="space-y-3 text-xs">
              <div>
                <label className="block text-charcoal-300 font-semibold mb-1">Leave Date:</label>
                <input
                  type="date"
                  required
                  value={leaveDate}
                  onChange={(e) => setLeaveDate(e.target.value)}
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg p-2 text-ivory-100 focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="block text-charcoal-300 font-semibold mb-1">Leave Category:</label>
                <select
                  value={leaveType}
                  onChange={(e) => setLeaveType(e.target.value as any)}
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg p-2 text-ivory-100 focus:outline-none focus:border-gold-500"
                >
                  <option value="casual">Casual Leave</option>
                  <option value="sick">Medical / Sick Leave</option>
                  <option value="emergency">Emergency Family Leave</option>
                </select>
              </div>

              <div>
                <label className="block text-charcoal-300 font-semibold mb-1">Reason for Leave:</label>
                <textarea
                  rows={2}
                  required
                  value={leaveReason}
                  onChange={(e) => setLeaveReason(e.target.value)}
                  placeholder="Specify brief justification for Operations Manager..."
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg p-2 text-ivory-100 focus:outline-none focus:border-gold-500"
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-2 border-t border-charcoal-800">
                <button
                  type="button"
                  onClick={() => setShowLeaveModal(false)}
                  className="px-4 py-2 rounded-lg border border-charcoal-700 text-charcoal-300 hover:bg-charcoal-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold shadow-md"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Highway Rescue Modal */}
      {showRescueModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-5xl bg-charcoal-900 border border-charcoal-750 rounded-2xl p-6 shadow-2xl space-y-4 text-ivory-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
              <h3 className="text-base font-bold text-ivory-100 flex items-center space-x-2">
                <Siren className="w-5 h-5 text-red-500 animate-pulse" />
                <span>Highway Breakdown & Emergency Response Center</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowRescueModal(false)}
                className="p-1 text-charcoal-400 hover:text-ivory-100"
              >
                ✕
              </button>
            </div>

            <HighwayRescueManager />
          </div>
        </div>
      )}

      {/* Driver DVIR & Logbook Modal */}
      {showLogbookModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-5xl bg-charcoal-900 border border-charcoal-750 rounded-2xl p-6 shadow-2xl space-y-4 text-ivory-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
              <h3 className="text-base font-bold text-ivory-100 flex items-center space-x-2">
                <ClipboardCheck className="w-5 h-5 text-gold-400" />
                <span>Driver Daily Pre-Trip DVIR Safety Checklist & Shift Handover</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowLogbookModal(false)}
                className="p-1 text-charcoal-400 hover:text-ivory-100"
              >
                ✕
              </button>
            </div>

            <DriverLogbookView />
          </div>
        </div>
      )}

      {/* Driver BAC & Health Bio-Kiosk Modal */}
      {showHealthModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-5xl bg-charcoal-900 border border-charcoal-750 rounded-2xl p-6 shadow-2xl space-y-4 text-ivory-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
              <h3 className="text-base font-bold text-ivory-100 flex items-center space-x-2">
                <HeartPulse className="w-5 h-5 text-gold-400" />
                <span>Pre-Departure Driver Bio-Metric BAC Breathalyzer & Health Kiosk</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowHealthModal(false)}
                className="p-1 text-charcoal-400 hover:text-ivory-100"
              >
                ✕
              </button>
            </div>

            <DriverHealthBioKiosk />
          </div>
        </div>
      )}
    </div>
  );
};
