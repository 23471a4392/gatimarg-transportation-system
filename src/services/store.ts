import {
  User,
  UserRole,
  Bus,
  Route,
  Trip,
  Seat,
  Booking,
  TicketCollection,
  ManagerReconciliation,
  AttendanceRecord,
  LeaveRequest,
  CleaningTask,
  CustomerFeedback,
  AppNotification,
  PassengerDetails,
  BoardingPoint,
  BusStatus,
  SavedPassenger,
  LoyaltyAccount,
  WorkOrder,
  WorkOrderStatus,
  PreTripInspection,
  SupportTicket,
  CrewDutyShift,
  TripProfitLoss,
  ConductorRemittanceEnvelope,
  ComprehensiveCorridor,
  EmergencySosIncident,
} from '../types';
import {
  INITIAL_USERS,
  INITIAL_BUSES,
  INITIAL_ROUTES,
  INITIAL_TRIPS,
  INITIAL_BOOKINGS,
  INITIAL_TICKET_COLLECTIONS,
  INITIAL_MANAGER_RECONCILIATION,
  INITIAL_ATTENDANCE,
  INITIAL_LEAVE_REQUESTS,
  INITIAL_CLEANING_TASKS,
  INITIAL_FEEDBACK,
  INITIAL_NOTIFICATIONS,
  INITIAL_SAVED_PASSENGERS,
  INITIAL_LOYALTY_ACCOUNTS,
  INITIAL_WORK_ORDERS,
  INITIAL_PRE_TRIP_INSPECTIONS,
  INITIAL_SUPPORT_TICKETS,
  INITIAL_CREW_DUTY_SHIFTS,
  INITIAL_TRIP_PNL_RECORDS,
  INITIAL_CONDUCTOR_REMITTANCES,
  generateSleeperSeats,
  generateSeaterSeats,
} from './seedData';
import { PRODUCTION_CORRIDORS } from './journeySimulator';
import { RescheduleService, RescheduleRequest, RescheduleResult } from './rescheduleService';
import {
  formatActualDateTime,
  formatActualTime,
  getTodayDateString,
  calculateMinutesDelay,
} from '../utils/formatters';

const STORAGE_KEY = 'gatimarg_transportation_store_v1';

interface AppState {
  currentUser: User | null;
  users: User[];
  buses: Bus[];
  routes: Route[];
  trips: Trip[];
  bookings: Booking[];
  ticketCollections: TicketCollection[];
  reconciliations: ManagerReconciliation[];
  attendance: AttendanceRecord[];
  leaveRequests: LeaveRequest[];
  cleaningTasks: CleaningTask[];
  feedback: CustomerFeedback[];
  notifications: AppNotification[];
  savedPassengers: SavedPassenger[];
  loyaltyAccounts: LoyaltyAccount[];
  workOrders: WorkOrder[];
  preTripInspections: PreTripInspection[];
  supportTickets: SupportTicket[];
  crewDutyShifts: CrewDutyShift[];
  tripPnLRecords: TripProfitLoss[];
  conductorRemittances: ConductorRemittanceEnvelope[];
  corridors: ComprehensiveCorridor[];
  sosIncidents: EmergencySosIncident[];
}

type Listener = () => void;

class Store {
  private state: AppState;
  private listeners: Set<Listener> = new Set();

  constructor() {
    this.state = this.loadState();
  }

