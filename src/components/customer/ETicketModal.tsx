import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useStore } from '../../hooks/useStore';
import { Booking } from '../../types';
import { formatCurrency, formatActualDateTime } from '../../utils/formatters';
import {
  X,
  Printer,
  Bus,
  CheckCircle2,
  QrCode,
  MapPin,
  Calendar,
  Clock,
  User,
  ShieldCheck,
  Download,
  ArrowLeft,
  Ticket,
  Ban,
} from 'lucide-react';

interface ETicketModalProps {
  booking: Booking;
  onClose?: () => void;
  onBack?: () => void;
}

export const ETicketModal: React.FC<ETicketModalProps> = ({ booking, onClose, onBack }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { store } = useStore();

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = () => {
    window.print();
  };

  const handleCancelTicket = () => {
    const refundAmt = Math.round(booking.fareBreakdown.totalAmount * 0.85);
    const confirmed = window.confirm(
      `Cancel Booking ${booking.pnr}?\n\n• Route: ${booking.routeName}\n• Seats: ${booking.seatNumbers.join(', ')}\n• Net Refund Credited: ₹${refundAmt.toLocaleString('en-IN')}\n\nClick OK to confirm cancellation.`
    );
    if (!confirmed) return;

    const result = store.cancelBooking(booking.id, 'Customer cancelled from E-Ticket');
    if (result.success) {
      alert(`Booking ${booking.pnr} has been cancelled. Net refund of ₹${Math.round(result.refundAmount || refundAmt).toLocaleString('en-IN')} has been processed.`);
    } else {
      alert(result.error || 'Failed to cancel booking');
    }
  };

  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }
    if (onClose) {
      onClose();
      return;
    }
    navigate('/customer/my-bookings');
  };

  const handleBackToMyBookings = () => {
    if (onClose) {
      onClose();
      return;
    }
    navigate('/customer/my-bookings');
  };

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      handleBack();
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-charcoal-900 border border-charcoal-750 rounded-2xl shadow-2xl text-ivory-100 overflow-hidden animate-in fade-in-50 zoom-in-95 duration-150">
        
        {/* Modal Action Bar (Navigation & Controls) - print:hidden */}
        <div className="bg-charcoal-950 px-4 sm:px-6 py-3 border-b border-charcoal-800 flex flex-wrap items-center justify-between gap-2.5 text-xs print:hidden">
          
          {/* Top-Left Back Navigation */}
          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={handleBack}
              className="px-3 py-1.5 rounded-lg bg-charcoal-900 hover:bg-charcoal-800 active:bg-charcoal-750 text-ivory-100 font-semibold border border-charcoal-700 flex items-center space-x-1.5 transition shadow-xs hover:border-gold-500/50"
              title="Return to previous screen"
            >
              <ArrowLeft className="w-4 h-4 text-gold-400" />
              <span>Back</span>
            </button>

            <button
              type="button"
              onClick={handleBackToMyBookings}
              className="px-3 py-1.5 rounded-lg bg-charcoal-900 hover:bg-charcoal-800 text-charcoal-300 hover:text-gold-300 border border-charcoal-800 hover:border-charcoal-700 text-xs font-medium flex items-center space-x-1.5 transition"
              title="Navigate directly to My Bookings"
            >
              <Ticket className="w-3.5 h-3.5 text-gold-400" />
              <span>Back to My Bookings</span>
            </button>
          </div>

          {/* Center Badge */}
          <div className="hidden sm:flex items-center space-x-1.5 font-semibold font-mono text-[11px]">
            {booking.bookingStatus === 'cancelled' ? (
              <div className="flex items-center space-x-1.5 text-burgundy-400">
                <Ban className="w-3.5 h-3.5 text-burgundy-400" />
                <span>CANCELLED TICKET & REFUND RECEIPT</span>
              </div>
            ) : (
              <div className="flex items-center space-x-1.5 text-gold-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>CONFIRMED E-TICKET & BOARDING PASS</span>
              </div>
            )}
          </div>

          {/* Top-Right Action Controls */}
          <div className="flex items-center space-x-2">
            {booking.bookingStatus === 'confirmed' && (
              <button
                type="button"
                onClick={handleCancelTicket}
                className="px-3 py-1.5 rounded-lg bg-burgundy-950 hover:bg-burgundy-900 text-burgundy-300 hover:text-burgundy-200 font-semibold border border-burgundy-800 flex items-center space-x-1.5 transition shadow-xs"
                title="Cancel this ticket reservation and receive net refund"
              >
                <Ban className="w-3.5 h-3.5 text-burgundy-400" />
                <span>Cancel Booking</span>
              </button>
            )}

            <button
              type="button"
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-semibold flex items-center space-x-1.5 transition shadow-sm"
              title="Print official boarding pass"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              className="px-3 py-1.5 rounded-lg bg-charcoal-900 hover:bg-charcoal-800 text-ivory-100 font-semibold border border-charcoal-700 flex items-center space-x-1.5 transition shadow-xs"
              title="Download PDF boarding pass"
            >
              <Download className="w-3.5 h-3.5 text-gold-400" />
              <span>Download PDF</span>
            </button>

            <button
              type="button"
              onClick={handleClose}
              className="p-1.5 rounded-lg text-charcoal-400 hover:text-ivory-100 hover:bg-charcoal-800 transition ml-1"
              title="Close ticket"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Ticket Container */}
        <div id="printable-ticket" className="p-6 sm:p-8 space-y-6 bg-ivory-50 text-charcoal-900">
          
          {/* Cancellation Notice if Cancelled */}
          {booking.bookingStatus === 'cancelled' && (
            <div className="bg-burgundy-100 border-2 border-burgundy-700 rounded-xl p-3.5 text-burgundy-950 text-xs font-semibold flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-xs">
              <div className="flex items-center space-x-2">
                <Ban className="w-5 h-5 text-burgundy-700 shrink-0" />
                <div>
                  <div className="font-bold text-sm text-burgundy-900">RESERVATION CANCELLED & SEATS RELEASED</div>
                  <div className="text-[11px] text-charcoal-700">
                    Cancelled on {booking.cancellationDetails?.cancelledAt || 'N/A'} &bull; Reason: {booking.cancellationDetails?.reason || 'Customer request'}
                  </div>
                </div>
              </div>
              <div className="text-right sm:border-l sm:border-burgundy-300 sm:pl-3">
                <div className="text-[10px] uppercase font-mono text-charcoal-600">Net Refund Credited</div>
                <div className="text-base font-black text-emerald-800 font-mono">
                  {formatCurrency(booking.cancellationDetails?.refundAmount || 0)}
                </div>
              </div>
            </div>
          )}

          {/* Ticket Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b-2 border-charcoal-900 pb-4 gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-burgundy-900 text-gold-400 flex items-center justify-center font-bold shadow-md">
                <Bus className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-black tracking-tight text-burgundy-900">
                  GATIMARG TRANSWAYS
                </h2>
                <p className="text-xs text-charcoal-600 font-medium">
                  {booking.operatorName} &bull; Official Digital Boarding Pass
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <div className="text-xs font-semibold text-charcoal-500 uppercase tracking-wider">
                Booking Reference (PNR)
              </div>
              <div className="text-xl font-black font-mono text-charcoal-950">
                {booking.pnr}
              </div>
              <div className="text-[10px] text-charcoal-500 font-mono">
                Booking ID: {booking.id}
              </div>
            </div>
          </div>

          {/* Route & Journey Banner */}
          <div className="bg-charcoal-900 text-ivory-100 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-gold-400 uppercase tracking-wider font-mono">
                {booking.busType}
              </div>
              <div className="text-lg font-bold mt-0.5">
                {booking.sourceCity} <span className="text-gold-400 mx-1">→</span> {booking.destinationCity}
              </div>
              <div className="text-xs text-charcoal-400 mt-1 flex items-center space-x-3">
                <span>Bus No: <strong className="text-ivory-100 font-mono">{booking.busNumber}</strong></span>
                <span>&bull;</span>
                <span>Travel Date: <strong className="text-ivory-100">{booking.travelDate}</strong></span>
              </div>
            </div>

            <div className="bg-charcoal-800 border border-charcoal-700 rounded-lg px-4 py-2 text-center">
              <div className="text-[10px] text-charcoal-400 uppercase font-mono">Assigned Seats</div>
              <div className="text-xl font-black font-mono text-gold-400">
                {booking.seatNumbers.join(', ')}
              </div>
            </div>
          </div>

          {/* Boarding & Dropping Schedule Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-charcoal-300 py-4 text-xs">
            <div className="space-y-1">
              <div className="flex items-center space-x-1.5 text-burgundy-800 font-bold uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5" />
                <span>Boarding Point</span>
              </div>
              <div className="font-bold text-sm text-charcoal-950">
                {booking.boardingPoint.name}
              </div>
              <div className="text-charcoal-600">
                Landmark: {booking.boardingPoint.landmark}
              </div>
              <div className="text-burgundy-900 font-mono font-bold pt-1">
                Scheduled Departure: {booking.boardingPoint.time}
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center space-x-1.5 text-forest-700 font-bold uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5" />
                <span>Dropping Point</span>
              </div>
              <div className="font-bold text-sm text-charcoal-950">
                {booking.droppingPoint.name}
              </div>
              <div className="text-charcoal-600">
                Landmark: {booking.droppingPoint.landmark}
              </div>
              <div className="text-forest-800 font-mono font-bold pt-1">
                Estimated Arrival: {booking.droppingPoint.time}
              </div>
            </div>
          </div>

          {/* Passenger Details Table */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-600 mb-2 font-mono">
              Passenger Manifest Details ({booking.passengers.length} Traveler{booking.passengers.length > 1 ? 's' : ''})
            </h4>
            <div className="border border-charcoal-300 rounded-lg overflow-hidden text-xs">
              <table className="min-w-full divide-y divide-charcoal-300">
                <thead className="bg-charcoal-100 text-charcoal-700 font-bold">
                  <tr>
                    <th className="px-3 py-2 text-left">#</th>
                    <th className="px-3 py-2 text-left">Passenger Name</th>
                    <th className="px-3 py-2 text-left">Age / Gender</th>
                    <th className="px-3 py-2 text-left">Seat</th>
                    <th className="px-3 py-2 text-left">Boarding Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal-200 bg-white">
                  {booking.passengers.map((p, idx) => (
                    <tr key={idx}>
                      <td className="px-3 py-2 font-mono text-charcoal-500">{idx + 1}</td>
                      <td className="px-3 py-2 font-semibold text-charcoal-900">{p.name}</td>
                      <td className="px-3 py-2 capitalize">{p.age} yrs / {p.gender}</td>
                      <td className="px-3 py-2 font-mono font-bold text-burgundy-900">
                        {booking.seatNumbers[idx] || booking.seatNumbers[0]}
                      </td>
                      <td className="px-3 py-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          booking.boardingStatus === 'boarded'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                          {booking.boardingStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* QR Code & Payment Verification Bottom Strip */}
          <div className="border-t-2 border-dashed border-charcoal-400 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* SVG Visual QR Code Simulation */}
            <div className="flex items-center space-x-4 bg-white p-3 rounded-xl border border-charcoal-300 shadow-xs">
              <div className="w-24 h-24 bg-white p-1 border border-charcoal-400 rounded-lg flex items-center justify-center">
                {/* Clean inline SVG QR code pattern representing verification string */}
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <rect width="100" height="100" fill="white" />
                  {/* Outer corner boxes */}
                  <rect x="5" y="5" width="28" height="28" fill="black" />
                  <rect x="9" y="9" width="20" height="20" fill="white" />
                  <rect x="13" y="13" width="12" height="12" fill="black" />

                  <rect x="67" y="5" width="28" height="28" fill="black" />
                  <rect x="71" y="9" width="20" height="20" fill="white" />
                  <rect x="75" y="13" width="12" height="12" fill="black" />

                  <rect x="5" y="67" width="28" height="28" fill="black" />
                  <rect x="9" y="71" width="20" height="20" fill="white" />
                  <rect x="13" y="75" width="12" height="12" fill="black" />

                  {/* QR Matrix Bits */}
                  <rect x="38" y="10" width="8" height="8" fill="black" />
                  <rect x="50" y="10" width="8" height="8" fill="black" />
                  <rect x="38" y="24" width="8" height="8" fill="black" />
                  <rect x="50" y="24" width="8" height="8" fill="black" />

                  <rect x="10" y="38" width="8" height="8" fill="black" />
                  <rect x="22" y="38" width="8" height="8" fill="black" />
                  <rect x="38" y="38" width="24" height="24" fill="black" />
                  <rect x="42" y="42" width="16" height="16" fill="white" />
                  <rect x="46" y="46" width="8" height="8" fill="black" />
                  <rect x="68" y="38" width="8" height="8" fill="black" />
                  <rect x="80" y="38" width="8" height="8" fill="black" />

                  <rect x="38" y="68" width="8" height="8" fill="black" />
                  <rect x="50" y="68" width="8" height="8" fill="black" />
                  <rect x="38" y="80" width="8" height="8" fill="black" />
                  <rect x="50" y="80" width="8" height="8" fill="black" />
                  <rect x="68" y="68" width="20" height="8" fill="black" />
                  <rect x="68" y="80" width="8" height="12" fill="black" />
                  <rect x="80" y="80" width="12" height="12" fill="black" />
                </svg>
              </div>

              <div className="space-y-1 text-left">
                <div className="text-xs font-bold text-charcoal-900 flex items-center space-x-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Conductor Scannable QR</span>
                </div>
                <p className="text-[10px] text-charcoal-500 font-mono max-w-[160px] break-all leading-tight">
                  {booking.qrCodeData}
                </p>
                <div className="text-[10px] text-charcoal-600 pt-0.5">
                  Booked on: {formatActualDateTime(booking.bookedAt)}
                </div>
              </div>
            </div>

            {/* Financial Fare Summary */}
            <div className="text-left sm:text-right space-y-1 text-xs">
              <div className="text-charcoal-600">
                Payment Mode:{' '}
                <span className="font-semibold uppercase text-charcoal-900">
                  {booking.paymentMethod}
                </span>
              </div>
              <div className="text-charcoal-600 font-mono text-[11px]">
                Txn ID: {booking.paymentTransactionId}
              </div>
              <div className="text-charcoal-600">
                Subtotal: ₹{booking.fareBreakdown.subtotal} + GST (5%): ₹{booking.fareBreakdown.gstAmount}
              </div>
              <div className="text-lg font-black text-burgundy-900">
                Total Paid: {formatCurrency(booking.fareBreakdown.totalAmount)}
              </div>
              {booking.bookingStatus === 'cancelled' ? (
                <div className="inline-block px-2.5 py-1 rounded bg-burgundy-100 text-burgundy-900 border border-burgundy-300 text-[10px] font-bold uppercase tracking-wider">
                  Booking Cancelled &bull; Refund Credited
                </div>
              ) : (
                <div className="inline-block px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-wider">
                  Payment Verified &bull; Confirmed
                </div>
              )}
            </div>
          </div>

          <div className="text-center text-[10px] text-charcoal-500 pt-2 border-t border-charcoal-200">
            Please carry a valid government photo ID card (Aadhaar / Voter ID / Driving License) for conductor verification before boarding.
          </div>
        </div>
      </div>
    </div>
  );
};
