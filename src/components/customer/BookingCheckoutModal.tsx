import React, { useState } from 'react';
import { Trip, PassengerDetails, BoardingPoint, Booking } from '../../types';
import { useStore } from '../../hooks/useStore';
import { formatCurrency } from '../../utils/formatters';
import {
  X,
  CreditCard,
  QrCode,
  ShieldCheck,
  User,
  Phone,
  Mail,
  MapPin,
  Check,
  AlertCircle,
  ArrowRight,
  Lock,
} from 'lucide-react';

interface BookingCheckoutModalProps {
  trip: Trip;
  selectedSeatNumbers: string[];
  onClose: () => void;
  onSuccess: (booking: Booking) => void;
}

export const BookingCheckoutModal: React.FC<BookingCheckoutModalProps> = ({
  trip,
  selectedSeatNumbers,
  onClose,
  onSuccess,
}) => {
  const { currentUser, store, routes } = useStore();
  const route = routes.find((r) => r.id === trip.routeId);

  // Initialize passenger list based on selected seats
  const [passengers, setPassengers] = useState<PassengerDetails[]>(
    selectedSeatNumbers.map((seatNum, idx) => ({
      name: idx === 0 && currentUser ? currentUser.name : '',
      age: 28,
      gender: 'male',
      phone: idx === 0 && currentUser ? currentUser.phone : '+91 ',
      email: idx === 0 && currentUser ? currentUser.email : '',
    }))
  );

  // Boarding & Dropping points
  const [boardingPointName, setBoardingPointName] = useState(
    trip.stopProgress[0]?.stopName || 'Central Bus Station'
  );
  const [droppingPointName, setDroppingPointName] = useState(
    trip.stopProgress[trip.stopProgress.length - 1]?.stopName || 'Destination Terminal'
  );

  // Payment method
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking' | 'cash'>('upi');
  const [upiId, setUpiId] = useState('user@oksbi');
  const [processing, setProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Fare calculations
  const selectedSeats = trip.seats.filter((s) => selectedSeatNumbers.includes(s.seatNumber));
  const subtotal = selectedSeats.reduce((acc, s) => acc + s.fare, 0);
  const gstAmount = Math.round(subtotal * 0.05);
  const totalAmount = subtotal + gstAmount;

  // Guest Check (Requirement #2: LOGIN IS REQUIRED FOR BOOKING)
  if (!currentUser) {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-charcoal-900 border border-burgundy-700/60 rounded-xl p-6 text-center shadow-2xl space-y-4 text-ivory-100">
          <div className="w-12 h-12 rounded-full bg-burgundy-950 border border-burgundy-600 flex items-center justify-center mx-auto text-gold-400">
            <Lock className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold">Authentication Required</h3>
          <p className="text-xs text-charcoal-300 leading-relaxed">
            Guest users can search schedules, but a verified passenger or staff account is strictly required to hold seats, process payment, and issue verified E-tickets.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-2.5">
            <button
              onClick={onClose}
              className="px-3.5 py-2 rounded-lg border border-charcoal-700 text-charcoal-300 text-xs hover:bg-charcoal-800"
            >
              Cancel
            </button>
            <a
              href="/login"
              className="px-4 py-2 rounded-lg bg-charcoal-800 hover:bg-charcoal-750 text-ivory-100 border border-charcoal-700 text-xs font-bold transition"
            >
              Login / Sign In
            </a>
            <a
              href="/signup"
              className="px-4 py-2 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 border border-burgundy-600 text-xs font-bold shadow-md flex items-center space-x-1.5"
            >
              <span>Sign Up / Create Account</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  const handlePassengerChange = (index: number, field: keyof PassengerDetails, value: any) => {
    const updated = [...passengers];
    updated[index] = { ...updated[index], [field]: value };
    setPassengers(updated);
  };

  const handleConfirmPayment = () => {
    // Validate inputs
    for (let i = 0; i < passengers.length; i++) {
      if (!passengers[i].name.trim()) {
        setErrorMsg(`Please enter passenger name for Seat ${selectedSeatNumbers[i]}`);
        return;
      }
    }

    setProcessing(true);
    setErrorMsg('');

    // Simulate swift gateway handshake
    setTimeout(() => {
      const boardingPoint: BoardingPoint = {
        name: boardingPointName,
        time: trip.departureTime,
        landmark: 'Main Highway Pickup Point',
      };
      const droppingPoint: BoardingPoint = {
        name: droppingPointName,
        time: trip.arrivalTime,
        landmark: 'Central Drop Stand',
      };

      const result = store.createBooking({
        tripId: trip.id,
        seatNumbers: selectedSeatNumbers,
        passengers,
        boardingPoint,
        droppingPoint,
        paymentMethod,
        bookedByRole: currentUser.role === 'receptionist' ? 'receptionist' : 'customer',
      });

      setProcessing(false);

      if (result.success && result.booking) {
        onSuccess(result.booking);
      } else {
        setErrorMsg(result.error || 'Failed to confirm booking');
      }
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-charcoal-900 border border-charcoal-800 rounded-2xl shadow-2xl text-ivory-100 overflow-hidden animate-in fade-in-50 zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="bg-charcoal-950 px-6 py-4 border-b border-charcoal-800 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-ivory-100 flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-gold-400" />
              <span>Checkout & Boarding Verification</span>
            </h3>
            <p className="text-xs text-charcoal-400">
              Trip: <strong className="text-ivory-200">{trip.routeName}</strong> &bull; Bus {trip.busNumber}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-charcoal-400 hover:text-ivory-100 hover:bg-charcoal-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto text-xs">
          
          {errorMsg && (
            <div className="p-3 rounded-lg bg-burgundy-950 border border-burgundy-700 text-burgundy-300 flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Passenger Information Inputs */}
          <div className="space-y-3">
            <h4 className="font-bold text-ivory-200 uppercase tracking-wider font-mono text-[11px]">
              1. Passenger Details ({passengers.length} Seat{passengers.length > 1 ? 's' : ''})
            </h4>

            {passengers.map((p, idx) => (
              <div
                key={idx}
                className="bg-charcoal-950 border border-charcoal-800 rounded-xl p-3.5 space-y-3"
              >
                <div className="flex items-center justify-between text-xs font-bold text-gold-400">
                  <span>Passenger #{idx + 1}</span>
                  <span className="bg-charcoal-800 px-2 py-0.5 rounded font-mono border border-charcoal-700">
                    Seat: {selectedSeatNumbers[idx]}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] text-charcoal-400 mb-1">Full Legal Name</label>
                    <input
                      type="text"
                      required
                      value={p.name}
                      onChange={(e) => handlePassengerChange(idx, 'name', e.target.value)}
                      placeholder="e.g. Ramesh Chandra"
                      className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-3 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] text-charcoal-400 mb-1">Age</label>
                      <input
                        type="number"
                        min={1}
                        max={100}
                        value={p.age}
                        onChange={(e) => handlePassengerChange(idx, 'age', parseInt(e.target.value, 10))}
                        className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2 py-1.5 text-xs text-ivory-100 text-center focus:outline-none focus:border-gold-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-charcoal-400 mb-1">Gender</label>
                      <select
                        value={p.gender}
                        onChange={(e) => handlePassengerChange(idx, 'gender', e.target.value)}
                        className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>

                {idx === 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    <div>
                      <label className="block text-[11px] text-charcoal-400 mb-1">Mobile Number (for SMS & OTP)</label>
                      <input
                        type="tel"
                        value={p.phone}
                        onChange={(e) => handlePassengerChange(idx, 'phone', e.target.value)}
                        placeholder="+91 98490 00000"
                        className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-3 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-charcoal-400 mb-1">Email ID (for E-Ticket)</label>
                      <input
                        type="email"
                        value={p.email}
                        onChange={(e) => handlePassengerChange(idx, 'email', e.target.value)}
                        placeholder="passenger@domain.com"
                        className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-3 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Boarding & Dropping Selector */}
          <div className="space-y-3">
            <h4 className="font-bold text-ivory-200 uppercase tracking-wider font-mono text-[11px]">
              2. Boarding & Dropping Points
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-charcoal-950 border border-charcoal-800 rounded-xl p-3">
                <label className="block text-[11px] font-semibold text-burgundy-400 mb-1">
                  Boarding Point ({trip.departureTime})
                </label>
                <select
                  value={boardingPointName}
                  onChange={(e) => setBoardingPointName(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-3 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                >
                  {trip.stopProgress.slice(0, 3).map((s) => (
                    <option key={s.stopId} value={s.stopName}>
                      {s.stopName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="bg-charcoal-950 border border-charcoal-800 rounded-xl p-3">
                <label className="block text-[11px] font-semibold text-forest-600 mb-1">
                  Dropping Point ({trip.arrivalTime})
                </label>
                <select
                  value={droppingPointName}
                  onChange={(e) => setDroppingPointName(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-3 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                >
                  {trip.stopProgress.slice(-3).map((s) => (
                    <option key={s.stopId} value={s.stopName}>
                      {s.stopName}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Payment Selection */}
          <div className="space-y-3">
            <h4 className="font-bold text-ivory-200 uppercase tracking-wider font-mono text-[11px]">
              3. Payment Method
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`p-3 rounded-xl border text-center transition ${
                  paymentMethod === 'upi'
                    ? 'border-gold-400 bg-gold-950/30 text-gold-300 font-bold'
                    : 'border-charcoal-800 bg-charcoal-950 text-charcoal-400 hover:border-charcoal-700'
                }`}
              >
                <div className="font-mono text-xs">UPI / QR</div>
                <div className="text-[10px] text-charcoal-400">GPay, PhonePe</div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-3 rounded-xl border text-center transition ${
                  paymentMethod === 'card'
                    ? 'border-gold-400 bg-gold-950/30 text-gold-300 font-bold'
                    : 'border-charcoal-800 bg-charcoal-950 text-charcoal-400 hover:border-charcoal-700'
                }`}
              >
                <div className="font-mono text-xs">Card (Debit/Credit)</div>
                <div className="text-[10px] text-charcoal-400">Visa, RuPay, MC</div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('netbanking')}
                className={`p-3 rounded-xl border text-center transition ${
                  paymentMethod === 'netbanking'
                    ? 'border-gold-400 bg-gold-950/30 text-gold-300 font-bold'
                    : 'border-charcoal-800 bg-charcoal-950 text-charcoal-400 hover:border-charcoal-700'
                }`}
              >
                <div className="font-mono text-xs">Net Banking</div>
                <div className="text-[10px] text-charcoal-400">All Major Banks</div>
              </button>

              {currentUser.role === 'receptionist' && (
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cash')}
                  className={`p-3 rounded-xl border text-center transition ${
                    paymentMethod === 'cash'
                      ? 'border-forest-400 bg-forest-950/30 text-forest-300 font-bold'
                      : 'border-charcoal-800 bg-charcoal-950 text-charcoal-400 hover:border-charcoal-700'
                  }`}
                >
                  <div className="font-mono text-xs">Cash at Counter</div>
                  <div className="text-[10px] text-charcoal-400">Desk Collection</div>
                </button>
              )}
            </div>

            {paymentMethod === 'upi' && (
              <div className="p-3 rounded-xl bg-charcoal-950 border border-charcoal-800 flex items-center justify-between">
                <div>
                  <span className="text-charcoal-400 block text-[10px]">Instant UPI Handle:</span>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="bg-transparent border-b border-charcoal-700 text-ivory-100 font-mono text-xs focus:outline-none focus:border-gold-400 mt-1"
                  />
                </div>
                <div className="text-[10px] text-emerald-400 font-mono bg-emerald-950/60 px-2 py-1 rounded border border-emerald-800">
                  Instant Auto-Verify
                </div>
              </div>
            )}
          </div>

          {/* Fare Summary Breakdown */}
          <div className="bg-charcoal-950 border border-charcoal-800 rounded-xl p-4 space-y-2 text-xs">
            <div className="flex justify-between text-charcoal-400">
              <span>Base Fare ({selectedSeatNumbers.length} Seat{selectedSeatNumbers.length > 1 ? 's' : ''}):</span>
              <span>₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-charcoal-400">
              <span>Government GST (5% Passenger Transport Service):</span>
              <span>₹{gstAmount.toLocaleString('en-IN')}</span>
            </div>
            <div className="border-t border-charcoal-800 pt-2 flex justify-between items-center text-sm font-bold text-ivory-100">
              <span>Total Payable Amount:</span>
              <span className="text-gold-400 text-base">{formatCurrency(totalAmount)}</span>
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div className="bg-charcoal-950 px-6 py-4 border-t border-charcoal-800 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-charcoal-700 text-charcoal-300 text-xs font-semibold hover:bg-charcoal-800"
          >
            Back to Seat Map
          </button>

          <button
            type="button"
            disabled={processing}
            onClick={handleConfirmPayment}
            className="px-6 py-2.5 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 text-xs font-bold transition shadow-lg flex items-center space-x-2 disabled:opacity-50"
          >
            <span>
              {processing
                ? 'Authorizing Payment & Reserving Seats...'
                : `Pay ${formatCurrency(totalAmount)} & Confirm E-Ticket`}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
