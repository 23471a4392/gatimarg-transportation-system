import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { Trip, Booking, TicketCollection } from '../../types';
import { formatCurrency, formatActualDateTime, formatActualTime, getTodayDateString } from '../../utils/formatters';
import {
  Bus,
  Clock,
  CheckCircle2,
  XCircle,
  QrCode,
  ShieldCheck,
  DollarSign,
  Users,
  Search,
  LogIn,
  LogOut,
  Send,
  Calendar,
  AlertTriangle,
  Receipt,
  Check,
  Banknote,
  Printer,
} from 'lucide-react';
import { ConductorCashRemittanceDesk } from '../finance/ConductorCashRemittanceDesk';
import { ConductorEtmSimulator } from './ConductorEtmSimulator';

export const ConductorDashboard: React.FC = () => {
  const { currentUser, trips, attendance, bookings, ticketCollections, reconciliations, store } = useStore();

  const today = getTodayDateString();
  const conductorId = currentUser?.id || 'usr-cnd-1';

  // Conductor's attendance for today
  const myAttendance = attendance.find((a) => a.userId === conductorId && a.date === today);

  // Assigned trips for today
  const myTrips = trips.filter((t) => t.conductorId === conductorId && t.travelDate === today);
  const activeTrip = myTrips.find((t) => t.status === 'started' || t.status === 'delayed') || myTrips[0];

  // Ticket scan / verification modal state
  const [ticketSearchCode, setTicketSearchCode] = useState('');
  const [searchedBooking, setSearchedBooking] = useState<Booking | null>(null);
  const [verificationFeedback, setVerificationFeedback] = useState('');

  // Individual ticket collection modal state (Requirement #9)
  const [showCollectModal, setShowCollectModal] = useState(false);
  const [passengerName, setPassengerName] = useState('');
  const [seatNumberInput, setSeatNumberInput] = useState('');
  const [collectAmount, setCollectAmount] = useState(activeTrip ? activeTrip.baseFare : 850);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'digital'>('cash');

  // Submit Collection state
  const [submittingCollection, setSubmittingCollection] = useState(false);
  const [showRemittanceModal, setShowRemittanceModal] = useState(false);
  const [showEtmModal, setShowEtmModal] = useState(false);
  const [submissionNotes, setSubmissionNotes] = useState('');

  // Attendance Handlers (Requirement #15: Real System Time)
  const handleCheckIn = () => {
    const res = store.staffCheckIn(conductorId, 'conductor');
    if (!res.success) {
      alert(res.error || 'Check-in failed');
    } else {
      alert(`Conductor Attendance Punched In at actual time: ${res.actualTime}`);
    }
  };

  const handleCheckOut = () => {
    const res = store.staffCheckOut(conductorId, 'conductor');
    if (!res.success) {
      alert(res.error || 'Check-out failed');
    } else {
      alert(`Conductor Attendance Punched Out at actual time: ${res.actualTime}`);
    }
  };

  // Boarding status updates
  const handleMarkBoarding = (bookingId: string, status: 'boarded' | 'no_show') => {
    const res = store.conductorMarkBoarding(bookingId, status);
    if (res.success) {
      setVerificationFeedback(`Passenger marked ${status.toUpperCase()} successfully.`);
    }
  };

  // Search & verify QR / PNR
  const handleVerifyTicket = (e: React.FormEvent) => {
    e.preventDefault();
    setVerificationFeedback('');
    const query = ticketSearchCode.trim().toUpperCase();
    const found = bookings.find(
      (b) => b.pnr.toUpperCase() === query || b.id.toUpperCase() === query || b.qrCodeData.toUpperCase().includes(query)
    );
    if (found) {
      setSearchedBooking(found);
    } else {
      setSearchedBooking(null);
      setVerificationFeedback('No valid booking found for entered PNR / QR Code.');
    }
  };

  // Add individual ticket-level collection (Requirement #9)
  const handleSaveTicketCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTrip) return;

    const seats = seatNumberInput.split(',').map((s) => s.trim().toUpperCase()).filter(Boolean);
    if (seats.length === 0) {
      alert('Please enter at least one seat number.');
      return;
    }

    const res = store.conductorCollectFare({
      tripId: activeTrip.id,
      pnr: `ONBOARD-${Math.floor(1000 + Math.random() * 9000)}`,
      passengerName: passengerName.trim() || 'Walk-in Boarder',
      seatNumbers: seats,
      amount: collectAmount,
      paymentMethod,
    });

    if (res.success) {
      setShowCollectModal(false);
      setPassengerName('');
      setSeatNumberInput('');
      alert(`Recorded ticket transaction of ₹${collectAmount} (${paymentMethod.toUpperCase()}).`);
    }
  };

  // Submit collections to Manager (Requirement #9 & #10)
  const handleSubmitToManager = () => {
    if (!activeTrip) return;
    const res = store.conductorSubmitCollection(activeTrip.id, submissionNotes);
    if (res.success) {
      setSubmittingCollection(false);
      if (res.reconciliation?.hasDiscrepancy) {
        alert(
          `Collections submitted! Discrepancy detected: Difference of ₹${res.reconciliation.difference}. Manager alerted immediately for reconciliation.`
        );
      } else {
        alert('Collections submitted successfully to Operations Manager. Reconciliation balanced (₹0 difference).');
      }
    }
  };

  // Filter collections for active trip
  const tripCollections = ticketCollections.filter((tc) => tc.tripId === activeTrip?.id);
  const cashCollected = tripCollections
    .filter((tc) => tc.paymentMethod === 'cash')
    .reduce((acc, tc) => acc + tc.amount, 0);
  const digitalCollected = tripCollections
    .filter((tc) => tc.paymentMethod === 'digital')
    .reduce((acc, tc) => acc + tc.amount, 0);
  const totalCollected = cashCollected + digitalCollected;

  // Passenger list for this trip
  const tripBookings = bookings.filter(
    (b) => b.tripId === activeTrip?.id && b.bookingStatus === 'confirmed'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 text-ivory-100">
      
      {/* Header Banner & Conductor Attendance Controls */}
      <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono text-amber-400 uppercase tracking-widest font-semibold">
              BUS CONDUCTOR WORKBENCH & TICKET DESK
            </span>
            <span className="text-charcoal-500">&bull;</span>
            <span className="text-xs font-mono text-charcoal-400">
              Badge: {currentUser?.badgeNumber || 'AP-BG-9021'}
            </span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-ivory-100 mt-0.5">
            Conductor {currentUser?.name || 'Suresh Babu'}
          </h1>
          <p className="text-xs text-charcoal-400">
            Assigned Bus: <strong className="text-ivory-200">{activeTrip?.busNumber || 'AP 07 XY 4589'}</strong> &bull; Route: {activeTrip?.routeName || 'Hyderabad → Vijayawada'}
          </p>
        </div>

        {/* Attendance (Requirement #15) */}
        <div className="bg-charcoal-950 border border-charcoal-800 rounded-xl p-3.5 flex flex-wrap items-center gap-3">
          <div className="text-xs">
            <span className="text-charcoal-500 block text-[10px] uppercase font-mono">Duty Punch Status</span>
            <div className="font-bold flex items-center space-x-1.5">
              <span className={`w-2 h-2 rounded-full ${myAttendance?.status === 'present' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              <span className="capitalize text-ivory-100">
                {myAttendance ? myAttendance.status.toUpperCase() : 'NOT CHECKED IN'}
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
              className="px-3.5 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-700 disabled:opacity-40 text-ivory-100 text-xs font-bold transition flex items-center space-x-1.5 shadow-sm"
              title="Record actual time check-in"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{myAttendance?.checkInTime ? 'Checked In' : 'Check In'}</span>
            </button>

            <button
              type="button"
              disabled={!myAttendance?.checkInTime || !!myAttendance?.checkOutTime}
              onClick={handleCheckOut}
              className="px-3.5 py-2 rounded-lg bg-charcoal-800 hover:bg-burgundy-900 border border-charcoal-700 disabled:opacity-40 text-ivory-100 text-xs font-bold transition flex items-center space-x-1.5"
              title="Record actual time check-out"
            >
              <LogOut className="w-3.5 h-3.5 text-burgundy-400" />
              <span>{myAttendance?.checkOutTime ? 'Checked Out' : 'Check Out'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Ticket Collection Financial Overview (Requirement #9: Live Transaction Ledgers) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-4 space-y-1 shadow-lg">
          <span className="text-xs text-charcoal-400 uppercase font-mono tracking-wider">
            Tickets Collected
          </span>
          <div className="text-2xl font-black text-ivory-100 font-mono">
            {tripCollections.length}
          </div>
          <span className="text-[11px] text-charcoal-500">
            Verified Passenger Records
          </span>
        </div>

        <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-4 space-y-1 shadow-lg">
          <span className="text-xs text-forest-500 uppercase font-mono tracking-wider">
            Cash Collection
          </span>
          <div className="text-2xl font-black text-forest-400 font-mono">
            {formatCurrency(cashCollected)}
          </div>
          <span className="text-[11px] text-charcoal-500">
            Physical Cash in Hand
          </span>
        </div>

        <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-4 space-y-1 shadow-lg">
          <span className="text-xs text-gold-400 uppercase font-mono tracking-wider">
            Digital Collection
          </span>
          <div className="text-2xl font-black text-gold-300 font-mono">
            {formatCurrency(digitalCollected)}
          </div>
          <span className="text-[11px] text-charcoal-500">
            UPI / POS QR Transactions
          </span>
        </div>

        <div className="bg-charcoal-900 border border-gold-500/40 rounded-2xl p-4 space-y-1 shadow-lg">
          <span className="text-xs text-ivory-200 uppercase font-mono tracking-wider">
            Total Collection
          </span>
          <div className="text-2xl font-black text-gold-400 font-mono">
            {formatCurrency(totalCollected)}
          </div>
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setSubmittingCollection(true)}
              className="w-full py-1.5 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 text-[11px] font-bold transition flex items-center justify-center space-x-1 shadow-xs"
            >
              <Send className="w-3 h-3" />
              <span>Submit to Manager</span>
            </button>

            <button
              type="button"
              onClick={() => setShowRemittanceModal(true)}
              className="w-full mt-1.5 py-1.5 rounded-lg bg-emerald-900/70 hover:bg-emerald-800 text-emerald-300 border border-emerald-700 text-[11px] font-bold transition flex items-center justify-center space-x-1 shadow-xs"
            >
              <Banknote className="w-3 h-3" />
              <span>Physical Cash Remittance Desk</span>
            </button>

            <button
              type="button"
              onClick={() => setShowEtmModal(true)}
              className="w-full mt-1.5 py-1.5 rounded-lg bg-burgundy-900/70 hover:bg-burgundy-850 text-gold-300 border border-gold-600/40 text-[11px] font-bold transition flex items-center justify-center space-x-1 shadow-xs"
            >
              <Printer className="w-3 h-3" />
              <span>Handheld ETM Ticketing Simulator</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: QR Scanner & Passenger Manifest */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: QR Scan & Ticket Verification Tool */}
        <div className="space-y-6">
          <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="border-b border-charcoal-800 pb-3">
              <h3 className="text-sm font-bold text-ivory-100 flex items-center space-x-2">
                <QrCode className="w-4 h-4 text-gold-400" />
                <span>Ticket Verification & QR Scanner</span>
              </h3>
              <p className="text-[11px] text-charcoal-400">
                Scan barcode or enter PNR to verify seat entitlement
              </p>
            </div>

            <form onSubmit={handleVerifyTicket} className="space-y-3">
              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">
                  Enter PNR Number or QR Code String:
                </label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={ticketSearchCode}
                    onChange={(e) => setTicketSearchCode(e.target.value)}
                    placeholder="e.g. PNR-842190"
                    className="flex-1 bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-2 text-xs font-mono text-ivory-100 focus:outline-none focus:border-gold-500 uppercase"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 text-xs font-bold transition"
                  >
                    Verify
                  </button>
                </div>
              </div>
            </form>

            {verificationFeedback && (
              <div className="p-3 rounded-xl bg-charcoal-950 border border-charcoal-700 text-xs text-charcoal-300">
                {verificationFeedback}
              </div>
            )}

            {/* Verified Booking Card */}
            {searchedBooking && (
              <div className="p-4 rounded-xl bg-charcoal-950 border border-emerald-600/50 space-y-3 animate-in fade-in-50">
                <div className="flex items-center justify-between border-b border-charcoal-800 pb-2">
                  <div className="flex items-center space-x-1.5 text-emerald-400 font-bold text-xs">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>VERIFIED VALID TICKET</span>
                  </div>
                  <span className="font-mono text-gold-400 font-bold text-xs">
                    {searchedBooking.pnr}
                  </span>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="text-ivory-100 font-bold">
                    {searchedBooking.passengers.map((p) => p.name).join(', ')}
                  </div>
                  <div className="text-charcoal-400">
                    Seats: <strong className="text-gold-400 font-mono">{searchedBooking.seatNumbers.join(', ')}</strong> &bull; Bus {searchedBooking.busNumber}
                  </div>
                  <div className="text-charcoal-400">
                    Boarding: {searchedBooking.boardingPoint.name}
                  </div>
                  <div className="text-charcoal-400">
                    Paid: ₹{searchedBooking.fareBreakdown.totalAmount} ({searchedBooking.paymentMethod.toUpperCase()})
                  </div>
                </div>

                {/* Boarding Action */}
                <div className="flex items-center space-x-2 pt-2 border-t border-charcoal-800">
                  <button
                    type="button"
                    onClick={() => handleMarkBoarding(searchedBooking.id, 'boarded')}
                    className="flex-1 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-ivory-100 font-bold text-xs transition"
                  >
                    Mark Boarded
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMarkBoarding(searchedBooking.id, 'no_show')}
                    className="px-3 py-1.5 rounded-lg bg-charcoal-800 hover:bg-burgundy-900 text-charcoal-300 hover:text-ivory-100 font-bold text-xs transition"
                  >
                    No Show
                  </button>
                </div>
              </div>
            )}

            {/* Manual Collect Button for Walk-in or Onboard payment */}
            <div className="pt-2 border-t border-charcoal-800">
              <button
                type="button"
                onClick={() => setShowCollectModal(true)}
                className="w-full py-2.5 rounded-xl bg-charcoal-800 hover:bg-charcoal-700 text-gold-400 border border-charcoal-700 text-xs font-bold transition flex items-center justify-center space-x-2"
              >
                <DollarSign className="w-4 h-4" />
                <span>Record Onboard Ticket Collection</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right 2 Columns: Passenger Boarding Manifest & Transaction Ledger */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Manifest Table */}
          <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-charcoal-800 pb-3">
              <div>
                <h3 className="text-sm font-bold text-ivory-100 flex items-center space-x-2">
                  <Users className="w-4 h-4 text-emerald-400" />
                  <span>Passenger Boarding Manifest</span>
                </h3>
                <p className="text-[11px] text-charcoal-400">
                  {tripBookings.length} Confirmed Reservations for this Trip
                </p>
              </div>

              <div className="flex items-center space-x-3 text-xs">
                <span className="text-emerald-400 font-mono font-bold">
                  {tripBookings.filter((b) => b.boardingStatus === 'boarded').length} Boarded
                </span>
                <span className="text-charcoal-500">|</span>
                <span className="text-amber-400 font-mono font-bold">
                  {tripBookings.filter((b) => b.boardingStatus === 'pending').length} Awaiting
                </span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-charcoal-800 text-xs">
                <thead>
                  <tr className="text-charcoal-400 uppercase font-mono text-[10px]">
                    <th className="py-2 text-left">PNR</th>
                    <th className="py-2 text-left">Passenger Name</th>
                    <th className="py-2 text-left">Seats</th>
                    <th className="py-2 text-left">Boarding Stop</th>
                    <th className="py-2 text-left">Fare Paid</th>
                    <th className="py-2 text-left">Boarding Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal-800/60 font-mono">
                  {tripBookings.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-6 text-center text-charcoal-500">
                        No passengers booked on this service yet.
                      </td>
                    </tr>
                  ) : (
                    tripBookings.map((b) => (
                      <tr key={b.id} className="hover:bg-charcoal-850/50">
                        <td className="py-3 font-bold text-gold-400">{b.pnr}</td>
                        <td className="py-3 font-sans text-ivory-100 font-medium">
                          {b.passengers.map((p) => p.name).join(', ')}
                          <div className="text-[10px] text-charcoal-500 font-mono">{b.customerPhone}</div>
                        </td>
                        <td className="py-3 text-ivory-200 font-bold">{b.seatNumbers.join(', ')}</td>
                        <td className="py-3 font-sans text-charcoal-300 text-[11px]">
                          {b.boardingPoint.name}
                        </td>
                        <td className="py-3 text-ivory-100">
                          ₹{b.fareBreakdown.totalAmount}
                          <span className="block text-[9px] uppercase text-charcoal-400">{b.paymentMethod}</span>
                        </td>
                        <td className="py-3">
                          {b.boardingStatus === 'boarded' ? (
                            <span className="px-2 py-1 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-bold uppercase">
                              Boarded
                            </span>
                          ) : b.boardingStatus === 'no_show' ? (
                            <span className="px-2 py-1 rounded bg-charcoal-800 text-charcoal-500 text-[10px] font-bold uppercase">
                              No Show
                            </span>
                          ) : (
                            <div className="flex items-center space-x-1.5">
                              <button
                                type="button"
                                onClick={() => handleMarkBoarding(b.id, 'boarded')}
                                className="px-2.5 py-1 rounded bg-emerald-800 hover:bg-emerald-700 text-ivory-100 text-[10px] font-bold"
                              >
                                Mark Boarded
                              </button>
                              <button
                                type="button"
                                onClick={() => handleMarkBoarding(b.id, 'no_show')}
                                className="px-2 py-1 rounded bg-charcoal-800 hover:bg-charcoal-700 text-charcoal-400 text-[10px]"
                              >
                                No Show
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Ticket-Level Transaction Ledger Table (Requirement #9) */}
          <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
              <div>
                <h3 className="text-sm font-bold text-ivory-100 flex items-center space-x-2">
                  <Receipt className="w-4 h-4 text-gold-400" />
                  <span>Itemized Ticket Collection Ledger</span>
                </h3>
                <p className="text-[11px] text-charcoal-400">
                  Granular transaction audit trail &bull; Cash: ₹{cashCollected} | Digital: ₹{digitalCollected}
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-charcoal-800 text-xs">
                <thead>
                  <tr className="text-charcoal-400 uppercase font-mono text-[10px]">
                    <th className="py-2 text-left">Ticket ID</th>
                    <th className="py-2 text-left">Passenger</th>
                    <th className="py-2 text-left">Seats</th>
                    <th className="py-2 text-left">Amount</th>
                    <th className="py-2 text-left">Mode</th>
                    <th className="py-2 text-left">Timestamp</th>
                    <th className="py-2 text-left">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal-800/60 font-mono">
                  {tripCollections.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-6 text-center text-charcoal-500 font-sans">
                        No onboard fare collection transactions logged yet for this trip.
                      </td>
                    </tr>
                  ) : (
                    tripCollections.map((tc) => (
                      <tr key={tc.id} className="hover:bg-charcoal-850/50">
                        <td className="py-2 font-bold text-gold-400">{tc.ticketId}</td>
                        <td className="py-2 font-sans text-ivory-100">{tc.passengerName}</td>
                        <td className="py-2 text-ivory-200">{tc.seatNumbers.join(', ')}</td>
                        <td className="py-2 font-bold text-ivory-100">₹{tc.amount}</td>
                        <td className="py-2 uppercase">
                          <span className={`px-2 py-0.5 rounded text-[10px] ${
                            tc.paymentMethod === 'cash' ? 'bg-forest-950 text-forest-300' : 'bg-gold-950 text-gold-300'
                          }`}>
                            {tc.paymentMethod}
                          </span>
                        </td>
                        <td className="py-2 text-charcoal-400 text-[10px]">{tc.collectionTime}</td>
                        <td className="py-2">
                          <span className="text-[10px] text-emerald-400 uppercase font-bold">
                            {tc.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Record Onboard Collection Modal (Requirement #9) */}
      {showCollectModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-charcoal-900 border border-charcoal-750 rounded-2xl p-6 shadow-2xl space-y-4 text-ivory-100">
            <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
              <h3 className="text-base font-bold text-ivory-100 flex items-center space-x-2">
                <Receipt className="w-5 h-5 text-gold-400" />
                <span>Record Onboard Ticket Collection</span>
              </h3>
              <button
                onClick={() => setShowCollectModal(false)}
                className="p-1 text-charcoal-400 hover:text-ivory-100"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-charcoal-400">
              Granular collection logging is mandatory. Each collected ticket is recorded with actual timestamp and payment method.
            </p>

            <form onSubmit={handleSaveTicketCollection} className="space-y-3 text-xs">
              <div>
                <label className="block text-charcoal-300 font-semibold mb-1">Passenger Name:</label>
                <input
                  type="text"
                  required
                  value={passengerName}
                  onChange={(e) => setPassengerName(e.target.value)}
                  placeholder="e.g. Venkat Raman"
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg p-2 text-ivory-100 focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="block text-charcoal-300 font-semibold mb-1">Seat Number(s):</label>
                <input
                  type="text"
                  required
                  value={seatNumberInput}
                  onChange={(e) => setSeatNumberInput(e.target.value)}
                  placeholder="e.g. L1 or L7, L8"
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg p-2 text-ivory-100 focus:outline-none focus:border-gold-500 uppercase font-mono"
                />
              </div>

              <div>
                <label className="block text-charcoal-300 font-semibold mb-1">Collection Amount (₹):</label>
                <input
                  type="number"
                  required
                  min={50}
                  value={collectAmount}
                  onChange={(e) => setCollectAmount(parseInt(e.target.value, 10))}
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg p-2 text-ivory-100 focus:outline-none focus:border-gold-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-charcoal-300 font-semibold mb-1">Payment Method:</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cash')}
                    className={`py-2 rounded-lg border font-bold text-xs transition ${
                      paymentMethod === 'cash'
                        ? 'bg-forest-950 border-forest-500 text-forest-300'
                        : 'bg-charcoal-950 border-charcoal-800 text-charcoal-400'
                    }`}
                  >
                    Cash Collection
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('digital')}
                    className={`py-2 rounded-lg border font-bold text-xs transition ${
                      paymentMethod === 'digital'
                        ? 'bg-gold-950 border-gold-500 text-gold-300'
                        : 'bg-charcoal-950 border-charcoal-800 text-charcoal-400'
                    }`}
                  >
                    Digital / QR UPI
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 pt-2 border-t border-charcoal-800">
                <button
                  type="button"
                  onClick={() => setShowCollectModal(false)}
                  className="px-4 py-2 rounded-lg border border-charcoal-700 text-charcoal-300 hover:bg-charcoal-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold shadow-md"
                >
                  Save Transaction
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Submit Collection to Manager Modal (Requirement #10) */}
      {submittingCollection && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-charcoal-900 border border-charcoal-750 rounded-2xl p-6 shadow-2xl space-y-4 text-ivory-100">
            <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
              <h3 className="text-base font-bold text-gold-400 flex items-center space-x-2">
                <Send className="w-5 h-5 text-gold-500" />
                <span>Submit Final Trip Collection</span>
              </h3>
              <button
                onClick={() => setSubmittingCollection(false)}
                className="p-1 text-charcoal-400 hover:text-ivory-100"
              >
                ✕
              </button>
            </div>

            <div className="bg-charcoal-950 border border-charcoal-800 rounded-xl p-3.5 space-y-2 text-xs">
              <div className="flex justify-between text-charcoal-400">
                <span>Total Tickets Collected:</span>
                <strong className="text-ivory-100 font-mono">{tripCollections.length}</strong>
              </div>
              <div className="flex justify-between text-charcoal-400">
                <span>Physical Cash Collected:</span>
                <strong className="text-forest-400 font-mono">{formatCurrency(cashCollected)}</strong>
              </div>
              <div className="flex justify-between text-charcoal-400">
                <span>Digital / UPI Collected:</span>
                <strong className="text-gold-300 font-mono">{formatCurrency(digitalCollected)}</strong>
              </div>
              <div className="border-t border-charcoal-800 pt-2 flex justify-between font-bold text-sm">
                <span>Grand Total Submitted:</span>
                <span className="text-gold-400 font-mono">{formatCurrency(totalCollected)}</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal-300 mb-1">
                Conductor Operational Remarks / Notes:
              </label>
              <textarea
                rows={2}
                value={submissionNotes}
                onChange={(e) => setSubmissionNotes(e.target.value)}
                placeholder="Note any cash discrepancies, refunded seats, or passenger concessions..."
                className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
              />
            </div>

            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setSubmittingCollection(false)}
                className="px-4 py-2 rounded-lg border border-charcoal-700 text-charcoal-300 text-xs hover:bg-charcoal-800"
              >
                Review Ledger
              </button>
              <button
                type="button"
                onClick={handleSubmitToManager}
                className="px-5 py-2 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md"
              >
                Transmit to Operations Manager
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Conductor Physical Cash Remittance Modal */}
      {showRemittanceModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-5xl bg-charcoal-900 border border-charcoal-750 rounded-2xl p-6 shadow-2xl space-y-4 text-ivory-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
              <h3 className="text-base font-bold text-ivory-100 flex items-center space-x-2">
                <Banknote className="w-5 h-5 text-gold-400" />
                <span>Conductor Waybill Physical Cash Bag & ETM Remittance</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowRemittanceModal(false)}
                className="p-1 text-charcoal-400 hover:text-ivory-100"
              >
                ✕
              </button>
            </div>

            <ConductorCashRemittanceDesk />
          </div>
        </div>
      )}

      {/* Conductor ETM Ticketing Simulator Modal */}
      {showEtmModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-5xl bg-charcoal-900 border border-charcoal-750 rounded-2xl p-6 shadow-2xl space-y-4 text-ivory-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
              <h3 className="text-base font-bold text-ivory-100 flex items-center space-x-2">
                <Printer className="w-5 h-5 text-gold-400" />
                <span>Electronic Ticket Issuance Machine (ETM) Simulator & Route Fare Stages</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowEtmModal(false)}
                className="p-1 text-charcoal-400 hover:text-ivory-100"
              >
                ✕
              </button>
            </div>

            <ConductorEtmSimulator />
          </div>
        </div>
      )}
    </div>
  );
};
