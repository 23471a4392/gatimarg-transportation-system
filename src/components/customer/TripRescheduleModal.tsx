import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { Booking, Trip } from '../../types';
import { FareCalculatorEngine } from '../../services/fareCalculator';
import { 
  X, 
  Calendar, 
  Bus, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  Sparkles,
  RefreshCw,
  Clock,
  Ticket
} from 'lucide-react';

interface TripRescheduleModalProps {
  booking: Booking;
  onClose: () => void;
  onSuccess: (updatedBooking: Booking) => void;
}

export const TripRescheduleModal: React.FC<TripRescheduleModalProps> = ({
  booking,
  onClose,
  onSuccess,
}) => {
  const { trips, store } = useStore();

  // Dates options (Today, Tomorrow, Day After Tomorrow, +3, +4 days)
  const today = new Date();
  const dateOptions = Array.from({ length: 5 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    return d.toISOString().split('T')[0];
  });

  const [selectedDate, setSelectedDate] = useState<string>(dateOptions[1] || booking.travelDate);
  const [selectedTargetTrip, setSelectedTargetTrip] = useState<Trip | null>(null);
  const [selectedNewSeats, setSelectedNewSeats] = useState<string[]>([]);
  const [rescheduleReason, setRescheduleReason] = useState('Change of family travel schedule');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [rescheduledBooking, setRescheduledBooking] = useState<Booking | null>(null);

  // Filter available alternative trips on the target date for the same source/dest
  const matchingTrips = trips.filter((t) => {
    const matchesSource = t.sourceCity.toLowerCase() === booking.sourceCity.toLowerCase();
    const matchesDest = t.destinationCity.toLowerCase() === booking.destinationCity.toLowerCase();
    const matchesDate = t.travelDate === selectedDate;
    const notOriginal = t.id !== booking.tripId;
    return matchesSource && matchesDest && matchesDate && notOriginal && t.status !== 'cancelled';
  });

  const seatCountRequired = booking.seatNumbers.length;

  const handleToggleSeat = (seatNum: string) => {
    if (selectedNewSeats.includes(seatNum)) {
      setSelectedNewSeats(selectedNewSeats.filter((s) => s !== seatNum));
    } else {
      if (selectedNewSeats.length >= seatCountRequired) {
        alert(`You need to select exactly ${seatCountRequired} seat(s) to match your original booking.`);
        return;
      }
      setSelectedNewSeats([...selectedNewSeats, seatNum]);
    }
  };

  // Fare calculations
  const originalFare = booking.fareBreakdown.totalAmount;
  const newBaseFare = selectedTargetTrip ? selectedTargetTrip.baseFare * seatCountRequired : 0;
  const newGst = Math.round(newBaseFare * 0.05);
  const newTotalFare = newBaseFare + newGst;

  const adjustment = FareCalculatorEngine.calculateRescheduleAdjustment(
    originalFare,
    newTotalFare,
    `${booking.travelDate}T20:00:00`
  );

  const handleConfirmReschedule = () => {
    if (!selectedTargetTrip) {
      setErrorMsg('Please select an alternative bus trip.');
      return;
    }
    if (selectedNewSeats.length !== seatCountRequired) {
      setErrorMsg(`Please select exactly ${seatCountRequired} seat(s) on the new bus.`);
      return;
    }

    const res = store.rescheduleBooking({
      originalBookingId: booking.id,
      targetTripId: selectedTargetTrip.id,
      newTravelDate: selectedDate,
      selectedNewSeatNumbers: selectedNewSeats,
      reason: rescheduleReason,
    });

    if (res.success && res.updatedBooking) {
      setRescheduledBooking(res.updatedBooking);
      onSuccess(res.updatedBooking);
    } else {
      setErrorMsg(res.error || 'Rescheduling could not be processed.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-charcoal-900 border border-charcoal-750 rounded-2xl shadow-2xl text-ivory-100 overflow-hidden animate-in fade-in-50 duration-150">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-charcoal-800 bg-charcoal-950/60">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-burgundy-950 border border-burgundy-700 flex items-center justify-center text-gold-400 shadow-md">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-ivory-100 flex items-center space-x-2">
                <span>Reschedule Booking — {booking.pnr}</span>
              </h2>
              <p className="text-xs text-charcoal-400 font-mono">
                {booking.routeName} &bull; Currently Scheduled: {booking.travelDate} ({booking.departureTime})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-charcoal-400 hover:text-ivory-100 hover:bg-charcoal-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          
          {rescheduledBooking ? (
            /* Success State */
            <div className="p-5 rounded-xl bg-emerald-950/80 border border-emerald-700 text-center space-y-4 animate-in zoom-in-95">
              <div className="w-14 h-14 rounded-full bg-emerald-900/60 border border-emerald-600 flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-ivory-100">Journey Rescheduled Successfully!</h3>
                <p className="text-xs text-emerald-300 font-mono mt-1">
                  Updated Reference: {rescheduledBooking.pnr}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-charcoal-900 border border-emerald-800/80 text-left text-xs space-y-2 font-mono">
                <div className="flex justify-between">
                  <span className="text-charcoal-400">Route:</span>
                  <span className="text-ivory-100 font-sans font-bold">{rescheduledBooking.routeName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-400">New Travel Date:</span>
                  <span className="text-gold-400 font-bold">{rescheduledBooking.travelDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-400">Departure:</span>
                  <span className="text-ivory-100">{rescheduledBooking.departureTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-400">New Assigned Bus:</span>
                  <span className="text-ivory-100">{rescheduledBooking.busNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-400">Reserved Seats:</span>
                  <span className="text-emerald-400 font-bold">{rescheduledBooking.seatNumbers.join(', ')}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-ivory-100 font-bold text-xs shadow-md transition"
              >
                Close & View Updated E-Ticket
              </button>
            </div>
          ) : (
            /* Multi-step Form */
            <>
              {errorMsg && (
                <div className="p-3 rounded-xl bg-burgundy-950 border border-burgundy-700 text-xs text-burgundy-200 flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4 text-burgundy-400 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Step 1: Pick New Travel Date */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-gold-400 uppercase tracking-wider font-mono flex items-center space-x-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Step 1: Choose New Travel Date</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {dateOptions.map((dateStr) => {
                    const isSelected = selectedDate === dateStr;
                    const d = new Date(dateStr);
                    const label = d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
                    return (
                      <button
                        key={dateStr}
                        type="button"
                        onClick={() => {
                          setSelectedDate(dateStr);
                          setSelectedTargetTrip(null);
                          setSelectedNewSeats([]);
                          setErrorMsg(null);
                        }}
                        className={`p-2.5 rounded-xl border text-center transition ${
                          isSelected
                            ? 'bg-burgundy-950 border-gold-400 text-ivory-100 ring-1 ring-gold-400 shadow-md'
                            : 'bg-charcoal-950 border-charcoal-800 text-charcoal-300 hover:border-charcoal-700'
                        }`}
                      >
                        <div className="text-[10px] uppercase font-mono text-charcoal-400">{d.toLocaleDateString('en-IN', { weekday: 'short' })}</div>
                        <div className="text-xs font-bold mt-0.5">{d.getDate()} {d.toLocaleDateString('en-IN', { month: 'short' })}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Select Matching Alternative Trip */}
              <div className="space-y-2 pt-3 border-t border-charcoal-800">
                <label className="block text-xs font-bold text-gold-400 uppercase tracking-wider font-mono flex items-center space-x-1.5">
                  <Bus className="w-3.5 h-3.5" />
                  <span>Step 2: Select Available Bus on {selectedDate}</span>
                </label>

                {matchingTrips.length === 0 ? (
                  <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 text-center text-xs text-charcoal-400">
                    No alternative scheduled trips found on this date. Please select another travel date above.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {matchingTrips.map((trip) => {
                      const isSelected = selectedTargetTrip?.id === trip.id;
                      return (
                        <div
                          key={trip.id}
                          onClick={() => {
                            setSelectedTargetTrip(trip);
                            setSelectedNewSeats([]);
                            setErrorMsg(null);
                          }}
                          className={`p-3.5 rounded-xl border cursor-pointer transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                            isSelected
                              ? 'bg-burgundy-950/40 border-gold-400 ring-1 ring-gold-400 shadow-md'
                              : 'bg-charcoal-950 border-charcoal-800 hover:border-charcoal-700'
                          }`}
                        >
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="text-xs font-bold text-ivory-100">{trip.busType}</span>
                              <span className="text-[10px] font-mono text-gold-400 bg-charcoal-900 px-1.5 py-0.5 rounded">
                                {trip.busNumber}
                              </span>
                            </div>
                            <div className="text-[11px] text-charcoal-400 font-mono flex items-center space-x-3 mt-1">
                              <span className="flex items-center space-x-1">
                                <Clock className="w-3 h-3 text-gold-400" />
                                <span>Departs: {trip.departureTime}</span>
                              </span>
                              <span>&bull;</span>
                              <span>Arrives: {trip.arrivalTime}</span>
                              <span>&bull;</span>
                              <span className="text-emerald-400">{trip.availableSeatsCount} seats available</span>
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <div className="text-sm font-bold text-gold-400 font-mono">
                              ₹{trip.baseFare} <span className="text-[10px] text-charcoal-400 font-sans font-normal">/ seat</span>
                            </div>
                            <span className={`text-[10px] font-bold ${isSelected ? 'text-gold-400' : 'text-charcoal-400'}`}>
                              {isSelected ? '✓ Selected' : 'Click to Select'}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Step 3: Choose Seats on New Bus */}
              {selectedTargetTrip && (
                <div className="space-y-2 pt-3 border-t border-charcoal-800">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono flex items-center space-x-1.5">
                      <Ticket className="w-3.5 h-3.5" />
                      <span>Step 3: Pick {seatCountRequired} Seat(s) on New Bus</span>
                    </label>
                    <span className="text-xs font-mono text-charcoal-300">
                      Selected: <strong className="text-gold-400">{selectedNewSeats.length}</strong> / {seatCountRequired}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800">
                    <div className="grid grid-cols-6 sm:grid-cols-9 gap-2">
                      {selectedTargetTrip.seats.map((seat) => {
                        const isChosen = selectedNewSeats.includes(seat.seatNumber);
                        const isAvailable = seat.state === 'available';

                        return (
                          <button
                            key={seat.seatNumber}
                            type="button"
                            disabled={!isAvailable}
                            onClick={() => handleToggleSeat(seat.seatNumber)}
                            className={`p-2 rounded-lg text-xs font-bold font-mono transition text-center ${
                              isChosen
                                ? 'bg-gold-500 text-charcoal-950 shadow-md ring-2 ring-gold-300'
                                : isAvailable
                                ? 'bg-charcoal-800 hover:bg-charcoal-700 text-ivory-100 border border-charcoal-700'
                                : 'bg-charcoal-900 text-charcoal-600 border border-charcoal-850 cursor-not-allowed line-through'
                            }`}
                          >
                            {seat.seatNumber}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Fare Difference Breakdown */}
              {selectedTargetTrip && selectedNewSeats.length === seatCountRequired && (
                <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-2 text-xs font-mono">
                  <div className="font-bold text-ivory-100 border-b border-charcoal-800 pb-1.5">
                    Fare Comparison & Reschedule Adjustment:
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Original Booking Total:</span>
                    <span className="text-ivory-100">₹{originalFare}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>New Trip Base Fare + GST:</span>
                    <span className="text-ivory-100">₹{newTotalFare}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Convenience / Reschedule Fee:</span>
                    <span className="text-ivory-100">₹{adjustment.rescheduleFee}</span>
                  </div>

                  <div className="pt-2 border-t border-charcoal-800 flex justify-between font-bold text-sm">
                    {adjustment.additionalPaymentRequired > 0 ? (
                      <>
                        <span className="text-gold-400">Net Additional Payable:</span>
                        <span className="text-gold-400">₹{adjustment.additionalPaymentRequired}</span>
                      </>
                    ) : (
                      <>
                        <span className="text-emerald-400">Refund Credit to Source:</span>
                        <span className="text-emerald-400">₹{adjustment.refundVoucherCredit}</span>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-end space-x-3 pt-3 border-t border-charcoal-800">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl border border-charcoal-700 text-charcoal-300 text-xs font-semibold hover:bg-charcoal-800 transition"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={!selectedTargetTrip || selectedNewSeats.length !== seatCountRequired}
                  onClick={handleConfirmReschedule}
                  className={`px-5 py-2 rounded-xl text-xs font-bold shadow-md transition flex items-center space-x-1.5 ${
                    selectedTargetTrip && selectedNewSeats.length === seatCountRequired
                      ? 'bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100'
                      : 'bg-charcoal-800 text-charcoal-500 cursor-not-allowed'
                  }`}
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Confirm Reschedule & Transfer Seats</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
