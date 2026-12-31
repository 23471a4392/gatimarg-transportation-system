export type UserRole = 
  | 'customer'
  | 'operator'
  | 'driver'
  | 'conductor'
  | 'receptionist'
  | 'manager'
  | 'ceo'
  | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  phone: string;
  avatar?: string;
  employeeId?: string;
  branch?: string;
  operatorId?: string;
  licenseNumber?: string;
  badgeNumber?: string;
}

export type BusType = 
  | 'Volvo 9600 Multi-Axle AC Sleeper'
  | 'Scania Metrolink Semi-Sleeper'
  | 'BharatBenz AC Executive Seater'
  | 'Ashok Leyland Super Luxury';

export type BusStatus = 'active' | 'maintenance' | 'cleaning' | 'breakdown';

export interface BusMaintenance {
  lastServiceDate: string;
  nextServiceDue: string;
  engineHealth: 'Excellent' | 'Good' | 'Fair' | 'Critical';
  tyreCondition: 'Good' | 'Needs Replacement';
  insuranceExpiry: string;
  fitnessCertExpiry: string;
  pucExpiry: string;
  isAvailableForBooking: boolean;
  notes?: string;
}

export interface Bus {
  id: string;
  busNumber: string;
  registrationNumber: string;
  busType: BusType;
  operatorId: string;
  operatorName: string;
  capacity: number;
  layoutType: 'sleeper_2x1' | 'seater_2x2';
  status: BusStatus;
  amenities: string[];
  maintenance: BusMaintenance;
  totalTripsCompleted: number;
  rating: number;
}

export interface RouteStop {
  id: string;
  name: string;
  order: number;
  scheduledOffsetMinutes: number;
  city: string;
  landmark: string;
}

export interface Route {
  id: string;
  code: string;
  name: string;
  sourceCity: string;
  destinationCity: string;
  distanceKm: number;
  estimatedMinutes: number;
  stops: RouteStop[];
  baseFare: number;
}

export type SeatState = 'available' | 'selected' | 'booked' | 'reserved' | 'blocked';
export type DeckType = 'lower' | 'upper';
export type SeatCategory = 'sleeper_single' | 'sleeper_double' | 'seater';

export interface Seat {
  seatNumber: string;
  deck: DeckType;
  category: SeatCategory;
  state: SeatState;
  fare: number;
  reservedFor?: 'ladies' | 'senior' | 'staff';
  bookingId?: string;
  passengerName?: string;
  passengerGender?: 'male' | 'female' | 'other';
}

export type TripStatus = 'scheduled' | 'started' | 'in_transit' | 'delayed' | 'completed' | 'cancelled';
export type DriverAssignmentStatus = 'pending' | 'accepted' | 'rejected';

export interface StopProgress {
  stopId: string;
  stopName: string;
  scheduledTime: string;
  actualTime?: string;
  delayMinutes?: number;
  reached: boolean;
}

export interface Trip {
  id: string;
  tripCode: string;
  busId: string;
  busNumber: string;
  busType: BusType;
  operatorId: string;
  operatorName: string;
  routeId: string;
  routeName: string;
  sourceCity: string;
  destinationCity: string;
  travelDate: string; // YYYY-MM-DD
  departureTime: string; // e.g. "10:30 PM"
  arrivalTime: string;   // e.g. "06:30 AM"
  estimatedDuration: string;
  baseFare: number;
  driverId: string;
  driverName: string;
  driverStatus: DriverAssignmentStatus;
  driverRejectionReason?: 'Operational issue' | 'Bus issue' | 'Route issue' | 'Capacity issue' | 'Emergency' | 'Other';
  driverRejectionNotes?: string;
  conductorId: string;
  conductorName: string;
  status: TripStatus;
  currentDelayMinutes: number;
  delayReason?: 'Traffic' | 'Vehicle problem' | 'Weather' | 'Road blockage' | 'Accident / Emergency' | 'Late departure' | 'Passenger issue' | 'Other';
  delayNotes?: string;
  startedAt?: string;
  completedAt?: string;
  stopProgress: StopProgress[];
  seats: Seat[];
  availableSeatsCount: number;
}

export interface BoardingPoint {
  name: string;
  time: string;
  landmark: string;
}

export interface PassengerDetails {
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  phone: string;
  email: string;
}

export interface FareCalculation {
  baseFare: number;
  seatCount: number;
  subtotal: number;
  gstAmount: number; // 5% GST
  discount: number;
  totalAmount: number;
}