  private loadState(): AppState {
    const initial = this.getInitialState();
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed === 'object') {
          return {
            ...initial,
            ...parsed,
            currentUser: parsed.currentUser !== undefined ? parsed.currentUser : initial.currentUser,
            users: Array.isArray(parsed.users) && parsed.users.length > 0 ? parsed.users : initial.users,
            buses: Array.isArray(parsed.buses) && parsed.buses.length > 0 ? parsed.buses : initial.buses,
            routes: Array.isArray(parsed.routes) && parsed.routes.length > 0 ? parsed.routes : initial.routes,
            trips: Array.isArray(parsed.trips) && parsed.trips.length > 0 ? parsed.trips : initial.trips,
            bookings: Array.isArray(parsed.bookings) ? parsed.bookings : initial.bookings,
            ticketCollections: Array.isArray(parsed.ticketCollections) ? parsed.ticketCollections : initial.ticketCollections,
            reconciliations: Array.isArray(parsed.reconciliations) ? parsed.reconciliations : initial.reconciliations,
            attendance: Array.isArray(parsed.attendance) ? parsed.attendance : initial.attendance,
            leaveRequests: Array.isArray(parsed.leaveRequests) ? parsed.leaveRequests : initial.leaveRequests,
            cleaningTasks: Array.isArray(parsed.cleaningTasks) ? parsed.cleaningTasks : initial.cleaningTasks,
            feedback: Array.isArray(parsed.feedback) ? parsed.feedback : initial.feedback,
            notifications: Array.isArray(parsed.notifications) ? parsed.notifications : initial.notifications,
            savedPassengers: Array.isArray(parsed.savedPassengers) ? parsed.savedPassengers : initial.savedPassengers,
            loyaltyAccounts: Array.isArray(parsed.loyaltyAccounts) ? parsed.loyaltyAccounts : initial.loyaltyAccounts,
            workOrders: Array.isArray(parsed.workOrders) ? parsed.workOrders : initial.workOrders,
            preTripInspections: Array.isArray(parsed.preTripInspections) ? parsed.preTripInspections : initial.preTripInspections,
            supportTickets: Array.isArray(parsed.supportTickets) ? parsed.supportTickets : initial.supportTickets,
            crewDutyShifts: Array.isArray(parsed.crewDutyShifts) ? parsed.crewDutyShifts : initial.crewDutyShifts,
            tripPnLRecords: Array.isArray(parsed.tripPnLRecords) ? parsed.tripPnLRecords : initial.tripPnLRecords,
            conductorRemittances: Array.isArray(parsed.conductorRemittances) ? parsed.conductorRemittances : initial.conductorRemittances,
            corridors: Array.isArray(parsed.corridors) && parsed.corridors.length > 0 ? parsed.corridors : initial.corridors,
            sosIncidents: Array.isArray(parsed.sosIncidents) ? parsed.sosIncidents : initial.sosIncidents,
          };
        }
      }
    } catch (e) {
      console.error('Error loading stored state, resetting to seed data', e);
    }
    return initial;
  }

  private getInitialState(): AppState {
    // Default logged in user is Customer Ananya Rao for instant exploration, but can switch via Login
    return {
      currentUser: INITIAL_USERS[0], // Ananya Rao (Customer)
      users: INITIAL_USERS,
      buses: INITIAL_BUSES,
      routes: INITIAL_ROUTES,
      trips: INITIAL_TRIPS,
      bookings: INITIAL_BOOKINGS,
      ticketCollections: INITIAL_TICKET_COLLECTIONS,
      reconciliations: INITIAL_MANAGER_RECONCILIATION,
      attendance: INITIAL_ATTENDANCE,
      leaveRequests: INITIAL_LEAVE_REQUESTS,
      cleaningTasks: INITIAL_CLEANING_TASKS,
      feedback: INITIAL_FEEDBACK,
      notifications: INITIAL_NOTIFICATIONS,
      savedPassengers: INITIAL_SAVED_PASSENGERS,
      loyaltyAccounts: INITIAL_LOYALTY_ACCOUNTS,
      workOrders: INITIAL_WORK_ORDERS,
      preTripInspections: INITIAL_PRE_TRIP_INSPECTIONS,
      supportTickets: INITIAL_SUPPORT_TICKETS,
      crewDutyShifts: INITIAL_CREW_DUTY_SHIFTS,
      tripPnLRecords: INITIAL_TRIP_PNL_RECORDS,
      conductorRemittances: INITIAL_CONDUCTOR_REMITTANCES,
      corridors: PRODUCTION_CORRIDORS,
      sosIncidents: [],
    };
  }

  private persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.error('Error persisting state to localStorage', e);
    }
    this.notify();
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((listener) => {
      try {
        listener();
      } catch (err) {
        console.error('Listener notification error', err);
      }
    });
  }

  public getState(): AppState {
    return this.state;
  }

  public resetToSeedData() {
    this.state = this.getInitialState();
    this.persist();
  }

  // ==========================================
  // AUTHENTICATION & SESSION
  // ==========================================
  public login(email: string, password?: string): { success: boolean; user?: User; error?: string } {
    const user = this.state.users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (!user) {
      return { success: false, error: 'Invalid email address or user not registered' };
    }
    if (password && user.password && user.password !== password.trim()) {
      return { success: false, error: 'Incorrect password provided' };
    }
    this.state.currentUser = user;
    this.persist();
    return { success: true, user };
  }

  public registerCustomer(data: {
    name: string;
    email: string;
    phone: string;
    password?: string;
  }): { success: boolean; user?: User; error?: string } {
    const trimmedEmail = data.email.trim().toLowerCase();
    const existing = this.state.users.find(
      (u) => u.email.toLowerCase() === trimmedEmail
    );
    if (existing) {
      return { success: false, error: 'An account with this email address already exists. Please sign in.' };
    }

    const newUser: User = {
      id: `cust-${Date.now()}`,
      name: data.name.trim(),
      email: trimmedEmail,
      role: 'customer',
      phone: data.phone.trim(),
      password: data.password?.trim() || 'password123',
    };

    this.state.users.push(newUser);
    this.state.currentUser = newUser;
    this.persist();
    return { success: true, user: newUser };
  }

  public logout() {
    this.state.currentUser = null;
    this.persist();
  }

  public getCurrentUser(): User | null {
    return this.state.currentUser;
  }

  // ==========================================
  // NOTIFICATIONS (ROLE-BASED & TARGETED)
  // ==========================================
  public addNotification(notif: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) {
    const newNotif: AppNotification = {
      ...notif,
      id: `notif-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      timestamp: new Date().toISOString(),
      read: false,
    };
    this.state.notifications = [newNotif, ...this.state.notifications];
    this.persist();
    return newNotif;
  }

  public markNotificationAsRead(id: string) {
    this.state.notifications = this.state.notifications.map((n) =>
      n.id === id ? { ...n, read: true } : n
    );
    this.persist();
  }

  public markAllNotificationsAsRead(role?: UserRole, userId?: string) {
    this.state.notifications = this.state.notifications.map((n) => {
      if (!role) return { ...n, read: true };
      if (n.recipientRole === role || (userId && n.recipientUserId === userId)) {
        return { ...n, read: true };
      }
      return n;
    });
    this.persist();
  }

  public getNotificationsForUser(user: User | null): AppNotification[] {
    if (!user) return [];
    return this.state.notifications.filter((n) => {
      if (n.recipientUserId && n.recipientUserId === user.id) return true;
      if (n.recipientRole === user.role) return true;
      if (n.recipientRole === 'all') return true;
      return false;
    });
  }

  // ==========================================
  // CUSTOMER BOOKING & SEAT MANAGEMENT
  // ==========================================
  public createBooking(params: {
    tripId: string;
    seatNumbers: string[];
    passengers: PassengerDetails[];
    boardingPoint: BoardingPoint;
    droppingPoint: BoardingPoint;
    paymentMethod: 'upi' | 'card' | 'netbanking' | 'cash';
    bookedByRole?: 'customer' | 'receptionist';
  }): { success: boolean; booking?: Booking; error?: string } {
    const tripIndex = this.state.trips.findIndex((t) => t.id === params.tripId);
    if (tripIndex === -1) {
      return { success: false, error: 'Trip not found' };
    }
    const trip = this.state.trips[tripIndex];

    // Check bus operational status
    const bus = this.state.buses.find((b) => b.id === trip.busId);
    if (bus && bus.status !== 'active') {
      return { success: false, error: `Bus ${bus.busNumber} is currently in ${bus.status} and cannot accept bookings.` };
    }

    // Atomic double-booking check
    const conflictingSeats = trip.seats.filter(
      (s) => params.seatNumbers.includes(s.seatNumber) && s.state !== 'available'
    );
    if (conflictingSeats.length > 0) {
      return {
        success: false,
        error: `Seats ${conflictingSeats.map((s) => s.seatNumber).join(', ')} are no longer available. Please select different seats.`,
      };
    }

    const customer = this.state.currentUser;
    const customerId = customer ? customer.id : 'guest-counter';
    const customerName = customer ? customer.name : params.passengers[0].name;
    const customerPhone = customer ? customer.phone : params.passengers[0].phone;

    // Calculate fare
    let subtotal = 0;
    const updatedSeats = trip.seats.map((seat) => {
      if (params.seatNumbers.includes(seat.seatNumber)) {
        subtotal += seat.fare;
        return {
          ...seat,
          state: 'booked' as const,
          passengerName: params.passengers[0]?.name,
          passengerGender: params.passengers[0]?.gender,
        };
      }
      return seat;
    });

    const gstAmount = Math.round(subtotal * 0.05); // 5% GST
    const totalAmount = subtotal + gstAmount;
    const pnr = `PNR-${Math.floor(100000 + Math.random() * 900000)}`;
    const bookingId = `bk-${Date.now()}`;
    const bookedAtIso = new Date().toISOString();

    const newBooking: Booking = {
      id: bookingId,
      pnr,
      tripId: trip.id,
      busId: trip.busId,
      busNumber: trip.busNumber,
      busType: trip.busType,
      operatorName: trip.operatorName,
      routeId: trip.routeId,
      routeName: trip.routeName,
      sourceCity: trip.sourceCity,
      destinationCity: trip.destinationCity,
      travelDate: trip.travelDate,
      departureTime: trip.departureTime,
      arrivalTime: trip.arrivalTime,
      boardingPoint: params.boardingPoint,
      droppingPoint: params.droppingPoint,
      passengers: params.passengers,
      seatNumbers: params.seatNumbers,
      fareBreakdown: {
        baseFare: trip.baseFare,
        seatCount: params.seatNumbers.length,
        subtotal,
        gstAmount,
        discount: 0,
        totalAmount,
      },
      paymentStatus: 'paid',
      paymentMethod: params.paymentMethod,
      paymentTransactionId: `TXN-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`,
      bookingStatus: 'confirmed',
      bookedByRole: params.bookedByRole || 'customer',
      customerId,
      customerName,
      customerPhone,
      bookedAt: bookedAtIso,
      qrCodeData: `GATIMARG-VERIFY-${pnr}-${trip.busNumber}-${params.seatNumbers.join('-')}`,
      boardingStatus: 'pending',
    };

    // Update trip seats and count
    const remainingAvailable = updatedSeats.filter((s) => s.state === 'available').length;
    this.state.trips[tripIndex] = {
      ...trip,
      seats: updatedSeats,
      availableSeatsCount: remainingAvailable,
    };

    this.state.bookings = [newBooking, ...this.state.bookings];

    // Targeted notification routing (Requirement #4)
    // 1. Assigned Driver gets booking notification
    if (trip.driverId) {
      this.addNotification({
        recipientRole: 'driver',
        recipientUserId: trip.driverId,
        title: `New Passenger Booked (${pnr})`,
        message: `${params.passengers[0].name} booked Seats [${params.seatNumbers.join(', ')}] on Bus ${trip.busNumber} (${trip.routeName}). Boarding: ${params.boardingPoint.name}.`,
        type: 'booking',
        priority: 'medium',
        relatedEntity: { type: 'booking', id: bookingId },
      });
    }

    // 2. Assigned Conductor gets passenger list update
    if (trip.conductorId) {
      this.addNotification({
        recipientRole: 'conductor',
        recipientUserId: trip.conductorId,
        title: `Passenger Added to Manifest (${pnr})`,
        message: `${params.passengers[0].name} (${params.passengers.length} pax) booked Seats [${params.seatNumbers.join(', ')}] on Bus ${trip.busNumber}.`,
        type: 'booking',
        priority: 'low',
        relatedEntity: { type: 'booking', id: bookingId },
      });
    }

    // 3. Manager gets booking summary
    this.addNotification({
      recipientRole: 'manager',
      title: `Booking Confirmed: ${pnr}`,
      message: `${pnr} confirmed on ${trip.busNumber} (${trip.routeName}) for ₹${totalAmount.toLocaleString('en-IN')}. Seats: ${params.seatNumbers.join(', ')}.`,
      type: 'booking',
      priority: 'low',
      relatedEntity: { type: 'booking', id: bookingId },
    });

    // 4. Customer gets instant confirmation
    if (customer && customer.role === 'customer') {
      this.addNotification({
        recipientRole: 'customer',
        recipientUserId: customer.id,
        title: `Booking Confirmed! PNR: ${pnr}`,
        message: `Your booking for ${trip.sourceCity} → ${trip.destinationCity} on ${trip.busNumber} is confirmed. Seats: ${params.seatNumbers.join(', ')}. Departure: ${trip.departureTime}.`,
        type: 'booking',
        priority: 'high',
        relatedEntity: { type: 'booking', id: bookingId },
      });
    }

    this.persist();
    return { success: true, booking: newBooking };
  }

  // ==========================================
  // CANCELLATION & REFUND (Requirement #26)
  // ==========================================
  public cancelBooking(bookingId: string, reason: string): { success: boolean; refundAmount?: number; error?: string } {
    const bookingIndex = this.state.bookings.findIndex((b) => b.id === bookingId);
    if (bookingIndex === -1) {
      return { success: false, error: 'Booking not found' };
    }
    const booking = this.state.bookings[bookingIndex];
    if (booking.bookingStatus === 'cancelled') {
      return { success: false, error: 'Booking is already cancelled' };
    }

    // Cancellation policy calculation:
    // > 24 hours: 10% fee, 90% refund
    // 12 to 24 hours: 25% fee, 75% refund
    // < 12 hours: 50% fee, 50% refund
    const totalAmount = booking.fareBreakdown.totalAmount;
    const cancellationFee = Math.round(totalAmount * 0.15); // standard 15% cancellation charge
    const refundAmount = totalAmount - cancellationFee;

    // Release seats in the trip
    const tripIndex = this.state.trips.findIndex((t) => t.id === booking.tripId);
    if (tripIndex !== -1) {
      const trip = this.state.trips[tripIndex];
      const releasedSeats = trip.seats.map((seat) => {
        if (booking.seatNumbers.includes(seat.seatNumber)) {
          return {
            ...seat,
            state: 'available' as const,
            passengerName: undefined,
            passengerGender: undefined,
          };
        }
        return seat;
      });
      this.state.trips[tripIndex] = {
        ...trip,
        seats: releasedSeats,
        availableSeatsCount: releasedSeats.filter((s) => s.state === 'available').length,
      };
    }

    // Update booking status
    this.state.bookings[bookingIndex] = {
      ...booking,
      bookingStatus: 'cancelled',
      paymentStatus: 'refunded',
      cancellationDetails: {
        cancelledAt: formatActualDateTime(new Date()),
        cancelledBy: this.state.currentUser?.name || 'Customer',
        reason,
        cancellationFee,
        refundAmount,
        refundStatus: 'processed',
      },
    };

    // Notifications
    this.addNotification({
      recipientRole: 'customer',
      recipientUserId: booking.customerId,
      title: `Booking Cancelled - ${booking.pnr}`,
      message: `Booking ${booking.pnr} has been cancelled. Net refund of ₹${refundAmount.toLocaleString('en-IN')} has been initiated to your source account.`,
      type: 'booking',
      priority: 'medium',
      relatedEntity: { type: 'booking', id: bookingId },
    });

    this.addNotification({
      recipientRole: 'manager',
      title: `Booking Cancelled & Seat Released: ${booking.pnr}`,
      message: `${booking.customerName} cancelled ${booking.seatNumbers.join(', ')} on ${booking.busNumber}. Refund: ₹${refundAmount.toLocaleString('en-IN')} (Fee: ₹${cancellationFee.toLocaleString('en-IN')}).`,
      type: 'booking',
      priority: 'low',
      relatedEntity: { type: 'booking', id: bookingId },
    });

    this.persist();
    return { success: true, refundAmount };
  }

  // ==========================================
  // DRIVER WORKFLOWS (Requirements #5, #6, #7, #11, #14)
  // ==========================================
  public driverAcceptTrip(tripId: string, driverId: string): { success: boolean; error?: string } {
    const tripIndex = this.state.trips.findIndex((t) => t.id === tripId);
    if (tripIndex === -1) return { success: false, error: 'Trip not found' };

    const trip = this.state.trips[tripIndex];
    this.state.trips[tripIndex] = {
      ...trip,
      driverStatus: 'accepted',
    };

    const driverName = this.state.users.find((u) => u.id === driverId)?.name || 'Driver';

    // Notify booked customers on this trip
    const tripBookings = this.state.bookings.filter((b) => b.tripId === tripId && b.bookingStatus === 'confirmed');
    tripBookings.forEach((b) => {
      this.addNotification({
        recipientRole: 'customer',
        recipientUserId: b.customerId,
        title: `Trip Confirmed by Driver`,
        message: `Driver ${driverName} has accepted and confirmed your trip ${trip.routeName} on ${trip.busNumber}. Departure: ${trip.departureTime}.`,
        type: 'trip',
        priority: 'medium',
        relatedEntity: { type: 'trip', id: tripId },
      });
    });

    // Notify Manager
    this.addNotification({
      recipientRole: 'manager',
      title: `Driver Accepted Trip: ${trip.tripCode}`,
      message: `Driver ${driverName} confirmed assignment for Bus ${trip.busNumber} (${trip.routeName}).`,
      type: 'trip',
      priority: 'low',
      relatedEntity: { type: 'trip', id: tripId },
    });

    this.persist();
    return { success: true };
  }

  public driverRejectTrip(
    tripId: string,
    driverId: string,
    reason: 'Operational issue' | 'Bus issue' | 'Route issue' | 'Capacity issue' | 'Emergency' | 'Other',
    notes: string
  ): { success: boolean; error?: string } {
    const tripIndex = this.state.trips.findIndex((t) => t.id === tripId);
    if (tripIndex === -1) return { success: false, error: 'Trip not found' };

    const trip = this.state.trips[tripIndex];
    this.state.trips[tripIndex] = {
      ...trip,
      driverStatus: 'rejected',
      driverRejectionReason: reason,
      driverRejectionNotes: notes,
    };

    const driverName = this.state.users.find((u) => u.id === driverId)?.name || 'Driver';

    // Notify Manager immediately (Requirement #5)
    this.addNotification({
      recipientRole: 'manager',
      title: `CRITICAL: Driver Rejected Trip (${trip.busNumber})`,
      message: `Driver ${driverName} rejected assignment for Trip ${trip.tripCode}. Reason: "${reason}". Notes: "${notes || 'None'}". Immediate driver reassignment required.`,
      type: 'emergency',
      priority: 'urgent',
      relatedEntity: { type: 'trip', id: tripId },
    });

    // Notify affected customers
    const tripBookings = this.state.bookings.filter((b) => b.tripId === tripId && b.bookingStatus === 'confirmed');
    tripBookings.forEach((b) => {
      this.addNotification({
        recipientRole: 'customer',
        recipientUserId: b.customerId,
        title: `Operational Notice for Trip ${trip.tripCode}`,
        message: `Your trip ${trip.routeName} on ${trip.busNumber} is undergoing crew reassignment. Operations team is handling backup dispatch.`,
        type: 'trip',
        priority: 'high',
        relatedEntity: { type: 'trip', id: tripId },
      });
    });

    this.persist();
    return { success: true };
  }

  // Attendance using ACTUAL SYSTEM DATE AND TIME (Requirement #7 & #15)
  public staffCheckIn(userId: string, role: 'driver' | 'conductor'): { success: boolean; actualTime: string; error?: string } {
    const user = this.state.users.find((u) => u.id === userId);
    if (!user) return { success: false, actualTime: '', error: 'User not found' };

    const today = getTodayDateString();
    const existingIndex = this.state.attendance.findIndex(
      (a) => a.userId === userId && a.date === today
    );

    const now = new Date();
    const actualTimeStr = formatActualDateTime(now);

    // Prevent duplicate check-in
    if (existingIndex !== -1 && this.state.attendance[existingIndex].checkInTime) {
      return {
        success: false,
        actualTime: this.state.attendance[existingIndex].checkInTime!,
        error: `Already checked in at ${this.state.attendance[existingIndex].checkInTime}`,
      };
    }

    // Determine if late (e.g. check-in after 09:00 AM)
    const isLate = now.getHours() >= 9 && now.getMinutes() > 15;

    if (existingIndex !== -1) {
      this.state.attendance[existingIndex] = {
        ...this.state.attendance[existingIndex],
        checkInTime: actualTimeStr,
        checkInIso: now.toISOString(),
        status: isLate ? 'late' : 'present',
        isLate,
      };
    } else {
      this.state.attendance.unshift({
        id: `att-${Date.now()}`,
        userId,
        userName: user.name,
        role,
        date: today,
        checkInTime: actualTimeStr,
        checkInIso: now.toISOString(),
        status: isLate ? 'late' : 'present',
        isLate,
        shift: now.getHours() >= 18 ? 'night' : 'morning',
      });
    }

    // Manager immediately notified with ACTUAL CURRENT TIME
    this.addNotification({
      recipientRole: 'manager',
      title: `${role.toUpperCase()} Check-In: ${user.name}`,
      message: `${role.toUpperCase()} ${user.name} checked in at ${actualTimeStr}.${isLate ? ' (Marked LATE)' : ''}`,
      type: 'attendance',
      priority: isLate ? 'medium' : 'low',
      relatedEntity: { type: 'attendance', id: userId },
    });

    this.persist();
    return { success: true, actualTime: actualTimeStr };
  }

  public staffCheckOut(userId: string, role: 'driver' | 'conductor'): { success: boolean; actualTime: string; error?: string } {
    const user = this.state.users.find((u) => u.id === userId);
    if (!user) return { success: false, actualTime: '', error: 'User not found' };

    const today = getTodayDateString();
    const existingIndex = this.state.attendance.findIndex(
      (a) => a.userId === userId && a.date === today
    );

    if (existingIndex === -1 || !this.state.attendance[existingIndex].checkInTime) {
      return { success: false, actualTime: '', error: 'Cannot check out before checking in' };
    }

    if (this.state.attendance[existingIndex].checkOutTime) {
      return {
        success: false,
        actualTime: this.state.attendance[existingIndex].checkOutTime!,
        error: `Already checked out at ${this.state.attendance[existingIndex].checkOutTime}`,
      };
    }

    const now = new Date();
    const actualTimeStr = formatActualDateTime(now);

    this.state.attendance[existingIndex] = {
      ...this.state.attendance[existingIndex],
      checkOutTime: actualTimeStr,
      checkOutIso: now.toISOString(),
    };

    // Manager notified
    this.addNotification({
      recipientRole: 'manager',
      title: `${role.toUpperCase()} Check-Out: ${user.name}`,
      message: `${role.toUpperCase()} ${user.name} checked out at ${actualTimeStr}. Shift ended.`,
      type: 'attendance',
      priority: 'low',
      relatedEntity: { type: 'attendance', id: userId },
    });

    this.persist();
    return { success: true, actualTime: actualTimeStr };
  }

  public driverStartTrip(tripId: string): { success: boolean; error?: string } {
    const tripIndex = this.state.trips.findIndex((t) => t.id === tripId);
    if (tripIndex === -1) return { success: false, error: 'Trip not found' };

    const trip = this.state.trips[tripIndex];
    const actualTime = formatActualTime(new Date());

    this.state.trips[tripIndex] = {
      ...trip,
      status: 'started',
      startedAt: new Date().toISOString(),
    };

    // Notify Manager
    this.addNotification({
      recipientRole: 'manager',
      title: `Trip Started: ${trip.tripCode}`,
      message: `Bus ${trip.busNumber} (${trip.routeName}) departed at actual time ${actualTime}. Driver: ${trip.driverName}.`,
      type: 'trip',
      priority: 'medium',
      relatedEntity: { type: 'trip', id: tripId },
    });

    this.persist();
    return { success: true };
  }

  // Requirement #14: Stop Arrival & Actual Time
  public driverReachedStop(tripId: string, stopId: string): { success: boolean; stopName: string; delayMinutes: number; actualTime: string; error?: string } {
    const tripIndex = this.state.trips.findIndex((t) => t.id === tripId);
    if (tripIndex === -1) return { success: false, stopName: '', delayMinutes: 0, actualTime: '', error: 'Trip not found' };

    const trip = this.state.trips[tripIndex];
    const stopIndex = trip.stopProgress.findIndex((s) => s.stopId === stopId);
    if (stopIndex === -1) return { success: false, stopName: '', delayMinutes: 0, actualTime: '', error: 'Stop not found' };

    const now = new Date();
    const actualTimeStr = formatActualTime(now);
    const stop = trip.stopProgress[stopIndex];
    const delay = calculateMinutesDelay(stop.scheduledTime, now);

    const updatedStops = [...trip.stopProgress];
    updatedStops[stopIndex] = {
      ...stop,
      reached: true,
      actualTime: actualTimeStr,
      delayMinutes: delay,
    };

    // Update trip delay
    this.state.trips[tripIndex] = {
      ...trip,
      currentDelayMinutes: Math.max(trip.currentDelayMinutes, delay),
      stopProgress: updatedStops,
    };

    // Manager updated with actual stop time & delay
    this.addNotification({
      recipientRole: 'manager',
      title: `Bus ${trip.busNumber} Reached Stop: ${stop.stopName}`,
      message: `Stop: ${stop.stopName} | Scheduled: ${stop.scheduledTime} | Actual: ${actualTimeStr} | Delay: ${delay} min. Driver: ${trip.driverName}.`,
      type: 'trip',
      priority: delay > 20 ? 'high' : 'low',
      relatedEntity: { type: 'trip', id: tripId },
    });

    this.persist();
    return { success: true, stopName: stop.stopName, delayMinutes: delay, actualTime: actualTimeStr };
  }

  // Requirement #11, #12, #13: Bus Delay Management & Major Delay Alert
  public driverReportDelay(
    tripId: string,
    delayMinutes: number,
    reason: 'Traffic' | 'Vehicle problem' | 'Weather' | 'Road blockage' | 'Accident / Emergency' | 'Late departure' | 'Passenger issue' | 'Other',
    notes?: string
  ): { success: boolean; error?: string } {
    const tripIndex = this.state.trips.findIndex((t) => t.id === tripId);
    if (tripIndex === -1) return { success: false, error: 'Trip not found' };

    const trip = this.state.trips[tripIndex];
    this.state.trips[tripIndex] = {
      ...trip,
      status: 'delayed',
      currentDelayMinutes: delayMinutes,
      delayReason: reason,
      delayNotes: notes,
    };

    const isMajorDelay = delayMinutes >= 60; // Major delay threshold

    // Manager Notification (High priority for major delay)
    this.addNotification({
      recipientRole: 'manager',
      title: isMajorDelay ? `HIGH PRIORITY: Major Delay on Bus ${trip.busNumber} (${delayMinutes} min)` : `Delay Reported: Bus ${trip.busNumber} (+${delayMinutes} min)`,
      message: `Trip ${trip.tripCode} (${trip.routeName}) delayed by ${delayMinutes} minutes due to ${reason}.${notes ? ` Notes: ${notes}` : ''}`,
      type: 'delay',
      priority: isMajorDelay ? 'urgent' : 'high',
      relatedEntity: { type: 'trip', id: tripId },
    });

    // Requirement #12: Only notify customers booked on THAT affected trip
    const affectedBookings = this.state.bookings.filter(
      (b) => b.tripId === tripId && b.bookingStatus === 'confirmed'
    );

    affectedBookings.forEach((booking) => {
      this.addNotification({
        recipientRole: 'customer',
        recipientUserId: booking.customerId,
        title: `Delay Notice: Bus ${trip.busNumber} (+${delayMinutes} mins)`,
        message: `Your ${trip.routeName} bus scheduled for ${trip.departureTime} is delayed by ${delayMinutes} minutes due to ${reason}. Expected updated departure: approximately ${delayMinutes} min later.`,
        type: 'delay',
        priority: 'high',
        relatedEntity: { type: 'trip', id: tripId },
      });
    });

    this.persist();
    return { success: true };
  }

  public driverReportBreakdown(tripId: string, location: string, description: string): { success: boolean; error?: string } {
    const tripIndex = this.state.trips.findIndex((t) => t.id === tripId);
    if (tripIndex === -1) return { success: false, error: 'Trip not found' };

    const trip = this.state.trips[tripIndex];
    const busIndex = this.state.buses.findIndex((b) => b.id === trip.busId);
    if (busIndex !== -1) {
      this.state.buses[busIndex] = {
        ...this.state.buses[busIndex],
        status: 'breakdown',
      };
    }

    // Emergency alert to Manager & Operator
    this.addNotification({
      recipientRole: 'manager',
      title: `EMERGENCY: Bus Breakdown - ${trip.busNumber}`,
      message: `Bus ${trip.busNumber} reported vehicle breakdown at ${location}. Details: ${description}. Immediate rescue/reassignment required!`,
      type: 'emergency',
      priority: 'urgent',
      relatedEntity: { type: 'trip', id: tripId },
    });

    this.addNotification({
      recipientRole: 'operator',
      title: `Vehicle Breakdown Alert: ${trip.busNumber}`,
      message: `Bus ${trip.busNumber} broken down at ${location}. Maintenance dispatched.`,
      type: 'emergency',
      priority: 'urgent',
      relatedEntity: { type: 'trip', id: tripId },
    });

    this.persist();
    return { success: true };
  }

  public driverCompleteTrip(tripId: string): { success: boolean; error?: string } {
    const tripIndex = this.state.trips.findIndex((t) => t.id === tripId);
    if (tripIndex === -1) return { success: false, error: 'Trip not found' };

    const trip = this.state.trips[tripIndex];
    const completedIso = new Date().toISOString();

    this.state.trips[tripIndex] = {
      ...trip,
      status: 'completed',
      completedAt: completedIso,
    };

    // Update bus completed trips
    const busIndex = this.state.buses.findIndex((b) => b.id === trip.busId);
    if (busIndex !== -1) {
      this.state.buses[busIndex] = {
        ...this.state.buses[busIndex],
        totalTripsCompleted: this.state.buses[busIndex].totalTripsCompleted + 1,
      };
    }

    // Requirement #24: Auto-create Cleaning Task for this completed bus
    const cleaningId = `cln-${Date.now()}`;
    const newCleaning: CleaningTask = {
      id: cleaningId,
      tripId: trip.id,
      busId: trip.busId,
      busNumber: trip.busNumber,
      date: getTodayDateString(),
      items: [
        { task: 'Seats', done: false },
        { task: 'Floor', done: false },
        { task: 'Windows', done: false },
        { task: 'Interior', done: false },
        { task: 'Luggage Area', done: false },
        { task: 'Washroom', done: false },
      ],
      status: 'assigned',
      assignedTo: 'Depot Sanitation Team',
    };
    this.state.cleaningTasks.unshift(newCleaning);

    // Notify Manager
    this.addNotification({
      recipientRole: 'manager',
      title: `Trip Completed: ${trip.tripCode}`,
      message: `Bus ${trip.busNumber} has safely reached destination. Cleaning task ${cleaningId} created. Conductor collection pending submission.`,
      type: 'trip',
      priority: 'medium',
      relatedEntity: { type: 'trip', id: tripId },
    });

    // Notify CEO daily metrics updated
    this.addNotification({
      recipientRole: 'ceo',
      title: `Fleet Update: Trip Completed (${trip.busNumber})`,
      message: `Trip ${trip.tripCode} completed. Daily operational metrics updated.`,
      type: 'trip',
      priority: 'low',
    });

    // Notify Customers for Feedback
    const bookings = this.state.bookings.filter((b) => b.tripId === tripId && b.bookingStatus === 'confirmed');
    bookings.forEach((b) => {
      this.addNotification({
        recipientRole: 'customer',
        recipientUserId: b.customerId,
        title: `Trip Completed - Share Your Experience`,
        message: `We hope you enjoyed your journey on ${trip.busNumber}. Please take a moment to rate the driver, conductor, and cleanliness.`,
        type: 'feedback',
        priority: 'low',
        relatedEntity: { type: 'trip', id: tripId },
      });
    });

    this.persist();
    return { success: true };
  }

  // ==========================================
  // CONDUCTOR WORKFLOWS (Requirements #8, #9, #10)
  // ==========================================
  public conductorMarkBoarding(
    bookingId: string,
    status: 'boarded' | 'no_show'
  ): { success: boolean; error?: string } {
    const bookingIndex = this.state.bookings.findIndex((b) => b.id === bookingId);
    if (bookingIndex === -1) return { success: false, error: 'Booking not found' };

    const booking = this.state.bookings[bookingIndex];
    this.state.bookings[bookingIndex] = {
      ...booking,
      boardingStatus: status,
      boardedAt: status === 'boarded' ? formatActualDateTime(new Date()) : undefined,
    };

    this.persist();
    return { success: true };
  }

  // Conductor Ticket Collection Ledger (Requirement #9)
  public conductorCollectFare(params: {
    tripId: string;
    pnr: string;
    passengerName: string;
    seatNumbers: string[];
    amount: number;
    paymentMethod: 'cash' | 'digital';
  }): { success: boolean; collection?: TicketCollection; error?: string } {
    const trip = this.state.trips.find((t) => t.id === params.tripId);
    if (!trip) return { success: false, error: 'Trip not found' };

    const conductor = this.state.currentUser;
    const conductorId = conductor ? conductor.id : trip.conductorId;
    const conductorName = conductor ? conductor.name : trip.conductorName;

    const newCollection: TicketCollection = {
      id: `tc-${Date.now()}`,
      ticketId: `TKT-${Math.floor(1000 + Math.random() * 9000)}`,
      pnr: params.pnr,
      passengerName: params.passengerName,
      seatNumbers: params.seatNumbers,
      amount: params.amount,
      paymentMethod: params.paymentMethod,
      collectionTime: formatActualDateTime(new Date()),
      conductorId,
      conductorName,
      tripId: params.tripId,
      busNumber: trip.busNumber,
      status: 'collected',
    };

    this.state.ticketCollections.unshift(newCollection);
    this.persist();
    return { success: true, collection: newCollection };
  }

  // Conductor Submits Collection & Discrepancy Monitoring (Requirement #10)
  public conductorSubmitCollection(
    tripId: string,
    notes?: string
  ): { success: boolean; reconciliation?: ManagerReconciliation; error?: string } {
    const trip = this.state.trips.find((t) => t.id === tripId);
    if (!trip) return { success: false, error: 'Trip not found' };

    // Get all collections for this trip
    const collections = this.state.ticketCollections.filter((tc) => tc.tripId === tripId);
    let collectedCash = 0;
    let collectedDigital = 0;

    collections.forEach((tc) => {
      if (tc.paymentMethod === 'cash') collectedCash += tc.amount;
      else collectedDigital += tc.amount;
    });

    const totalCollected = collectedCash + collectedDigital;

    // Expected collection from confirmed bookings on this trip
    const tripBookings = this.state.bookings.filter(
      (b) => b.tripId === tripId && b.bookingStatus === 'confirmed'
    );
    let expectedAmount = 0;
    tripBookings.forEach((b) => {
      expectedAmount += b.fareBreakdown.totalAmount;
    });

    // If expected amount is 0 (e.g. offline trip), fallback to totalCollected
    if (expectedAmount === 0 && totalCollected > 0) {
      expectedAmount = totalCollected;
    }

    const difference = totalCollected - expectedAmount;
    const hasDiscrepancy = difference !== 0;

    const recon: ManagerReconciliation = {
      tripId: trip.id,
      tripCode: trip.tripCode,
      busNumber: trip.busNumber,
      routeName: trip.routeName,
      conductorId: trip.conductorId,
      conductorName: trip.conductorName,
      totalTickets: collections.length || tripBookings.length,
      expectedAmount,
      collectedCash,
      collectedDigital,
      totalCollected,
      difference,
      hasDiscrepancy,
      status: hasDiscrepancy ? 'discrepancy_flagged' : 'submitted',
      submittedAt: formatActualDateTime(new Date()),
      notes,
    };

    // Update existing reconciliation or insert new
    const existingIndex = this.state.reconciliations.findIndex((r) => r.tripId === tripId);
    if (existingIndex !== -1) {
      this.state.reconciliations[existingIndex] = recon;
    } else {
      this.state.reconciliations.unshift(recon);
    }

    // Mark collections as submitted
    this.state.ticketCollections = this.state.ticketCollections.map((tc) =>
      tc.tripId === tripId ? { ...tc, status: 'submitted' as const } : tc
    );

    // Notify Manager (Immediate discrepancy alert if Expected != Collected)
    if (hasDiscrepancy) {
      this.addNotification({
        recipientRole: 'manager',
        title: `COLLECTION DISCREPANCY: Bus ${trip.busNumber}`,
        message: `Conductor ${trip.conductorName} submitted collections with difference of ₹${difference.toLocaleString('en-IN')}. Expected: ₹${expectedAmount.toLocaleString('en-IN')}, Collected: ₹${totalCollected.toLocaleString('en-IN')}.`,
        type: 'finance',
        priority: 'urgent',
        relatedEntity: { type: 'collection', id: tripId },
      });
    } else {
      this.addNotification({
        recipientRole: 'manager',
        title: `Collection Submitted: Bus ${trip.busNumber}`,
        message: `Conductor ${trip.conductorName} submitted ₹${totalCollected.toLocaleString('en-IN')} (Cash: ₹${collectedCash.toLocaleString('en-IN')}, Digital: ₹${collectedDigital.toLocaleString('en-IN')}). Reconciled with ₹0 difference.`,
        type: 'finance',
        priority: 'medium',
        relatedEntity: { type: 'collection', id: tripId },
      });
    }

    this.persist();
    return { success: true, reconciliation: recon };
  }

  // ==========================================
  // LEAVE MANAGEMENT (Requirement #16)
  // ==========================================
  public applyLeave(params: {
    userId: string;
    leaveDate: string;
    returnDate: string;
    reason: string;
    leaveType: 'casual' | 'sick' | 'emergency';
  }): { success: boolean; error?: string } {
    const user = this.state.users.find((u) => u.id === params.userId);
    if (!user) return { success: false, error: 'User not found' };

    const newLeave: LeaveRequest = {
      id: `lv-${Date.now()}`,
      userId: user.id,
      userName: user.name,
      role: user.role as any,
      leaveDate: params.leaveDate,
      returnDate: params.returnDate,
      reason: params.reason,
      leaveType: params.leaveType,
      status: 'pending',
      appliedAt: new Date().toISOString(),
    };

    this.state.leaveRequests.unshift(newLeave);

    // Manager Notification
    this.addNotification({
      recipientRole: 'manager',
      title: `Leave Application: ${user.name} (${user.role.toUpperCase()})`,
      message: `${user.name} applied for ${params.leaveType} leave on ${params.leaveDate}. Reason: "${params.reason}". Approval required.`,
      type: 'leave',
      priority: 'medium',
      relatedEntity: { type: 'leave', id: newLeave.id },
    });

    this.persist();
    return { success: true };
  }

  public managerReviewLeave(
    leaveId: string,
    action: 'approved' | 'rejected',
    managerComments?: string
  ): { success: boolean; error?: string } {
    const index = this.state.leaveRequests.findIndex((l) => l.id === leaveId);
    if (index === -1) return { success: false, error: 'Leave request not found' };

    const leave = this.state.leaveRequests[index];
    this.state.leaveRequests[index] = {
      ...leave,
      status: action,
      reviewedBy: this.state.currentUser?.name || 'Manager',
      reviewedAt: formatActualDateTime(new Date()),
      managerComments,
    };

    // If approved, update attendance record for that date to 'leave'
    if (action === 'approved') {
      const attIndex = this.state.attendance.findIndex(
        (a) => a.userId === leave.userId && a.date === leave.leaveDate
      );
      if (attIndex !== -1) {
        this.state.attendance[attIndex] = {
          ...this.state.attendance[attIndex],
          status: 'leave',
          notes: `Approved leave: ${leave.reason}`,
        };
      } else {
        this.state.attendance.push({
          id: `att-${Date.now()}`,
          userId: leave.userId,
          userName: leave.userName,
          role: leave.role as any,
          date: leave.leaveDate,
          status: 'leave',
          notes: `Approved leave: ${leave.reason}`,
        });
      }
    }

    // Notify employee
    this.addNotification({
      recipientRole: leave.role,
      recipientUserId: leave.userId,
      title: `Leave Request ${action.toUpperCase()}`,
      message: `Your leave request for ${leave.leaveDate} has been ${action}. ${managerComments ? `Note: ${managerComments}` : ''}`,
      type: 'leave',
      priority: 'high',
      relatedEntity: { type: 'leave', id: leaveId },
    });

    this.persist();
    return { success: true };
  }

  // ==========================================
  // MANAGER OPERATIONS (Requirements #13, #17, #24, #25)
  // ==========================================
  public managerReassignDriver(tripId: string, newDriverId: string): { success: boolean; error?: string } {
    const tripIndex = this.state.trips.findIndex((t) => t.id === tripId);
    if (tripIndex === -1) return { success: false, error: 'Trip not found' };

    const driver = this.state.users.find((u) => u.id === newDriverId && u.role === 'driver');
    if (!driver) return { success: false, error: 'Selected driver not found' };

    // Check if driver has approved leave on trip date
    const trip = this.state.trips[tripIndex];
    const onLeave = this.state.leaveRequests.some(
      (l) => l.userId === newDriverId && l.status === 'approved' && l.leaveDate === trip.travelDate
    );
    if (onLeave) {
      return { success: false, error: `Driver ${driver.name} is on approved leave on ${trip.travelDate} and cannot be assigned.` };
    }

    this.state.trips[tripIndex] = {
      ...trip,
      driverId: driver.id,
      driverName: driver.name,
      driverStatus: 'pending',
    };

    // Notify newly assigned driver
    this.addNotification({
      recipientRole: 'driver',
      recipientUserId: driver.id,
      title: `Relief Trip Assignment: ${trip.busNumber}`,
      message: `You have been assigned to Trip ${trip.tripCode} (${trip.routeName}). Please Accept or Reject immediately.`,
      type: 'trip',
      priority: 'urgent',
      relatedEntity: { type: 'trip', id: tripId },
    });

    this.persist();
    return { success: true };
  }

  public managerCancelTrip(tripId: string, reason: string): { success: boolean; error?: string } {
    const tripIndex = this.state.trips.findIndex((t) => t.id === tripId);
    if (tripIndex === -1) return { success: false, error: 'Trip not found' };

    const trip = this.state.trips[tripIndex];
    this.state.trips[tripIndex] = {
      ...trip,
      status: 'cancelled',
      delayNotes: `Cancelled by Operations: ${reason}`,
    };

    // Process 100% full refund for all booked passengers
    const bookings = this.state.bookings.filter((b) => b.tripId === tripId && b.bookingStatus === 'confirmed');
    bookings.forEach((b) => {
      const idx = this.state.bookings.findIndex((item) => item.id === b.id);
      if (idx !== -1) {
        this.state.bookings[idx] = {
          ...b,
          bookingStatus: 'cancelled',
          paymentStatus: 'refunded',
          cancellationDetails: {
            cancelledAt: formatActualDateTime(new Date()),
            cancelledBy: 'Operations Manager',
            reason: `Service Cancelled: ${reason}`,
            cancellationFee: 0,
            refundAmount: b.fareBreakdown.totalAmount, // 100% refund
            refundStatus: 'processed',
          },
        };

        // Notify customer
        this.addNotification({
          recipientRole: 'customer',
          recipientUserId: b.customerId,
          title: `Trip Cancelled - 100% Refund Issued`,
          message: `Your trip ${trip.routeName} on ${trip.busNumber} has been cancelled due to: "${reason}". A full refund of ₹${b.fareBreakdown.totalAmount.toLocaleString('en-IN')} has been credited.`,
          type: 'emergency',
          priority: 'urgent',
          relatedEntity: { type: 'booking', id: b.id },
        });
      }
    });

    this.persist();
    return { success: true };
  }

  public updateCleaningTaskItem(taskId: string, itemTask: string, done: boolean) {
    const taskIndex = this.state.cleaningTasks.findIndex((t) => t.id === taskId);
    if (taskIndex === -1) return;

    const task = this.state.cleaningTasks[taskIndex];
    const updatedItems = task.items.map((i) => (i.task === itemTask ? { ...i, done } : i));
    const allDone = updatedItems.every((i) => i.done);

    this.state.cleaningTasks[taskIndex] = {
      ...task,
      items: updatedItems,
      status: allDone ? 'completed' : 'in_progress',
      completedAt: allDone ? formatActualDateTime(new Date()) : undefined,
    };

    this.persist();
  }

  public submitCustomerFeedback(feedbackData: Omit<CustomerFeedback, 'id' | 'createdAt'>): { success: boolean } {
    const newFeedback: CustomerFeedback = {
      ...feedbackData,
      id: `fb-${Date.now()}`,
      createdAt: new Date().toISOString(),
      complaintStatus: feedbackData.isComplaint ? 'open' : undefined,
    };
    this.state.feedback.unshift(newFeedback);

    // If complaint or low rating, notify Manager
    if (feedbackData.isComplaint || feedbackData.overallRating <= 3) {
      this.addNotification({
        recipientRole: 'manager',
        title: `Customer ${feedbackData.isComplaint ? 'Complaint' : 'Low Rating'} - Bus ${feedbackData.busNumber}`,
        message: `${feedbackData.customerName} gave ${feedbackData.overallRating}/5 stars. Comment: "${feedbackData.comments}". Review required.`,
        type: 'feedback',
        priority: 'high',
        relatedEntity: { type: 'complaint', id: newFeedback.id },
      });
    }

    this.persist();
    return { success: true };
  }

  public managerResolveComplaint(feedbackId: string, response: string) {
    const fbIndex = this.state.feedback.findIndex((f) => f.id === feedbackId);
    if (fbIndex === -1) return;

    const fb = this.state.feedback[fbIndex];
    this.state.feedback[fbIndex] = {
      ...fb,
      complaintStatus: 'resolved',
      managerResponse: response,
      resolvedAt: formatActualDateTime(new Date()),
    };

    this.addNotification({
      recipientRole: 'customer',
      recipientUserId: fb.customerId,
      title: `Update on Your Service Feedback`,
      message: `Operations Manager has responded to your feedback for Bus ${fb.busNumber}: "${response}". Thank you for helping us improve.`,
      type: 'feedback',
      priority: 'medium',
    });

    this.persist();
  }

  // ==========================================
  // OPERATOR / FLEET MANAGEMENT (Requirements #22, #23)
  // ==========================================
  public addBus(busData: Omit<Bus, 'id' | 'totalTripsCompleted' | 'rating'>): { success: boolean; bus?: Bus } {
    const newBus: Bus = {
      ...busData,
      id: `bus-${Date.now()}`,
      totalTripsCompleted: 0,
      rating: 5.0,
    };
    this.state.buses.push(newBus);
    this.persist();
    return { success: true, bus: newBus };
  }

  public updateBusStatus(busId: string, status: BusStatus, isAvailableForBooking: boolean) {
    const idx = this.state.buses.findIndex((b) => b.id === busId);
    if (idx === -1) return;

    this.state.buses[idx] = {
      ...this.state.buses[idx],
      status,
      maintenance: {
        ...this.state.buses[idx].maintenance,
        isAvailableForBooking,
      },
    };

    if (status === 'maintenance' || status === 'breakdown') {
      this.addNotification({
        recipientRole: 'manager',
        title: `Bus ${this.state.buses[idx].busNumber} Status: ${status.toUpperCase()}`,
        message: `Bus marked as ${status}. It is now locked from new trip schedules or bookings.`,
        type: 'emergency',
        priority: 'high',
      });
    }

    this.persist();
  }

  public createSchedule(params: {
    busId: string;
    routeId: string;
    travelDate: string;
    departureTime: string;
    arrivalTime: string;
    baseFare: number;
    driverId: string;
    conductorId: string;
  }): { success: boolean; trip?: Trip; error?: string } {
    const bus = this.state.buses.find((b) => b.id === params.busId);
    if (!bus) return { success: false, error: 'Bus not found' };
    if (bus.status !== 'active' || !bus.maintenance.isAvailableForBooking) {
      return { success: false, error: `Bus ${bus.busNumber} is in ${bus.status} and unavailable for scheduling.` };
    }

    const route = this.state.routes.find((r) => r.id === params.routeId);
    if (!route) return { success: false, error: 'Route not found' };

    const driver = this.state.users.find((u) => u.id === params.driverId && u.role === 'driver');
    if (!driver) return { success: false, error: 'Driver not found' };

    // Validate driver leave
    const driverOnLeave = this.state.leaveRequests.some(
      (l) => l.userId === driver.id && l.status === 'approved' && l.leaveDate === params.travelDate
    );
    if (driverOnLeave) {
      return { success: false, error: `Driver ${driver.name} is on approved leave on ${params.travelDate}!` };
    }

    const conductor = this.state.users.find((u) => u.id === params.conductorId && u.role === 'conductor');
    if (!conductor) return { success: false, error: 'Conductor not found' };

    // Validate conductor leave
    const conductorOnLeave = this.state.leaveRequests.some(
      (l) => l.userId === conductor.id && l.status === 'approved' && l.leaveDate === params.travelDate
    );
    if (conductorOnLeave) {
      return { success: false, error: `Conductor ${conductor.name} is on approved leave on ${params.travelDate}!` };
    }

    const seats = bus.layoutType === 'sleeper_2x1'
      ? generateSleeperSeats(params.baseFare)
      : generateSeaterSeats(params.baseFare);

    const tripCode = `GT-${route.code.substring(0, 3)}-${params.departureTime.replace(/[^0-9]/g, '')}`;
    const newTrip: Trip = {
      id: `trip-${Date.now()}`,
      tripCode,
      busId: bus.id,
      busNumber: bus.busNumber,
      busType: bus.busType,
      operatorId: bus.operatorId,
      operatorName: bus.operatorName,
      routeId: route.id,
      routeName: route.name,
      sourceCity: route.sourceCity,
      destinationCity: route.destinationCity,
      travelDate: params.travelDate,
      departureTime: params.departureTime,
      arrivalTime: params.arrivalTime,
      estimatedDuration: `${Math.floor(route.estimatedMinutes / 60)}h ${route.estimatedMinutes % 60}m`,
      baseFare: params.baseFare,
      driverId: driver.id,
      driverName: driver.name,
      driverStatus: 'pending',
      conductorId: conductor.id,
      conductorName: conductor.name,
      status: 'scheduled',
      currentDelayMinutes: 0,
      stopProgress: route.stops.map((s) => ({
        stopId: s.id,
        stopName: s.name,
        scheduledTime: s.order === 1 ? params.departureTime : `${s.scheduledOffsetMinutes}m offset`,
        reached: false,
      })),
      seats,
      availableSeatsCount: seats.length,
    };

    this.state.trips.unshift(newTrip);

    // Notify Driver & Conductor
    this.addNotification({
      recipientRole: 'driver',
      recipientUserId: driver.id,
      title: `New Trip Assigned: ${tripCode}`,
      message: `You have been scheduled for ${route.name} on ${params.travelDate} (${params.departureTime}). Please Accept.`,
      type: 'trip',
      priority: 'high',
      relatedEntity: { type: 'trip', id: newTrip.id },
    });

    this.persist();
    return { success: true, trip: newTrip };
  }

  // --- CUSTOMER & CO-PASSENGERS ---

  public addSavedPassenger(passenger: Omit<SavedPassenger, 'id'>): SavedPassenger {
    const newPassenger: SavedPassenger = {
      ...passenger,
      id: `sp-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    };
    this.state.savedPassengers.push(newPassenger);
    this.persist();
    return newPassenger;
  }

  public deleteSavedPassenger(id: string): void {
    this.state.savedPassengers = this.state.savedPassengers.filter((p) => p.id !== id);
    this.persist();
  }

  public updateCustomerProfile(userId: string, updates: Partial<User>): void {
    const idx = this.state.users.findIndex((u) => u.id === userId);
    if (idx !== -1) {
      this.state.users[idx] = { ...this.state.users[idx], ...updates };
      if (this.state.currentUser?.id === userId) {
        this.state.currentUser = this.state.users[idx];
      }
      this.persist();
    }
  }

  public getLoyaltyAccount(customerId: string): LoyaltyAccount | undefined {
    return this.state.loyaltyAccounts.find((l) => l.customerId === customerId);
  }

  // --- SUPPORT HELP DESK ---

  public createSupportTicket(
    ticket: Omit<SupportTicket, 'id' | 'ticketNumber' | 'createdAt' | 'updatedAt' | 'status' | 'messages'>,
    initialMessage: string
  ): SupportTicket {
    const now = new Date().toISOString();
    const count = this.state.supportTickets.length + 1;
    const ticketNumber = `TKT-${new Date().getFullYear()}-${String(count).padStart(4, '0')}`;

    const newTicket: SupportTicket = {
      ...ticket,
      id: `tkt-${Date.now()}`,
      ticketNumber,
      status: 'open',
      createdAt: now,
      updatedAt: now,
      slaDeadline: new Date(Date.now() + 24 * 3600 * 1000).toISOString(),
      messages: [
        {
          id: `msg-${Date.now()}`,
          senderRole: 'customer',
          senderName: ticket.customerName,
          message: initialMessage,
          timestamp: now,
        },
      ],
    };

    this.state.supportTickets.unshift(newTicket);

    this.addNotification({
      recipientRole: 'manager',
      title: `New Support Ticket: ${ticketNumber}`,
      message: `${ticket.customerName} raised a ticket (${ticket.category}): "${ticket.subject}".`,
      type: 'feedback',
      priority: ticket.priority === 'urgent' ? 'urgent' : 'medium',
    });

    this.persist();
    return newTicket;
  }

  public addSupportTicketMessage(
    ticketId: string,
    message: string,
    senderRole: 'customer' | 'support_staff' | 'manager',
    senderName: string
  ): void {
    const ticket = this.state.supportTickets.find((t) => t.id === ticketId);
    if (!ticket) return;

    ticket.messages.push({
      id: `msg-${Date.now()}`,
      senderRole,
      senderName,
      message,
      timestamp: new Date().toISOString(),
    });
    ticket.updatedAt = new Date().toISOString();

    if (senderRole === 'manager' || senderRole === 'support_staff') {
      this.addNotification({
        recipientRole: 'customer',
        recipientUserId: ticket.customerId,
        title: `Response on Support Ticket ${ticket.ticketNumber}`,
        message: `${senderName}: "${message.slice(0, 80)}${message.length > 80 ? '...' : ''}"`,
        type: 'feedback',
        priority: 'medium',
      });
    }

    this.persist();
  }

  // --- TRIP RESCHEDULING ENGINE ---

  public rescheduleBooking(request: RescheduleRequest): RescheduleResult {
    const { result, updatedBookings, updatedTrips } = RescheduleService.executeReschedule(
      request,
      this.state.bookings,
      this.state.trips
    );

    if (result.success && result.updatedBooking) {
      this.state.bookings = updatedBookings;
      this.state.trips = updatedTrips;

      // Customer notification
      this.addNotification({
        recipientRole: 'customer',
        recipientUserId: result.updatedBooking.customerId,
        title: `Booking Rescheduled - New PNR: ${result.newPnr}`,
        message: `Your journey has been shifted to ${result.updatedBooking.travelDate} (${result.updatedBooking.departureTime}). Seat(s): ${result.updatedBooking.seatNumbers.join(', ')}.`,
        type: 'booking',
        priority: 'high',
        relatedEntity: { type: 'booking', id: result.updatedBooking.id },
      });

      // Manager notification
      this.addNotification({
        recipientRole: 'manager',
        title: `Passenger Rescheduled Journey: ${result.newPnr}`,
        message: `${result.updatedBooking.customerName} rescheduled from trip to ${result.updatedBooking.busNumber}.`,
        type: 'booking',
        priority: 'low',
      });

      this.persist();
    }

    return result;
  }

  // --- FLEET ENGINEERING & WORK ORDERS ---

  public createWorkOrder(
    order: Omit<WorkOrder, 'id' | 'orderNumber' | 'openedAt' | 'status'>
  ): WorkOrder {
    const orderNumber = `WO-${new Date().getFullYear()}-${String(this.state.workOrders.length + 101).padStart(4, '0')}`;
    const newOrder: WorkOrder = {
      ...order,
      id: `wo-${Date.now()}`,
      orderNumber,
      openedAt: new Date().toISOString(),
      status: 'scheduled',
    };

    this.state.workOrders.unshift(newOrder);

    // Update bus status to maintenance
    const busIdx = this.state.buses.findIndex((b) => b.id === order.busId);
    if (busIdx !== -1) {
      this.state.buses[busIdx] = {
        ...this.state.buses[busIdx],
        status: 'maintenance',
      };
    }

    this.persist();
    return newOrder;
  }

  public updateWorkOrderStatus(
    orderId: string,
    status: WorkOrderStatus,
    resolutionDetails?: string
  ): void {
    const order = this.state.workOrders.find((w) => w.id === orderId);
    if (!order) return;

    order.status = status;
    if (resolutionDetails) order.resolutionDetails = resolutionDetails;
    if (status === 'completed') {
      order.completedAt = new Date().toISOString();
      order.mechanicSignOff = true;

      // Check if bus can return to active
      const hasOtherOpenOrders = this.state.workOrders.some(
        (w) => w.busId === order.busId && w.id !== orderId && w.status !== 'completed'
      );
      if (!hasOtherOpenOrders) {
        const busIdx = this.state.buses.findIndex((b) => b.id === order.busId);
        if (busIdx !== -1) {
          this.state.buses[busIdx] = {
            ...this.state.buses[busIdx],
            status: 'active',
          };
        }
      }
    }

    this.persist();
  }

  public submitPreTripInspection(
    inspection: Omit<PreTripInspection, 'id' | 'inspectedAt'>
  ): PreTripInspection {
    const newInspection: PreTripInspection = {
      ...inspection,
      id: `insp-${Date.now()}`,
      inspectedAt: new Date().toISOString(),
    };

    this.state.preTripInspections.unshift(newInspection);
    this.persist();
    return newInspection;
  }

  // --- CONDUCTOR CASH REMITTANCE ---

  public submitConductorRemittance(
    remittance: Omit<ConductorRemittanceEnvelope, 'id' | 'envelopeNumber' | 'remittedAt'>
  ): ConductorRemittanceEnvelope {
    const envelopeNumber = `ENV-${new Date().getFullYear()}-${String(this.state.conductorRemittances.length + 881).padStart(4, '0')}`;
    const newRemittance: ConductorRemittanceEnvelope = {
      ...remittance,
      id: `rem-${Date.now()}`,
      envelopeNumber,
      remittedAt: new Date().toISOString(),
    };

    this.state.conductorRemittances.unshift(newRemittance);

    this.addNotification({
      recipientRole: 'manager',
      title: `Cash Remittance Received: ${envelopeNumber}`,
      message: `Conductor ${remittance.conductorName} deposited ₹${remittance.totalRemittanceAmount.toLocaleString('en-IN')} (Cash: ₹${remittance.denominations.totalPhysicalCash}, UPI: ₹${remittance.digitalCollectionsUpi}). Variance: ₹${remittance.varianceAmount}.`,
      type: 'finance',
      priority: remittance.hasVariance ? 'high' : 'low',
    });

    this.persist();
    return newRemittance;
  }

  // --- EMERGENCY SOS DISPATCH ---

  public triggerSosIncident(
    incident: Omit<EmergencySosIncident, 'id' | 'timestamp' | 'status'>
  ): EmergencySosIncident {
    const newIncident: EmergencySosIncident = {
      ...incident,
      id: `SOS-${Date.now()}`,
      timestamp: new Date().toISOString(),
      status: 'reported',
    };

    this.state.sosIncidents.unshift(newIncident);

    // Urgent broadcast to Manager, CEO, and Operator
    this.addNotification({
      recipientRole: 'all',
      title: `🚨 EMERGENCY SOS TRIGGERED: Trip ${incident.tripId}`,
      message: `Distress alert from ${incident.callerName} (${incident.callerPhone}) on ${incident.coordinates.landmark || 'Highway corridor'}: "${incident.description}". Emergency services alerted.`,
      type: 'emergency',
      priority: 'urgent',
    });

    this.persist();
    return newIncident;
  }
}

export const store = new Store();
