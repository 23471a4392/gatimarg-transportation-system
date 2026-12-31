import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { Trip, Booking } from '../../types';
import { formatCurrency, formatActualDateTime, getTodayDateString } from '../../utils/formatters';
import { SeatLayout } from '../customer/SeatLayout';
import { ETicketModal } from '../customer/ETicketModal';
import { TerminalBayManager } from '../terminal/TerminalBayManager';
import {
  Ticket,
  UserPlus,
  Search,
  Printer,
  Bus,
  MapPin,
  Calendar,
  CheckCircle2,
  DollarSign,
  Ban,
  Receipt,
  User,
  Phone,
  ArrowRight,
  Building,
} from 'lucide-react';

export const ReceptionistDashboard: React.FC = () => {
  const { trips, bookings, currentUser, store } = useStore();
  const today = getTodayDateString();

  const [activeSubTab, setActiveSubTab] = useState<'counter_sale' | 'search_bookings' | 'bay_pids'>('counter_sale');

  // Counter Booking Flow States
  const [selectedRouteCity, setSelectedRouteCity] = useState('Vijayawada');
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(trips[0] || null);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [passengerName, setPassengerName] = useState('');
  const [passengerPhone, setPassengerPhone] = useState('+91 ');
  const [passengerAge, setPassengerAge] = useState(30);
  const [passengerGender, setPassengerGender] = useState<'male' | 'female' | 'other'>('male');
  const [paymentMode, setPaymentMode] = useState<'cash' | 'upi' | 'card'>('cash');
  const [issuedBooking, setIssuedBooking] = useState<Booking | null>(null);

  // Search Bookings State
  const [searchQuery, setSearchQuery] = useState('');

  const handleToggleSeat = (seatNum: string) => {
    if (selectedSeats.includes(seatNum)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatNum));
    } else {
      if (selectedSeats.length >= 6) {
        alert('Maximum 6 seats per counter transaction.');
        return;
      }
      setSelectedSeats([...selectedSeats, seatNum]);
    }
  };

  const handleIssueCounterTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTrip) return;
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat on the bus layout.');
      return;
    }
    if (!passengerName.trim()) {
      alert('Passenger name is mandatory for counter booking.');
      return;
    }

    const passengers = selectedSeats.map((seatNum, idx) => ({
      name: idx === 0 ? passengerName.trim() : `${passengerName.trim()} (Co-passenger ${idx + 1})`,
      age: passengerAge,
      gender: passengerGender,
      phone: passengerPhone.trim() || '+91 99999 00000',
      email: 'counter.passenger@gatimarg.in',
    }));

    const boardingPoint = {
      name: selectedTrip.stopProgress[0]?.stopName || 'Counter Bay 4',
      time: selectedTrip.departureTime,
      landmark: 'Main Counter Platform',
    };

    const droppingPoint = {
      name: selectedTrip.stopProgress[selectedTrip.stopProgress.length - 1]?.stopName || 'City Bus Terminal',
      time: selectedTrip.arrivalTime,
      landmark: 'Main Terminal Drop',
    };

    const res = store.createBooking({
      tripId: selectedTrip.id,
      seatNumbers: selectedSeats,
      passengers,
      boardingPoint,
      droppingPoint,
      paymentMethod: paymentMode,
      bookedByRole: 'receptionist',
    });

    if (res.success && res.booking) {
      setIssuedBooking(res.booking);
      setSelectedSeats([]);
      setPassengerName('');
      setPassengerPhone('+91 ');
      alert(`Counter Boarding Pass Issued Successfully! PNR: ${res.booking.pnr}`);
    } else {
      alert(res.error || 'Failed to issue ticket');
    }
  };

  const handleCancelCounterBooking = (bookingId: string) => {
    const reason = prompt('Enter counter cancellation reason:', 'Walk-in passenger requested counter cancellation');
    if (!reason) return;

    const res = store.cancelBooking(bookingId, reason);
    if (res.success) {
      alert(`Ticket cancelled. Cash refund of ₹${res.refundAmount?.toLocaleString('en-IN')} handed over.`);
    } else {
      alert(res.error || 'Cancellation failed');
    }
  };

  const searchedBookings = bookings.filter((b) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      b.pnr.toLowerCase().includes(q) ||
      b.customerName.toLowerCase().includes(q) ||
      b.customerPhone.includes(q) ||
      b.busNumber.toLowerCase().includes(q)
    );
  });

  // Calculate live counter pricing
  const subtotal = selectedTrip
    ? selectedTrip.seats
        .filter((s) => selectedSeats.includes(s.seatNumber))
        .reduce((acc, s) => acc + s.fare, 0)
    : 0;
  const gst = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + gst;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 text-ivory-100">
      
      {/* Top Banner */}
      <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono text-rose-400 uppercase tracking-widest font-semibold">
              OFFLINE TICKET COUNTER & PASSENGER DESK
            </span>
            <span className="text-charcoal-500">&bull;</span>
            <span className="text-xs font-mono text-charcoal-400">
              Desk: {currentUser?.branch || 'MGBS Counter Bay 4'}
            </span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-ivory-100 mt-0.5">
            Station Receptionist {currentUser?.name || 'Pooja Reddy'}
          </h1>
          <p className="text-xs text-charcoal-400">
            Counter Spot Sales, Cash/UPI Collections, Boarding Pass Printing & Passenger Inquiries
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-charcoal-950 p-1.5 rounded-xl border border-charcoal-800 text-xs font-bold">
          <button
            onClick={() => setActiveSubTab('counter_sale')}
            className={`px-4 py-2 rounded-lg transition ${
              activeSubTab === 'counter_sale'
                ? 'bg-burgundy-800 text-ivory-100 shadow-md'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Walk-in Spot Sale
          </button>
          <button
            onClick={() => setActiveSubTab('search_bookings')}
            className={`px-4 py-2 rounded-lg transition ${
              activeSubTab === 'search_bookings'
                ? 'bg-burgundy-800 text-ivory-100 shadow-md'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Lookup & Cancel Bookings
          </button>
          <button
            onClick={() => setActiveSubTab('bay_pids')}
            className={`px-4 py-2 rounded-lg transition flex items-center space-x-1.5 ${
              activeSubTab === 'bay_pids'
                ? 'bg-burgundy-800 text-ivory-100 shadow-md'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Building className="w-3.5 h-3.5 text-gold-400" />
            <span>Platform Bays & PAS</span>
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: WALK-IN SPOT SALE */}
      {activeSubTab === 'counter_sale' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left 2 Cols: Route Selector & Interactive Seat Layout */}
          <div className="lg:col-span-2 space-y-5">
            
            {/* Bus / Service Selector Card */}
            <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl space-y-3">
              <div className="flex items-center justify-between border-b border-charcoal-800 pb-2">
                <span className="text-xs font-bold text-ivory-200 uppercase font-mono tracking-wider flex items-center space-x-1.5">
                  <Bus className="w-4 h-4 text-gold-400" />
                  <span>Select Active Bus Service</span>
                </span>
                <span className="text-xs text-charcoal-400 font-mono">Date: {today}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {trips.filter((t) => t.travelDate === today && t.status !== 'cancelled').map((trip) => (
                  <button
                    key={trip.id}
                    type="button"
                    onClick={() => {
                      setSelectedTrip(trip);
                      setSelectedSeats([]);
                    }}
                    className={`p-3 rounded-xl border text-left transition ${
                      selectedTrip?.id === trip.id
                        ? 'bg-burgundy-950/40 border-gold-400 text-ivory-100 ring-1 ring-gold-400 shadow-md'
                        : 'bg-charcoal-950 border-charcoal-800 text-charcoal-300 hover:border-charcoal-700'
                    }`}
                  >
                    <div className="text-xs font-bold text-gold-400 font-mono">{trip.busNumber}</div>
                    <div className="text-xs font-semibold text-ivory-100 mt-0.5">{trip.routeName}</div>
                    <div className="text-[10px] text-charcoal-400 mt-1 flex justify-between font-mono">
                      <span>{trip.departureTime}</span>
                      <span className="text-emerald-400 font-bold">{trip.availableSeatsCount} left</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Seat Map */}
            {selectedTrip && (
              <SeatLayout
                seats={selectedTrip.seats}
                selectedSeatNumbers={selectedSeats}
                onToggleSeat={handleToggleSeat}
              />
            )}
          </div>

          {/* Right 1 Col: Walk-in Passenger Details & Payment */}
          <div className="space-y-5">
            <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl space-y-4">
              <div className="border-b border-charcoal-800 pb-3">
                <h3 className="text-sm font-bold text-ivory-100 flex items-center space-x-2">
                  <Receipt className="w-4 h-4 text-rose-400" />
                  <span>Spot Counter Billing</span>
                </h3>
                <p className="text-[11px] text-charcoal-400">
                  Collect cash or scan UPI for instant physical boarding pass
                </p>
              </div>

              <form onSubmit={handleIssueCounterTicket} className="space-y-3.5 text-xs">
                <div>
                  <label className="block text-charcoal-300 font-semibold mb-1">
                    Primary Passenger Name:
                  </label>
                  <input
                    type="text"
                    required
                    value={passengerName}
                    onChange={(e) => setPassengerName(e.target.value)}
                    placeholder="e.g. Anand Sharma"
                    className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl p-2.5 text-ivory-100 focus:outline-none focus:border-gold-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-charcoal-300 font-semibold mb-1">Phone:</label>
                    <input
                      type="tel"
                      value={passengerPhone}
                      onChange={(e) => setPassengerPhone(e.target.value)}
                      className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl p-2 text-ivory-100 font-mono focus:outline-none focus:border-gold-500"
                    />
                  </div>
                  <div>
                    <label className="block text-charcoal-300 font-semibold mb-1">Gender:</label>
                    <select
                      value={passengerGender}
                      onChange={(e) => setPassengerGender(e.target.value as any)}
                      className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl p-2 text-ivory-100 focus:outline-none focus:border-gold-500"
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Selected Seats summary */}
                <div className="bg-charcoal-950 border border-charcoal-800 rounded-xl p-3 space-y-1.5 font-mono text-[11px]">
                  <div className="flex justify-between text-charcoal-400">
                    <span>Selected Seats:</span>
                    <strong className="text-gold-400">
                      {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}
                    </strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Subtotal:</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>GST (5%):</span>
                    <span>₹{gst.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="border-t border-charcoal-800 pt-1.5 flex justify-between font-bold text-sm text-ivory-100">
                    <span>Grand Total:</span>
                    <span className="text-gold-400">{formatCurrency(grandTotal)}</span>
                  </div>
                </div>

                {/* Counter Payment Mode */}
                <div>
                  <label className="block text-charcoal-300 font-semibold mb-1">Payment Collected:</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['cash', 'upi', 'card'].map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setPaymentMode(mode as any)}
                        className={`py-2 rounded-lg border text-center font-bold text-xs uppercase transition ${
                          paymentMode === mode
                            ? 'bg-forest-950 border-forest-500 text-forest-300'
                            : 'bg-charcoal-950 border-charcoal-800 text-charcoal-400'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={selectedSeats.length === 0}
                  className="w-full py-3 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 disabled:opacity-40 text-ivory-100 font-bold text-xs transition shadow-lg flex items-center justify-center space-x-2"
                >
                  <Printer className="w-4 h-4" />
                  <span>Collect {formatCurrency(grandTotal)} & Print Ticket</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: SEARCH, LOOKUP & CANCEL BOOKINGS */}
      {activeSubTab === 'search_bookings' && (
        <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-charcoal-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-ivory-100 flex items-center space-x-2">
                <Search className="w-4 h-4 text-gold-400" />
                <span>Counter Reservation Lookup & Customer Assistance</span>
              </h3>
              <p className="text-xs text-charcoal-400">
                Search reservations by PNR, passenger name, or phone number to re-print boarding passes or process counter refunds
              </p>
            </div>

            <div className="w-full sm:w-72">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search PNR, Name, Phone..."
                className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-charcoal-800 text-xs">
              <thead>
                <tr className="text-charcoal-400 uppercase font-mono text-[10px]">
                  <th className="py-2.5 text-left">PNR</th>
                  <th className="py-2.5 text-left">Passenger</th>
                  <th className="py-2.5 text-left">Bus & Route</th>
                  <th className="py-2.5 text-left">Seats</th>
                  <th className="py-2.5 text-left">Paid</th>
                  <th className="py-2.5 text-left">Status</th>
                  <th className="py-2.5 text-left">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-800/60 font-mono">
                {searchedBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-charcoal-850/50">
                    <td className="py-3 font-bold text-gold-400">{b.pnr}</td>
                    <td className="py-3 font-sans text-ivory-100 font-semibold">
                      {b.customerName}
                      <div className="text-[10px] text-charcoal-500 font-mono">{b.customerPhone}</div>
                    </td>
                    <td className="py-3 font-sans text-charcoal-300">
                      <div>{b.routeName}</div>
                      <span className="text-[10px] font-mono text-ivory-200">{b.busNumber}</span>
                    </td>
                    <td className="py-3 font-bold text-ivory-100">{b.seatNumbers.join(', ')}</td>
                    <td className="py-3">
                      ₹{b.fareBreakdown.totalAmount}
                      <span className="block text-[9px] uppercase text-charcoal-500">{b.paymentMethod}</span>
                    </td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        b.bookingStatus === 'confirmed'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                          : 'bg-burgundy-950 text-burgundy-400 border border-burgundy-800'
                      }`}>
                        {b.bookingStatus}
                      </span>
                    </td>
                    <td className="py-3 font-sans">
                      <div className="flex items-center space-x-1.5">
                        <button
                          type="button"
                          onClick={() => setIssuedBooking(b)}
                          className="px-2.5 py-1 rounded bg-charcoal-800 hover:bg-charcoal-700 text-ivory-100 text-[10px] font-bold transition flex items-center space-x-1"
                        >
                          <Printer className="w-3 h-3 text-gold-400" />
                          <span>Print Pass</span>
                        </button>
                        {b.bookingStatus === 'confirmed' && (
                          <button
                            type="button"
                            onClick={() => handleCancelCounterBooking(b.id)}
                            className="px-2.5 py-1 rounded bg-burgundy-950 text-burgundy-400 hover:bg-burgundy-900 text-[10px] font-bold transition"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: TERMINAL PLATFORM BAYS & PAS ANNOUNCEMENT SYSTEM */}
      {activeSubTab === 'bay_pids' && (
        <TerminalBayManager />
      )}

      {/* Reusable Print Ticket Modal */}
      {issuedBooking && (
        <ETicketModal
          booking={issuedBooking}
          onClose={() => setIssuedBooking(null)}
        />
      )}
    </div>
  );
};