export interface Booking {
  id: string;
  pnr: string;
  tripId: string;
  busId: string;
  busNumber: string;
  busType: BusType;
  operatorName: string;
  routeId: string;
  routeName: string;
  sourceCity: string;
  destinationCity: string;
  travelDate: string;
  departureTime: string;
  arrivalTime: string;
  boardingPoint: BoardingPoint;
  droppingPoint: BoardingPoint;
  passengers: PassengerDetails[];
  seatNumbers: string[];
  fareBreakdown: FareCalculation;
  paymentStatus: 'paid' | 'refunded' | 'partially_refunded' | 'pending';
  paymentMethod: 'upi' | 'card' | 'netbanking' | 'cash';
  paymentTransactionId: string;
  bookingStatus: 'confirmed' | 'cancelled' | 'completed';
  bookedByRole: 'customer' | 'receptionist';
  customerId: string;
  customerName: string;
  customerPhone: string;
  bookedAt: string; // ISO actual timestamp
  qrCodeData: string;
  boardingStatus: 'pending' | 'boarded' | 'no_show';
  boardedAt?: string;
  cancellationDetails?: {
    cancelledAt: string;
    cancelledBy: string;
    reason: string;
    cancellationFee: number;
    refundAmount: number;
    refundStatus: 'processed' | 'pending';
  };
}

export interface TicketCollection {
  id: string;
  ticketId: string;
  pnr: string;
  passengerName: string;
  seatNumbers: string[];
  amount: number;
  paymentMethod: 'cash' | 'digital';
  collectionTime: string; // actual system time
  conductorId: string;
  conductorName: string;
  tripId: string;
  busNumber: string;
  status: 'collected' | 'submitted' | 'reconciled';
}

export interface ManagerReconciliation {
  tripId: string;
  tripCode: string;
  busNumber: string;
  routeName: string;
  conductorId: string;
  conductorName: string;
  totalTickets: number;
  expectedAmount: number;
  collectedCash: number;
  collectedDigital: number;
  totalCollected: number;
  difference: number;
  hasDiscrepancy: boolean;
  status: 'in_progress' | 'submitted' | 'reconciled' | 'discrepancy_flagged';
  submittedAt?: string;
  reconciledAt?: string;
  notes?: string;
}

export interface AttendanceRecord {
  id: string;
  userId: string;
  userName: string;
  role: 'driver' | 'conductor';
  date: string; // YYYY-MM-DD
  checkInTime?: string; // e.g. "03 Sep 2026 - 08:42 AM"
  checkOutTime?: string; // e.g. "03 Sep 2026 - 07:18 PM"
  checkInIso?: string;
  checkOutIso?: string;
  status: 'present' | 'absent' | 'leave' | 'weekly_off' | 'late';
  isLate?: boolean;
  notes?: string;
}

export interface LeaveRequest {
  id: string;
  userId: string;
  userName: string;
  role: 'driver' | 'conductor' | 'receptionist';
  leaveDate: string;
  returnDate: string;
  reason: string;
  leaveType: 'casual' | 'sick' | 'emergency';
  status: 'pending' | 'approved' | 'rejected';
  appliedAt: string;
  reviewedBy?: string;
  reviewedAt?: string;
  managerComments?: string;
}

export interface CleaningTaskItem {
  task: 'Seats' | 'Floor' | 'Windows' | 'Interior' | 'Luggage Area' | 'Washroom';
  done: boolean;
}

export interface CleaningTask {
  id: string;
  tripId: string;
  busId: string;
  busNumber: string;
  date: string;
  items: CleaningTaskItem[];
  status: 'assigned' | 'in_progress' | 'completed';
  assignedTo: string;
  startedAt?: string;
  completedAt?: string;
}

export interface CustomerFeedback {
  id: string;
  bookingId: string;
  pnr: string;
  tripId: string;
  customerId: string;
  customerName: string;
  busNumber: string;
  routeName: string;
  overallRating: number;
  driverRating: number;
  conductorRating: number;
  cleanlinessRating: number;
  comfortRating: number;
  punctualityRating: number;
  staffBehaviourRating: number;
  comments: string;
  isComplaint: boolean;
  complaintCategory?: 'delay' | 'behaviour' | 'cleanliness' | 'bus_condition' | 'overcharge' | 'other';
  complaintStatus?: 'open' | 'under_review' | 'resolved';
  managerResponse?: string;
  createdAt: string;
  resolvedAt?: string;
}

export interface AppNotification {
  id: string;
  recipientRole: UserRole | 'all';
  recipientUserId?: string;
  title: string;
  message: string;
  type: 'booking' | 'attendance' | 'trip' | 'delay' | 'emergency' | 'finance' | 'leave' | 'feedback';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  timestamp: string; // ISO string
  read: boolean;
  relatedEntity?: {
    type: 'trip' | 'booking' | 'attendance' | 'collection' | 'leave' | 'complaint';
    id: string;
  };
}

// Re-export specialized domain contracts
export * from './customer';
export * from './fleet';
export * from './routes';
export * from './journey';
export * from './finance';
export * from './staff';
