import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, useSearchParams, useParams } from 'react-router-dom';
import { useStore } from '../../hooks/useStore';
import { Trip, Booking } from '../../types';
import { formatCurrency, formatActualDateTime, getTodayDateString } from '../../utils/formatters';
import { SeatLayout } from './SeatLayout';
import { BookingCheckoutModal } from './BookingCheckoutModal';
import { ETicketModal } from './ETicketModal';
import { TripFeedbackModal } from './TripFeedbackModal';
import { CustomerProfileModal } from './CustomerProfileModal';
import { SavedPassengersList } from './SavedPassengersList';
import { LoyaltyRewardsCard } from './LoyaltyRewardsCard';
import { TripRescheduleModal } from './TripRescheduleModal';
import { TaxInvoiceModal } from './TaxInvoiceModal';
import { SupportHelpdeskModal } from './SupportHelpdeskModal';
import { LiveJourneyRadarModal } from './LiveJourneyRadarModal';
import {
  Search,
  Bus,
  Calendar,
  MapPin,
  Clock,
  Star,
  Wifi,
  Zap,
  Coffee,
  ShieldCheck,
  AlertTriangle,
  FileText,
  Printer,
  ChevronRight,
  ArrowRight,
  Sparkles,
  Ticket,
  Ban,
  CheckCircle2,
  Info,
  UserPlus,
  Users,
  Award,
  HelpCircle,
  RefreshCw,
  Compass,
  User as UserIcon,
  Package,
  HeartHandshake,
  Utensils,
  Wifi,
  Briefcase,
  Accessibility,
} from 'lucide-react';
import { CargoParcelManager } from '../cargo/CargoParcelManager';
import { AccidentClaimsManager } from '../claims/AccidentClaimsManager';
import { ConsumerGrievanceRedressalDesk } from '../claims/ConsumerGrievanceRedressalDesk';
import { LostPropertyVaultManager } from '../claims/LostPropertyVaultManager';
import { HighwayRestStopManager } from '../passengers/HighwayRestStopManager';
import { OnboardInfotainmentPortal } from '../passengers/OnboardInfotainmentPortal';
import { CharterBusContractManager } from '../charter/CharterBusContractManager';
import { SpecialAssistanceManager } from '../passengers/SpecialAssistanceManager';
import { GatiMilesLoyaltyPortal } from '../passengers/GatiMilesLoyaltyPortal';

