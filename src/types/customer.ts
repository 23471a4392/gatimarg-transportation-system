export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
  alternatePhone?: string;
}

export type IdentityDocumentType = 'aadhaar' | 'passport' | 'voter_id' | 'driving_license';

export interface IdentityVerification {
  documentType: IdentityDocumentType;
  documentNumber: string;
  verified: boolean;
  verifiedAt?: string;
}

export interface CustomerPreferences {
  preferredBerth: 'lower_single' | 'lower_double' | 'upper_single' | 'upper_double' | 'window' | 'aisle';
  dietaryPreference: 'vegetarian' | 'non_vegetarian' | 'jain' | 'no_preference';
  preferredLanguage: 'english' | 'hindi' | 'telugu' | 'kannada' | 'marathi' | 'tamil';
  smsNotifications: boolean;
  whatsappNotifications: boolean;
  emailReceipts: boolean;
  quietZoneRequested: boolean;
}

export interface SavedPassenger {
  id: string;
  customerId: string;
  fullName: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  phone?: string;
  berthPreference?: string;
  isSeniorCitizen: boolean;
  isChild: boolean;
  notes?: string;
}

export type LoyaltyTier = 'Silver' | 'Gold' | 'Platinum' | 'Diamond';

export interface LoyaltyLedgerEntry {
  id: string;
  timestamp: string;
  type: 'accrual' | 'redemption' | 'bonus' | 'expiration';
  points: number;
  bookingPnr?: string;
  description: string;
}

export interface LoyaltyAccount {
  customerId: string;
  membershipNumber: string;
  tier: LoyaltyTier;
  availablePoints: number;
  lifetimePointsEarned: number;
  qualifyingTripsCount: number;
  tierExpiryDate: string;
  ledger: LoyaltyLedgerEntry[];
}

export type SupportCategory = 
  | 'delay_compensation'
  | 'baggage_loss_damage'
  | 'ac_heating_failure'
  | 'staff_misbehavior'
  | 'cleanliness_hygiene'
  | 'refund_discrepancy'
  | 'bus_breakdown'
  | 'general_inquiry';

export type SupportStatus = 'open' | 'under_investigation' | 'escalated' | 'resolved' | 'closed';

export interface SupportTicketMessage {
  id: string;
  senderRole: 'customer' | 'support_staff' | 'manager';
  senderName: string;
  message: string;
  timestamp: string;
  attachments?: string[];
}

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  bookingPnr?: string;
  tripCode?: string;
  category: SupportCategory;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  subject: string;
  status: SupportStatus;
  createdAt: string;
  updatedAt: string;
  slaDeadline: string;
  assignedAgentName?: string;
  resolutionSummary?: string;
  compensationOffered?: number;
  customerSatisfied?: boolean;
  messages: SupportTicketMessage[];
}

export interface FavoriteRoute {
  id: string;
  customerId: string;
  sourceCity: string;
  destinationCity: string;
  routeId?: string;
  preferredBusType?: string;
  savedAt: string;
}