export const CustomerDashboard: React.FC = () => {
  const { currentUser, trips, routes, buses, bookings, savedPassengers, supportTickets, store } = useStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { bookingId } = useParams();

  const todayStr = getTodayDateString();
  const [sourceCity, setSourceCity] = useState('Hyderabad');
  const [destinationCity, setDestinationCity] = useState('Vijayawada');
  const [travelDate, setTravelDate] = useState(todayStr);

  const [activeTab, setActiveTab] = useState<'search' | 'my_bookings' | 'saved_passengers' | 'loyalty' | 'support' | 'cargo' | 'insurance' | 'lost_found' | 'rest_stops' | 'infotainment' | 'charter_booking' | 'special_assistance'>('search');

  // Booking Flow States
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [viewingETicket, setViewingETicket] = useState<Booking | null>(null);
  const [feedbackBooking, setFeedbackBooking] = useState<Booking | null>(null);

  // New Enterprise Customer Modals
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [reschedulingBooking, setReschedulingBooking] = useState<Booking | null>(null);
  const [invoicingBooking, setInvoicingBooking] = useState<Booking | null>(null);
  const [trackingBooking, setTrackingBooking] = useState<Booking | null>(null);
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [supportDefaultPnr, setSupportDefaultPnr] = useState<string | undefined>(undefined);

  // Listen for Dashboard click in Navbar to reset to search/discovery view
  useEffect(() => {
    const handleDashboardNav = () => {
      setActiveTab('search');
      setSelectedTrip(null);
      setSelectedSeats([]);
      setShowCheckout(false);
      setViewingETicket(null);
      setCancellingBooking(null);
    };
    window.addEventListener('nav-dashboard-clicked', handleDashboardNav);
    return () => window.removeEventListener('nav-dashboard-clicked', handleDashboardNav);
  }, []);

  // Sync activeTab with current URL route without clobbering active state
  useEffect(() => {
    if (location.pathname.includes('/my-bookings')) {
      setActiveTab('my_bookings');
    } else if (location.pathname.includes('/search')) {
      setActiveTab('search');
    }
  }, [location.pathname]);

  // Sync viewing ticket with URL params (enables browser Back button to work naturally)
  useEffect(() => {
    const ticketIdParam = searchParams.get('ticketId') || searchParams.get('bookingId') || bookingId;
    if (ticketIdParam) {
      const found = bookings.find((b) => b.id === ticketIdParam || b.pnr === ticketIdParam);
      if (found) {
        setViewingETicket(found);
      }
    } else {
      setViewingETicket(null);
    }
  }, [searchParams, bookingId, bookings]);

  // Cancellation State
  const [cancellingBooking, setCancellingBooking] = useState<Booking | null>(null);
  const [cancelReason, setCancelReason] = useState('Change of travel schedule');
  const [cancelSuccessMsg, setCancelSuccessMsg] = useState<string | null>(null);

  // Filtered trips matching search criteria
  const searchResults = trips.filter((t) => {
    const matchesSource = !sourceCity || t.sourceCity.toLowerCase() === sourceCity.toLowerCase();
    const matchesDest = !destinationCity || t.destinationCity.toLowerCase() === destinationCity.toLowerCase();
    const matchesDate = !travelDate || t.travelDate === travelDate;
    return matchesSource && matchesDest && matchesDate && t.status !== 'cancelled';
  });

  // User's personal bookings
  const myBookings = bookings.filter((b) => {
    if (!currentUser) return false;
    return b.customerId === currentUser.id || b.customerPhone === currentUser.phone;
  });

  const handleToggleSeat = (seatNum: string) => {
    if (selectedSeats.includes(seatNum)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatNum));
    } else {
      if (selectedSeats.length >= 6) {
        alert('You can select a maximum of 6 seats per transaction.');
        return;
      }
      setSelectedSeats([...selectedSeats, seatNum]);
    }
  };

  const handleBookingConfirmed = (newBooking: Booking) => {
    setShowCheckout(false);
    setSelectedTrip(null);
    setSelectedSeats([]);
    setViewingETicket(newBooking);
    navigate(`?ticketId=${newBooking.id}`);
  };

  // In-place direct booking cancellation without redirection or page unloads
  const handleDirectCancel = (booking: Booking) => {
    const refundAmt = Math.round(booking.fareBreakdown.totalAmount * 0.85);
    const confirmed = window.confirm(
      `Cancel Booking ${booking.pnr}?\n\n• Bus: ${booking.busNumber}\n• Route: ${booking.routeName}\n• Seats: ${booking.seatNumbers.join(', ')}\n• Fare: ₹${booking.fareBreakdown.totalAmount}\n• Cancellation Fee (15%): ₹${Math.round(booking.fareBreakdown.totalAmount * 0.15)}\n• Net Refund Credited: ₹${refundAmt.toLocaleString('en-IN')}\n\nClick OK to confirm immediate cancellation.`
    );
    if (!confirmed) return;

    const result = store.cancelBooking(booking.id, 'Customer requested cancellation');
    if (result.success) {
      const refundFormatted = Math.round(result.refundAmount || refundAmt).toLocaleString('en-IN');
      setCancelSuccessMsg(
        `✓ Booking ${booking.pnr} has been successfully cancelled! Net refund of ₹${refundFormatted} has been credited to your payment source.`
      );
      if (viewingETicket && viewingETicket.id === booking.id) {
        const updated = store.getState().bookings.find((item) => item.id === booking.id);
        if (updated) setViewingETicket(updated);
      }
    } else {
      alert(result.error || 'Failed to cancel booking');
    }
  };

  const handleProcessCancel = () => {
    if (!cancellingBooking) return;
    const result = store.cancelBooking(cancellingBooking.id, cancelReason);
    if (result.success) {
      const refundFormatted = Math.round(result.refundAmount || 0).toLocaleString('en-IN');
      setCancelSuccessMsg(
        `Booking ${cancellingBooking.pnr} has been successfully cancelled. Net refund of ₹${refundFormatted} has been credited to your payment source.`
      );
      setCancellingBooking(null);
    } else {
      alert(result.error || 'Failed to cancel booking');
    }
  };

  // Amenities Icon Helper
  const renderAmenityBadge = (amenity: string) => {
    let icon = <Sparkles className="w-3 h-3 text-gold-400" />;
    if (amenity.toLowerCase().includes('wifi')) icon = <Wifi className="w-3 h-3 text-gold-400" />;
    if (amenity.toLowerCase().includes('charging')) icon = <Zap className="w-3 h-3 text-gold-400" />;
    if (amenity.toLowerCase().includes('water')) icon = <Coffee className="w-3 h-3 text-gold-400" />;

    return (
      <span
        key={amenity}
        className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-charcoal-800 text-charcoal-300 text-[10px] border border-charcoal-700"
      >
        {icon}
        <span>{amenity}</span>
      </span>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Prominent Sign Up / Login Banner for Unauthenticated Visitors (Requirement #2) */}
      {!currentUser && (
        <div className="bg-charcoal-900 border border-gold-500/40 rounded-2xl p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4 text-ivory-100">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-[11px] font-mono font-bold text-gold-400 uppercase tracking-widest flex items-center justify-center md:justify-start space-x-1.5">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>PASSENGER RESERVATION PORTAL</span>
            </span>
            <h2 className="text-xl font-black text-ivory-100">
              New Customer? Create an Account to Book Interstate Bus Tickets
            </h2>
            <p className="text-xs text-charcoal-300 max-w-xl">
              Search express sleeper and executive seater routes, view real-time berth availability, and get verified digital boarding passes with instant refund capability.
            </p>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="px-4 py-2.5 rounded-xl bg-charcoal-800 hover:bg-charcoal-750 text-ivory-100 border border-charcoal-700 text-xs font-bold transition shadow-sm"
            >
              Login / Sign In
            </button>
            <button
              type="button"
              onClick={() => navigate('/signup')}
              className="px-5 py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 border border-burgundy-600 text-xs font-bold transition shadow-md flex items-center space-x-1.5"
            >
              <UserPlus className="w-4 h-4 text-gold-400" />
              <span>Sign Up / Create Account</span>
            </button>
          </div>
        </div>
      )}

      {/* Top Banner & Tab Navigation */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl text-ivory-100">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono text-gold-400 uppercase tracking-widest font-semibold">
              PASSENGER MOBILITY PORTAL
            </span>
            {currentUser && (
              <button
                type="button"
                onClick={() => setShowProfileModal(true)}
                className="px-2.5 py-0.5 rounded-full bg-charcoal-800 hover:bg-charcoal-700 text-gold-300 border border-charcoal-700 text-[10px] font-mono flex items-center space-x-1 transition"
                title="Edit profile & travel preferences"
              >
                <UserIcon className="w-3 h-3 text-gold-400" />
                <span>Profile & Preferences</span>
              </button>
            )}
          </div>
          <h1 className="text-2xl font-black tracking-tight text-ivory-100">
            Welcome, {currentUser?.name || 'Guest Traveler'}
          </h1>
          <p className="text-xs text-charcoal-400 mt-0.5">
            Interstate Express Reservations, Live GPS Radar, E-Tickets, Rescheduling & Instant Refunds
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800">
          <button
            onClick={() => {
              setActiveTab('search');
              setSelectedTrip(null);
              navigate('/customer/search');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition flex items-center space-x-1.5 ${
              activeTab === 'search'
                ? 'bg-burgundy-800 text-ivory-100 shadow-md'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search & Book</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('my_bookings');
              navigate('/customer/my-bookings');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition flex items-center space-x-1.5 ${
              activeTab === 'my_bookings'
                ? 'bg-burgundy-800 text-ivory-100 shadow-md'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Ticket className="w-3.5 h-3.5" />
            <span>My Bookings ({myBookings.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('saved_passengers')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition flex items-center space-x-1.5 ${
              activeTab === 'saved_passengers'
                ? 'bg-burgundy-800 text-ivory-100 shadow-md'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Co-Passengers</span>
          </button>

          <button
            onClick={() => setActiveTab('loyalty')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition flex items-center space-x-1.5 ${
              activeTab === 'loyalty'
                ? 'bg-burgundy-800 text-ivory-100 shadow-md'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Award className="w-3.5 h-3.5 text-gold-400" />
            <span>Miles Rewards</span>
          </button>

          <button
            onClick={() => setActiveTab('support')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition flex items-center space-x-1.5 ${
              activeTab === 'support'
                ? 'bg-burgundy-800 text-ivory-100 shadow-md'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Helpdesk</span>
          </button>

          <button
            onClick={() => setActiveTab('cargo')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition flex items-center space-x-1.5 ${
              activeTab === 'cargo'
                ? 'bg-burgundy-800 text-ivory-100 shadow-md'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Package className="w-3.5 h-3.5 text-gold-400" />
            <span>Luggage & Cargo</span>
          </button>

          <button
            onClick={() => setActiveTab('insurance')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition flex items-center space-x-1.5 ${
              activeTab === 'insurance'
                ? 'bg-burgundy-800 text-ivory-100 shadow-md'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <HeartHandshake className="w-3.5 h-3.5 text-emerald-400" />
            <span>Passenger Insurance</span>
          </button>

          <button
            onClick={() => setActiveTab('lost_found')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition flex items-center space-x-1.5 ${
              activeTab === 'lost_found'
                ? 'bg-burgundy-800 text-ivory-100 shadow-md'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
            <span>Lost & Found</span>
          </button>

          <button
            onClick={() => setActiveTab('rest_stops')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition flex items-center space-x-1.5 ${
              activeTab === 'rest_stops'
                ? 'bg-burgundy-800 text-ivory-100 shadow-md'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Utensils className="w-3.5 h-3.5 text-gold-400" />
            <span>Highway Food Courts</span>
          </button>

          <button
            onClick={() => setActiveTab('infotainment')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition flex items-center space-x-1.5 ${
              activeTab === 'infotainment'
                ? 'bg-burgundy-800 text-ivory-100 shadow-md'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Wifi className="w-3.5 h-3.5 text-gold-400" />
            <span>Wi-Fi & In-Seat Power</span>
          </button>

          <button
            onClick={() => setActiveTab('charter_booking')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition flex items-center space-x-1.5 ${
              activeTab === 'charter_booking'
                ? 'bg-burgundy-800 text-ivory-100 shadow-md'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5 text-gold-400" />
            <span>Charter a Full Bus</span>
          </button>

          <button
            onClick={() => setActiveTab('special_assistance')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition flex items-center space-x-1.5 ${
              activeTab === 'special_assistance'
                ? 'bg-burgundy-800 text-ivory-100 shadow-md'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Accessibility className="w-3.5 h-3.5 text-gold-400" />
            <span>Wheelchair & PRM</span>
          </button>
        </div>
      </div>

      {/* Live Delay Alert Banner for Current Passenger Trips (Requirement #12) */}
      {myBookings.some((b) => {
        const tr = trips.find((t) => t.id === b.tripId);
        return tr && tr.status === 'delayed' && b.bookingStatus === 'confirmed';
      }) && (
        <div className="bg-amber-950/60 border-l-4 border-amber-500 rounded-xl p-4 text-amber-200 shadow-lg animate-in slide-in-from-top-2">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-xs font-bold text-amber-300 uppercase tracking-wider font-mono">
                Active Operational Delay Notice for Your Booked Journey
              </h3>
              {myBookings
                .filter((b) => {
                  const tr = trips.find((t) => t.id === b.tripId);
                  return tr && tr.status === 'delayed' && b.bookingStatus === 'confirmed';
                })
                .map((b) => {
                  const tr = trips.find((t) => t.id === b.tripId)!;
                  return (
                    <p key={b.id} className="text-xs text-amber-100 mt-1">
                      Your <strong>{tr.routeName}</strong> bus (<strong>{tr.busNumber}</strong>) scheduled for{' '}
                      <strong>{tr.departureTime}</strong> is delayed by{' '}
                      <strong className="text-gold-300">{tr.currentDelayMinutes} minutes</strong> due to{' '}
                      <strong className="underline decoration-amber-400">{tr.delayReason || 'Heavy Highway Traffic'}</strong>.
                      {tr.delayNotes && ` ("${tr.delayNotes}")`}. Your PNR is {b.pnr}.
                    </p>
                  );
                })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 1: SEARCH & BOOK BUSES */}
      {activeTab === 'search' && (
        <div className="space-y-6">
          
          {/* Search Filter Bar */}
          <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl text-ivory-100">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
              <div>
                <label className="block text-xs font-semibold text-charcoal-300 mb-1.5 flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-gold-400" />
                  <span>Departure City</span>
                </label>
                <select
                  value={sourceCity}
                  onChange={(e) => setSourceCity(e.target.value)}
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-2 text-xs font-medium text-ivory-100 focus:outline-none focus:border-gold-500"
                >
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Delhi">Delhi</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal-300 mb-1.5 flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-burgundy-400" />
                  <span>Destination City</span>
                </label>
                <select
                  value={destinationCity}
                  onChange={(e) => setDestinationCity(e.target.value)}
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-2 text-xs font-medium text-ivory-100 focus:outline-none focus:border-gold-500"
                >
                  <option value="Vijayawada">Vijayawada</option>
                  <option value="Chennai">Chennai</option>
                  <option value="Pune">Pune</option>
                  <option value="Jaipur">Jaipur</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal-300 mb-1.5 flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-forest-600" />
                  <span>Date of Journey</span>
                </label>
                <input
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-2 text-xs font-medium text-ivory-100 focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setSelectedTrip(null)}
                  className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 text-xs font-bold transition shadow-lg flex items-center justify-center space-x-2"
                >
                  <Search className="w-4 h-4" />
                  <span>Search Direct Buses</span>
                </button>
              </div>
            </div>
          </div>

          {/* Search Results List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-charcoal-400 px-1">
              <span>
                Found <strong className="text-ivory-100 font-bold">{searchResults.length}</strong> Premium Express Services on {travelDate}
              </span>
              <span>All fares inclusive of passenger travel taxes</span>
            </div>

            {searchResults.length === 0 ? (
              <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-12 text-center text-charcoal-400 space-y-3">
                <Bus className="w-12 h-12 mx-auto text-charcoal-600" />
                <h3 className="text-sm font-bold text-ivory-200">No Scheduled Trips Found</h3>
                <p className="text-xs text-charcoal-500 max-w-sm mx-auto">
                  Try searching for popular routes like <strong>Hyderabad → Vijayawada</strong> or <strong>Bengaluru → Chennai</strong> on {todayStr}.
                </p>
              </div>
            ) : (
              searchResults.map((trip) => {
                const bus = buses.find((b) => b.id === trip.busId);
                const isSelected = selectedTrip?.id === trip.id;

                return (
                  <div
                    key={trip.id}
                    className={`bg-charcoal-900 border rounded-2xl p-5 transition shadow-lg space-y-4 ${
                      isSelected
                        ? 'border-gold-500/80 ring-1 ring-gold-500/40'
                        : 'border-charcoal-800 hover:border-charcoal-700'
                    }`}
                  >
                    {/* Top Row: Operator, Bus Type, Rating, Status */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-charcoal-800 pb-3">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-bold text-ivory-100">
                            {trip.operatorName}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-charcoal-950 font-mono text-charcoal-400 border border-charcoal-700">
                            {trip.busNumber}
                          </span>
                          <div className="flex items-center space-x-1 px-2 py-0.5 rounded bg-gold-950/60 border border-gold-600/40 text-gold-400 text-[10px] font-bold">
                            <Star className="w-3 h-3 fill-gold-400" />
                            <span>{bus?.rating || '4.8'}</span>
                          </div>
                        </div>
                        <p className="text-xs text-charcoal-400 mt-0.5">
                          {trip.busType} &bull; {trip.routeName}
                        </p>
                      </div>

                      <div className="flex items-center space-x-3">
                        {trip.status === 'delayed' ? (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-950 text-amber-300 border border-amber-600/60 flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>Delayed by {trip.currentDelayMinutes} min</span>
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-forest-950 text-emerald-400 border border-emerald-600/40 flex items-center space-x-1">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>On Time Departure</span>
                          </span>
                        )}

                        <div className="text-right">
                          <span className="text-[10px] text-charcoal-500 block">Starting from</span>
                          <span className="text-lg font-black text-gold-400">
                            {formatCurrency(trip.baseFare)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Middle Row: Schedule Timing Strip */}
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-center text-xs">
                      <div>
                        <div className="text-base font-bold text-ivory-100 font-mono">
                          {trip.departureTime}
                        </div>
                        <div className="text-charcoal-400 font-medium">
                          {trip.sourceCity} (MGBS / Central)
                        </div>
                      </div>

                      <div className="text-center space-y-1">
                        <span className="text-[10px] font-mono text-charcoal-400">
                          {trip.estimatedDuration}
                        </span>
                        <div className="flex items-center justify-center space-x-1 text-charcoal-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                          <div className="w-16 h-0.5 bg-charcoal-700" />
                          <div className="w-1.5 h-1.5 rounded-full bg-burgundy-600" />
                        </div>
                        <span className="text-[9px] text-charcoal-500">
                          {trip.stopProgress.length} Intermediate Highway Stops
                        </span>
                      </div>

                      <div>
                        <div className="text-base font-bold text-ivory-100 font-mono">
                          {trip.arrivalTime}
                        </div>
                        <div className="text-charcoal-400 font-medium">
                          {trip.destinationCity} (Central Terminal)
                        </div>
                      </div>

                      <div className="flex sm:justify-end items-center space-x-3">
                        <div className="text-right text-xs">
                          <span className="font-bold text-emerald-400 font-mono">
                            {trip.availableSeatsCount}
                          </span>
                          <span className="text-charcoal-400 block text-[10px]">Seats Left</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            if (isSelected) {
                              setSelectedTrip(null);
                              setSelectedSeats([]);
                            } else {
                              setSelectedTrip(trip);
                              setSelectedSeats([]);
                            }
                          }}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition shadow-md ${
                            isSelected
                              ? 'bg-charcoal-800 text-ivory-200 border border-charcoal-700'
                              : 'bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100'
                          }`}
                        >
                          {isSelected ? 'Hide Seat Map' : 'Select Seats'}
                        </button>
                      </div>
                    </div>

                    {/* Amenities Pill Strip */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {(bus?.amenities || ['WiFi', 'Charging Port', 'Sanitized Blanket', 'Water Bottle']).map(
                        renderAmenityBadge
                      )}
                    </div>

                    {/* Expandable Seat Map Section */}
                    {isSelected && (
                      <div className="pt-4 border-t border-charcoal-800 space-y-4 animate-in fade-in-50 duration-200">
                        <SeatLayout
                          seats={trip.seats}
                          selectedSeatNumbers={selectedSeats}
                          onToggleSeat={handleToggleSeat}
                        />

                        {selectedSeats.length > 0 && (
                          <div className="bg-charcoal-950 border border-gold-500/40 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                            <div>
                              <div className="text-xs text-charcoal-400">
                                Selected Seats:{' '}
                                <strong className="text-gold-400 font-mono text-sm">
                                  {selectedSeats.join(', ')}
                                </strong>{' '}
                                ({selectedSeats.length} Passenger{selectedSeats.length > 1 ? 's' : ''})
                              </div>
                              <div className="text-[11px] text-charcoal-500">
                                Estimated Total (with 5% GST):{' '}
                                <strong className="text-ivory-100">
                                  {formatCurrency(
                                    Math.round(
                                      trip.seats
                                        .filter((s) => selectedSeats.includes(s.seatNumber))
                                        .reduce((acc, s) => acc + s.fare, 0) * 1.05
                                    )
                                  )}
                                </strong>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => setShowCheckout(true)}
                              className="px-6 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-charcoal-950 font-bold text-xs shadow-lg flex items-center space-x-2 transition"
                            >
                              <span>Proceed to Boarding Details & Payment</span>
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* TAB 2: MY BOOKINGS & TICKETS */}
      {activeTab === 'my_bookings' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-charcoal-400 px-1">
            <span>
              Your Historical & Upcoming Reservations ({myBookings.length})
            </span>
            <span>Instant E-Tickets with QR Verification & Cancellation</span>
          </div>

          {/* Cancellation Success Feedback Banner (Requirement #6) */}
          {cancelSuccessMsg && (
            <div className="bg-emerald-950/70 border border-emerald-500 rounded-xl p-4 text-emerald-200 text-xs flex items-center justify-between gap-3 shadow-lg animate-in fade-in">
              <div className="flex items-center space-x-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="font-medium">{cancelSuccessMsg}</span>
              </div>
              <button
                onClick={() => setCancelSuccessMsg(null)}
                className="text-emerald-400 hover:text-ivory-100 font-bold px-2 py-1 rounded hover:bg-emerald-900/50 transition"
              >
                ✕
              </button>
            </div>
          )}

          {myBookings.length === 0 ? (
            <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-12 text-center text-charcoal-400 space-y-3">
              <Ticket className="w-12 h-12 mx-auto text-charcoal-600" />
              <h3 className="text-sm font-bold text-ivory-200">No Bookings Yet</h3>
              <p className="text-xs text-charcoal-500 max-w-sm mx-auto">
                You haven't reserved any bus tickets yet. Search our network above to book guaranteed seats.
              </p>
              <button
                onClick={() => setActiveTab('search')}
                className="px-4 py-2 rounded-lg bg-burgundy-800 text-ivory-100 text-xs font-semibold"
              >
                Search Buses
              </button>
            </div>
          ) : (
            myBookings.map((b) => {
              const trip = trips.find((t) => t.id === b.tripId);
              const isCancelled = b.bookingStatus === 'cancelled';
              const isCompleted = trip?.status === 'completed';
              const isDelayed = trip?.status === 'delayed';

              return (
                <div
                  key={b.id}
                  className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-lg space-y-4 text-ivory-100"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-charcoal-800 pb-3">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-mono font-bold text-gold-400">
                          PNR: {b.pnr}
                        </span>
                        <span className="text-[10px] text-charcoal-500 font-mono">
                          ID: {b.id}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase font-mono ${
                            isCancelled
                              ? 'bg-burgundy-950 text-burgundy-400 border border-burgundy-700'
                              : 'bg-emerald-950 text-emerald-400 border border-emerald-700'
                          }`}
                        >
                          {b.bookingStatus}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-ivory-100 mt-1">
                        {b.sourceCity} <span className="text-gold-400 mx-1">→</span> {b.destinationCity}
                      </h3>
                      <p className="text-xs text-charcoal-400">
                        {b.operatorName} &bull; {b.busNumber} &bull; {b.busType}
                      </p>
                    </div>

                    <div className="text-left sm:text-right">
                      <div className="text-xs text-charcoal-400">
                        Total Paid:{' '}
                        <strong className="text-ivory-100 text-sm">
                          {formatCurrency(b.fareBreakdown.totalAmount)}
                        </strong>
                      </div>
                      <div className="text-[10px] text-charcoal-500 font-mono">
                        Mode: {b.paymentMethod.toUpperCase()} &bull; Txn: {b.paymentTransactionId}
                      </div>
                    </div>
                  </div>

                  {/* Route & Schedule Strip */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-charcoal-950 p-3 rounded-xl border border-charcoal-850">
                    <div>
                      <span className="text-charcoal-500 block text-[10px]">Boarding Point & Time:</span>
                      <div className="font-semibold text-ivory-200">{b.boardingPoint.name}</div>
                      <div className="text-gold-400 font-mono">{b.departureTime} &bull; {b.travelDate}</div>
                    </div>

                    <div>
                      <span className="text-charcoal-500 block text-[10px]">Dropping Point:</span>
                      <div className="font-semibold text-ivory-200">{b.droppingPoint.name}</div>
                      <div className="text-charcoal-400 font-mono">{b.arrivalTime}</div>
                    </div>

                    <div>
                      <span className="text-charcoal-500 block text-[10px]">Assigned Seats & Travelers:</span>
                      <div className="font-bold text-gold-400 font-mono text-sm">
                        Seats {b.seatNumbers.join(', ')}
                      </div>
                      <div className="text-charcoal-400">
                        {b.passengers.map((p) => p.name).join(', ')}
                      </div>
                    </div>
                  </div>

                  {/* Status Alerts if Delayed */}
                  {isDelayed && !isCancelled && (
                    <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-600/40 text-xs text-amber-200 flex items-center space-x-2">
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>
                        Service is running <strong>{trip?.currentDelayMinutes} minutes late</strong> due to{' '}
                        {trip?.delayReason || 'traffic'}. Driver has updated arrival estimates.
                      </span>
                    </div>
                  )}

                  {/* Cancellation details if cancelled */}
                  {isCancelled && b.cancellationDetails && (
                    <div className="p-3 rounded-xl bg-burgundy-950/30 border border-burgundy-800 text-xs text-burgundy-200 space-y-1">
                      <div className="font-bold">Cancellation & Refund Record:</div>
                      <div>Cancelled on: {b.cancellationDetails.cancelledAt}</div>
                      <div>Reason: {b.cancellationDetails.reason}</div>
                      <div>
                        Refund Amount: <strong className="text-emerald-400">₹{b.cancellationDetails.refundAmount.toLocaleString('en-IN')}</strong>{' '}
                        (Cancellation Charge: ₹{b.cancellationDetails.cancellationFee.toLocaleString('en-IN')})
                      </div>
                      <div className="text-[10px] text-emerald-400 font-mono">
                        Status: REFUND PROCESSED &bull; CREDITED TO SOURCE
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-charcoal-800 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => {
                          setViewingETicket(b);
                          navigate(`?ticketId=${b.id}`);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 text-ivory-100 font-semibold border border-charcoal-700 flex items-center space-x-1.5 transition shadow-xs"
                      >
                        <Printer className="w-3.5 h-3.5 text-gold-400" />
                        <span>View / Print E-Ticket</span>
                      </button>

                      {!isCancelled && (
                        <button
                          type="button"
                          onClick={() => setReschedulingBooking(b)}
                          className="px-3 py-1.5 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 text-gold-300 font-semibold border border-charcoal-700 flex items-center space-x-1.5 transition shadow-xs"
                          title="Change travel date and select alternative bus"
                        >
                          <RefreshCw className="w-3.5 h-3.5 text-gold-400" />
                          <span>Reschedule</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setInvoicingBooking(b)}
                        className="px-3 py-1.5 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 text-ivory-100 font-semibold border border-charcoal-700 flex items-center space-x-1.5 transition shadow-xs"
                        title="Download official GST tax invoice"
                      >
                        <FileText className="w-3.5 h-3.5 text-gold-400" />
                        <span>GST Invoice</span>
                      </button>

                      {!isCancelled && (
                        <button
                          type="button"
                          onClick={() => setTrackingBooking(b)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 font-semibold border border-emerald-800 flex items-center space-x-1.5 transition shadow-xs"
                          title="Simulated highway corridor telemetry & GPS"
                        >
                          <Compass className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Live Radar</span>
                        </button>
                      )}

                      {isCompleted && !isCancelled && (
                        <button
                          onClick={() => setFeedbackBooking(b)}
                          className="px-3 py-1.5 rounded-lg bg-burgundy-900/60 hover:bg-burgundy-800 text-gold-300 font-semibold border border-burgundy-700 flex items-center space-x-1.5 transition"
                        >
                          <Star className="w-3.5 h-3.5 fill-gold-400" />
                          <span>Rate Journey</span>
                        </button>
                      )}
                    </div>

                    {!isCancelled && !isCompleted && (
                      <button
                        type="button"
                        onClick={() => handleDirectCancel(b)}
                        className="px-3.5 py-1.5 rounded-lg bg-burgundy-950/60 hover:bg-burgundy-900 text-burgundy-300 hover:text-burgundy-200 border border-burgundy-800 transition font-medium flex items-center space-x-1.5 shadow-xs"
                        title="Cancel this booking directly and receive net refund"
                      >
                        <Ban className="w-3.5 h-3.5 text-burgundy-400" />
                        <span>Cancel Booking</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* SUB-TAB 3: SAVED CO-PASSENGERS */}
      {activeTab === 'saved_passengers' && (
        <SavedPassengersList />
      )}

      {/* SUB-TAB 4: GATIMARG MILES LOYALTY REWARDS */}
      {activeTab === 'loyalty' && (
        <div className="space-y-6">
          <GatiMilesLoyaltyPortal />
          <LoyaltyRewardsCard />
        </div>
      )}

      {/* SUB-TAB 5: PASSENGER GRIEVANCE & SUPPORT HELPDESK */}
      {activeTab === 'support' && (
        <div className="space-y-6">
          <ConsumerGrievanceRedressalDesk />
          <SupportHelpdeskModal defaultPnr={supportDefaultPnr} onClose={() => setActiveTab('my_bookings')} />
        </div>
      )}

      {/* SUB-TAB 6: INTERSTATE FREIGHT & CARGO LUGGAGE BOOKING / TRACKING */}
      {activeTab === 'cargo' && (
        <CargoParcelManager />
      )}

      {/* SUB-TAB 7: STATUTORY PASSENGER GROUP INSURANCE & HOSPITAL NETWORK */}
      {activeTab === 'insurance' && (
        <AccidentClaimsManager />
      )}

      {/* SUB-TAB 8: PASSENGER LOST & FOUND DEPOT CUSTODY VAULT */}
      {activeTab === 'lost_found' && (
        <LostPropertyVaultManager />
      )}

      {/* SUB-TAB 9: HIGHWAY CONCESSIONAIRE REST STOPS & MEAL VOUCHERS */}
      {activeTab === 'rest_stops' && (
        <HighwayRestStopManager />
      )}

      {/* SUB-TAB 10: ONBOARD WI-FI MEDIA STREAMING & BERTH SMART POWER */}
      {activeTab === 'infotainment' && (
        <OnboardInfotainmentPortal />
      )}

      {/* SUB-TAB 11: FULL COACH CHARTER, WEDDING & PILGRIMAGE GROUP BOOKINGS */}
      {activeTab === 'charter_booking' && (
        <CharterBusContractManager />
      )}

      {/* SUB-TAB 12: PRM WHEELCHAIR LIFT & SPECIAL ASSISTANCE BOOKING */}
      {activeTab === 'special_assistance' && (
        <SpecialAssistanceManager />
      )}

      {/* Cancellation Confirmation Modal */}
      {cancellingBooking && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-charcoal-900 border border-burgundy-700 rounded-2xl p-6 shadow-2xl space-y-4 text-ivory-100">
            <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
              <h3 className="text-base font-bold text-burgundy-300 flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-burgundy-400" />
                <span>Confirm Ticket Cancellation</span>
              </h3>
              <button
                onClick={() => setCancellingBooking(null)}
                className="p-1 rounded text-charcoal-400 hover:text-ivory-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-charcoal-950 rounded-xl p-3.5 border border-charcoal-800 space-y-2 text-xs">
              <div className="flex justify-between text-charcoal-400">
                <span>PNR Reference:</span>
                <strong className="text-ivory-100 font-mono">{cancellingBooking.pnr}</strong>
              </div>
              <div className="flex justify-between text-charcoal-400">
                <span>Original Ticket Fare:</span>
                <span>₹{cancellingBooking.fareBreakdown.totalAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-charcoal-400">
                <span>Cancellation Fee (15% Standard Policy):</span>
                <span className="text-burgundy-400">
                  -₹{Math.round(cancellingBooking.fareBreakdown.totalAmount * 0.15).toLocaleString('en-IN')}
                </span>
              </div>
              <div className="border-t border-charcoal-800 pt-2 flex justify-between font-bold text-sm">
                <span>Net Refund to Source:</span>
                <span className="text-emerald-400">
                  ₹{Math.round(cancellingBooking.fareBreakdown.totalAmount * 0.85).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal-300 mb-1">
                Reason for Cancellation:
              </label>
              <select
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
              >
                <option value="Change of travel schedule">Change of travel schedule</option>
                <option value="Trip delayed by bus operator">Trip delayed by bus operator</option>
                <option value="Booked by mistake">Booked by mistake</option>
                <option value="Personal emergency">Personal emergency</option>
                <option value="Found alternative transit">Found alternative transit</option>
              </select>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setCancellingBooking(null)}
                className="px-4 py-2 rounded-lg border border-charcoal-700 text-charcoal-300 text-xs hover:bg-charcoal-800"
              >
                Keep Booking
              </button>
              <button
                type="button"
                onClick={handleProcessCancel}
                className="px-5 py-2 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-md"
              >
                Confirm Cancellation & Refund
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {showCheckout && selectedTrip && (
        <BookingCheckoutModal
          trip={selectedTrip}
          selectedSeatNumbers={selectedSeats}
          onClose={() => setShowCheckout(false)}
          onSuccess={handleBookingConfirmed}
        />
      )}

      {/* E-Ticket Modal */}
      {viewingETicket && (
        <ETicketModal
          booking={viewingETicket}
          onClose={() => {
            setViewingETicket(null);
            navigate(activeTab === 'my_bookings' ? '/customer/my-bookings' : '/customer/search', { replace: true });
          }}
        />
      )}

      {/* Trip Feedback Modal */}
      {feedbackBooking && (
        <TripFeedbackModal
          booking={feedbackBooking}
          onClose={() => setFeedbackBooking(null)}
          onSubmitted={() => setFeedbackBooking(null)}
        />
      )}

      {/* Profile & Preferences Modal */}
      {showProfileModal && (
        <CustomerProfileModal onClose={() => setShowProfileModal(false)} />
      )}

      {/* Journey Reschedule Modal */}
      {reschedulingBooking && (
        <TripRescheduleModal
          booking={reschedulingBooking}
          onClose={() => setReschedulingBooking(null)}
          onSuccess={(updated) => {
            setReschedulingBooking(null);
            setViewingETicket(updated);
          }}
        />
      )}

      {/* GST Tax Invoice Modal */}
      {invoicingBooking && (
        <TaxInvoiceModal
          booking={invoicingBooking}
          onClose={() => setInvoicingBooking(null)}
        />
      )}

      {/* Live Highway Radar Modal */}
      {trackingBooking && (
        <LiveJourneyRadarModal
          booking={trackingBooking}
          onClose={() => setTrackingBooking(null)}
        />
      )}

      {/* Support Helpdesk Modal */}
      {showSupportModal && (
        <SupportHelpdeskModal
          defaultPnr={supportDefaultPnr}
          onClose={() => setShowSupportModal(false)}
        />
      )}
    </div>
  );
};
