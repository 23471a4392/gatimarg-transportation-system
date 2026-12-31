import React, { useState, useEffect } from 'react';
import { useStore } from '../../hooks/useStore';
import { Trip, ManagerReconciliation, AttendanceRecord, LeaveRequest, CleaningTask, CustomerFeedback, Bus } from '../../types';
import { formatCurrency, formatActualDateTime, formatActualTime, getTodayDateString } from '../../utils/formatters';
import { FleetInventoryView } from '../fleet/FleetInventoryView';
import { MaintenanceWorkOrders } from '../fleet/MaintenanceWorkOrders';
import { StatutoryComplianceLedger } from '../fleet/StatutoryComplianceLedger';
import { PreTripInspectionModal } from '../fleet/PreTripInspectionModal';
import { LiveDispatchRadar } from '../dispatch/LiveDispatchRadar';
import { RouteCorridorManager } from '../dispatch/RouteCorridorManager';
import { CrewDutyRoster } from '../staff/CrewDutyRoster';
import { TripProfitLossLedger } from '../finance/TripProfitLossLedger';
import { CargoParcelManager } from '../cargo/CargoParcelManager';
import { DepotFuelStationView } from '../fuel/DepotFuelStationView';
import { DriverSafetyScorecard } from '../safety/DriverSafetyScorecard';
import { YieldManagementView } from '../pricing/YieldManagementView';
import { AccidentClaimsManager } from '../claims/AccidentClaimsManager';
import { Ais140RegulatoryHub } from '../compliance/Ais140RegulatoryHub';
import { GstComplianceLedger } from '../finance/GstComplianceLedger';
import { TyreAssetManager } from '../fleet/TyreAssetManager';
import { AgentCommissionPortal } from '../finance/AgentCommissionPortal';
import { TerminalBayManager } from '../terminal/TerminalBayManager';
import { FastagTollManager } from '../fastag/FastagTollManager';
import { SparePartsInventoryManager } from '../inventory/SparePartsInventoryManager';
import { LostPropertyVaultManager } from '../claims/LostPropertyVaultManager';
import { DepotWashSanitizationManager } from '../fleet/DepotWashSanitizationManager';
import { DepotWashSanitizationConsole } from '../fleet/DepotWashSanitizationConsole';
import { HighwayRescueManager } from '../dispatch/HighwayRescueManager';
import { DriverLogbookView } from '../driver/DriverLogbookView';
import { HighwayRestStopManager } from '../passengers/HighwayRestStopManager';
import { OnboardInfotainmentPortal } from '../passengers/OnboardInfotainmentPortal';
import { ConductorCashRemittanceDesk } from '../finance/ConductorCashRemittanceDesk';
import { FleetInsurancePortfolio } from '../fleet/FleetInsurancePortfolio';
import { CharterBusContractManager } from '../charter/CharterBusContractManager';
import { SpecialAssistanceManager } from '../passengers/SpecialAssistanceManager';
import { DriverHealthBioKiosk } from '../driver/DriverHealthBioKiosk';
import { ConductorEtmSimulator } from '../conductor/ConductorEtmSimulator';
import { DepotWorkshopJobCardManager } from '../workshop/DepotWorkshopJobCardManager';
import { EvChargingTelemetryManager } from '../ev/EvChargingTelemetryManager';
import { RtoBorderCheckpostPortal } from '../compliance/RtoBorderCheckpostPortal';
import { CrewFatigueRiskManager } from '../safety/CrewFatigueRiskManager';
import { HighwayWeatherRadar } from '../dispatch/HighwayWeatherRadar';
import { SmartLuggageRfidTracker } from '../cargo/SmartLuggageRfidTracker';
import { DepotScrapAuctionManager } from '../workshop/DepotScrapAuctionManager';
import { EcoDrivingTelematicsConsole } from '../driver/EcoDrivingTelematicsConsole';
import { SecuritySurveillanceCenter } from '../safety/SecuritySurveillanceCenter';
import { TerminalConcessionaireSettlement } from '../finance/TerminalConcessionaireSettlement';
import { FleetAssetDepreciationLedger } from '../finance/FleetAssetDepreciationLedger';
import { DepotEtpEnvironmentManager } from '../workshop/DepotEtpEnvironmentManager';
import { CrewTrainingAcademyManager } from '../safety/CrewTrainingAcademyManager';
import { CharterQuotationDesk } from '../charter/CharterQuotationDesk';
import { DeadheadOptimizationConsole } from '../dispatch/DeadheadOptimizationConsole';
import { CashDropVaultManager } from '../finance/CashDropVaultManager';
import { FastagDisputeManager } from '../finance/FastagDisputeManager';
import { HighwayHealthEmergencyConsole } from '../safety/HighwayHealthEmergencyConsole';
import { DepotFluidAnalysisManager } from '../workshop/DepotFluidAnalysisManager';
import { HighwayBlackspotSafetyConsole } from '../safety/HighwayBlackspotSafetyConsole';
import { WheelTorqueAuditConsole } from '../workshop/WheelTorqueAuditConsole';
import { RooftopSolarTelemetryConsole } from '../ev/RooftopSolarTelemetryConsole';
import { LostLuggageCourierPortal } from '../claims/LostLuggageCourierPortal';
import { DriverWellnessBiometricConsole } from '../safety/DriverWellnessBiometricConsole';
import { TollExemptionManifestConsole } from '../dispatch/TollExemptionManifestConsole';
import { PetTransitManifestManager } from '../passengers/PetTransitManifestManager';
import { DepotSludgeToxicityConsole } from '../workshop/DepotSludgeToxicityConsole';
import { ParcelFranchiseNetworkManager } from '../cargo/ParcelFranchiseNetworkManager';
import { LabourComplianceRegister } from '../staff/LabourComplianceRegister';
import { WifiAdNetworkManager } from '../finance/WifiAdNetworkManager';
import { BrakeDynamometerConsole } from '../workshop/BrakeDynamometerConsole';
import { CngCascadeSafetyConsole } from '../workshop/CngCascadeSafetyConsole';
import { BreakdownRecoveryCenter } from '../dispatch/BreakdownRecoveryCenter';
import { FuelPilferageMonitor } from '../fuel/FuelPilferageMonitor';
import { CorporateShuttleDesk } from '../charter/CorporateShuttleDesk';
import { DepotFireSafetyConsole } from '../safety/DepotFireSafetyConsole';
import { ShelterSignageBoard } from '../terminal/ShelterSignageBoard';
import { CrewKitInventoryManager } from '../inventory/CrewKitInventoryManager';
import { NationalNetworkCommandHub } from '../dispatch/NationalNetworkCommandHub';
import { PassengerSupportToolsPanel } from '../passengers/PassengerSupportToolsPanel';
import { FleetAnalyticsLab } from '../ceo/FleetAnalyticsLab';
import { FareElasticitySimulator } from '../pricing/FareElasticitySimulator';
import { ShiftHandoverChecklistPanel } from '../safety/ShiftHandoverChecklistPanel';
import { RouteDisruptionCommandPanel } from '../dispatch/RouteDisruptionCommandPanel';
import {
  Bus as BusIcon,
  Users,
  DollarSign,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Calendar,
  Sparkles,
  MessageSquare,
  Search,
  Check,
  X,
  Send,
  UserCheck,
  RefreshCw,
  Eye,
  ShieldAlert,
  ArrowRight,
  Filter,
  Wrench,
  Radio,
  Navigation,
  FileCheck,
  Package,
  Fuel,
  ShieldCheck,
  TrendingUp,
  HeartHandshake,
} from 'lucide-react';

export const ManagerDashboard: React.FC = () => {
  const {
    trips,
    buses,
    bookings,
    attendance,
    leaveRequests,
    cleaningTasks,
    feedback,
    reconciliations,
    ticketCollections,
    users,
    store,
  } = useStore();

  const today = getTodayDateString();
  const [activeTab, setActiveTab] = useState<
    | 'overview'
    | 'trips'
    | 'dispatch'
    | 'deadhead'
    | 'weather_radar'
    | 'corridors'
    | 'fleet'
    | 'work_orders'
    | 'workshop_jobs'
    | 'fluid_analysis'
    | 'scrap_auction'
    | 'compliance'
    | 'rto_permits'
    | 'fleet_insurance'
    | 'roster'
    | 'crew_academy'
    | 'safety'
    | 'blackspots'
    | 'cctv_security'
    | 'dvir_audit'
    | 'driver_health'
    | 'wellness_kiosk'
    | 'fatigue_frms'
    | 'fuel'
    | 'eco_driving'
    | 'ev_charging'
    | 'rooftop_solar'
    | 'cargo'
    | 'smart_luggage'
    | 'yield_pricing'
    | 'claims'
    | 'ais140'
    | 'gst_compliance'
    | 'tyres'
    | 'wheel_torque'
    | 'agents'
    | 'charter'
    | 'charter_quotes'
    | 'terminal_bays'
    | 'concessionaires'
    | 'accessibility'
    | 'pet_transit'
    | 'fastag'
    | 'fastag_disputes'
    | 'toll_exemptions'
    | 'spare_parts'
    | 'lost_property'
    | 'lost_courier'
    | 'sos_rescue'
    | 'health_emergency'
    | 'rest_stops'
    | 'infotainment'
    | 'attendance'
    | 'finance'
    | 'cashier_remittance'
    | 'cash_drop_vault'
    | 'etm_simulator'
    | 'trip_pnl'
    | 'asset_depreciation'
    | 'delays'
    | 'leaves'
    | 'cleaning'
    | 'wash_plant'
    | 'etp_environment'
    | 'sludge_toxicity'
    | 'parcel_franchise'
    | 'labour_muster'
    | 'wifi_ads'
    | 'brake_dyno'
    | 'cng_cascade'
    | 'recovery_cranes'
    | 'fuel_pilferage'
    | 'corporate_shuttle'
    | 'fire_safety'
    | 'shelter_signage'
    | 'crew_kits'
    | 'network_hub'
    | 'passenger_tools'
    | 'kpi_lab'
    | 'fare_elasticity'
    | 'shift_handover'
    | 'disruption_playbook'
    | 'feedback'
  >('overview');

  const [inspectingBus, setInspectingBus] = useState<Bus | null>(null);
  const [workOrderBus, setWorkOrderBus] = useState<Bus | null>(null);

  // Reset to overview on Dashboard navbar click
  useEffect(() => {
    const handleDashboardNav = () => {
      setActiveTab('overview');
      setSelectedRecon(null);
      setReassigningTrip(null);
      setCancellingTrip(null);
      setFeedbackResponseId(null);
    };
    window.addEventListener('nav-dashboard-clicked', handleDashboardNav);
    return () => window.removeEventListener('nav-dashboard-clicked', handleDashboardNav);
  }, []);

  // Drill-down states
  const [selectedRecon, setSelectedRecon] = useState<ManagerReconciliation | null>(null);
  const [reassigningTrip, setReassigningTrip] = useState<Trip | null>(null);
  const [newDriverId, setNewDriverId] = useState('');
  const [cancellingTrip, setCancellingTrip] = useState<Trip | null>(null);
  const [cancelReason, setCancelReason] = useState('Severe highway block & extreme vehicle delay');

  const [feedbackResponseId, setFeedbackResponseId] = useState<string | null>(null);
  const [managerResponseText, setManagerResponseText] = useState('');

  // 17. Manager Operational Aggregations
  // Trips
  const todaysTrips = trips.filter((t) => t.travelDate === today);
  const scheduledCount = todaysTrips.filter((t) => t.status === 'scheduled').length;
  const startedCount = todaysTrips.filter((t) => t.status === 'started').length;
  const delayedCount = todaysTrips.filter((t) => t.status === 'delayed').length;
  const completedCount = todaysTrips.filter((t) => t.status === 'completed').length;
  const cancelledCount = todaysTrips.filter((t) => t.status === 'cancelled').length;

  // Passengers
  const todaysBookings = bookings.filter((b) => b.travelDate === today);
  const bookedPassengers = todaysBookings.reduce((acc, b) => acc + b.passengers.length, 0);
  const boardedCount = todaysBookings.filter((b) => b.boardingStatus === 'boarded').length;
  const noShowCount = todaysBookings.filter((b) => b.boardingStatus === 'no_show').length;
  const cancelledPassengersCount = todaysBookings.filter((b) => b.bookingStatus === 'cancelled').length;

  // Staff Attendance (Requirement #7, #15, #17)
  const drivers = users.filter((u) => u.role === 'driver');
  const conductors = users.filter((u) => u.role === 'conductor');

  const driverAttendance = drivers.map((d) => {
    const att = attendance.find((a) => a.userId === d.id && a.date === today);
    const onLeave = leaveRequests.some(
      (l) => l.userId === d.id && l.status === 'approved' && l.leaveDate === today
    );
    return {
      user: d,
      att,
      status: onLeave ? 'leave' : att ? att.status : 'absent',
      isLate: att?.isLate,
      checkIn: att?.checkInTime,
      checkOut: att?.checkOutTime,
    };
  });

  const conductorAttendance = conductors.map((c) => {
    const att = attendance.find((a) => a.userId === c.id && a.date === today);
    const onLeave = leaveRequests.some(
      (l) => l.userId === c.id && l.status === 'approved' && l.leaveDate === today
    );
    return {
      user: c,
      att,
      status: onLeave ? 'leave' : att ? att.status : 'absent',
      isLate: att?.isLate,
      checkIn: att?.checkInTime,
      checkOut: att?.checkOutTime,
    };
  });

  const driversPresent = driverAttendance.filter((d) => d.status === 'present' || d.status === 'late').length;
  const driversAbsent = driverAttendance.filter((d) => d.status === 'absent').length;
  const driversOnLeave = driverAttendance.filter((d) => d.status === 'leave').length;

  const conductorsPresent = conductorAttendance.filter((c) => c.status === 'present' || c.status === 'late').length;
  const conductorsAbsent = conductorAttendance.filter((c) => c.status === 'absent').length;
  const conductorsOnLeave = conductorAttendance.filter((c) => c.status === 'leave').length;

  // Finance
  const onlineCollection = todaysBookings
    .filter((b) => b.bookingStatus === 'confirmed' && b.paymentMethod !== 'cash')
    .reduce((acc, b) => acc + b.fareBreakdown.totalAmount, 0);

  const cashCollection = ticketCollections
    .filter((tc) => tc.paymentMethod === 'cash')
    .reduce((acc, tc) => acc + tc.amount, 0);

  const totalRevenue = onlineCollection + cashCollection;
  const totalRefunds = bookings
    .filter((b) => b.cancellationDetails?.refundStatus === 'processed')
    .reduce((acc, b) => acc + (b.cancellationDetails?.refundAmount || 0), 0);

  // Bus Operations
  const activeBusesCount = buses.filter((b) => b.status === 'active').length;
  const maintenanceCount = buses.filter((b) => b.status === 'maintenance').length;
  const breakdownCount = buses.filter((b) => b.status === 'breakdown').length;

  // Leave Handlers (Requirement #16)
  const handleApproveLeave = (leaveId: string) => {
    const res = store.managerReviewLeave(leaveId, 'approved', 'Approved by Operations Controller.');
    if (res.success) {
      alert('Leave Approved! Employee roster and trip availability locked.');
    }
  };

  const handleRejectLeave = (leaveId: string) => {
    const res = store.managerReviewLeave(leaveId, 'rejected', 'Duty conflict during peak holiday manifest.');
    if (res.success) {
      alert('Leave rejected and employee notified.');
    }
  };

  // Major Delay & Emergency Dispatch (Requirement #13)
  const handleConfirmDriverReassignment = () => {
    if (!reassigningTrip || !newDriverId) return;
    const res = store.managerReassignDriver(reassigningTrip.id, newDriverId);
    if (res.success) {
      alert('Driver Reassigned successfully! New driver received urgent dispatch alert.');
      setReassigningTrip(null);
      setNewDriverId('');
    } else {
      alert(res.error || 'Reassignment failed');
    }
  };

  const handleConfirmTripCancellation = () => {
    if (!cancellingTrip) return;
    const res = store.managerCancelTrip(cancellingTrip.id, cancelReason);
    if (res.success) {
      alert('Trip cancelled. 100% full refund triggered for all booked passengers.');
      setCancellingTrip(null);
    }
  };

  // Cleaning Tasks (Requirement #24)
  const handleToggleCleaningItem = (taskId: string, itemTask: string, currentDone: boolean) => {
    store.updateCleaningTaskItem(taskId, itemTask, !currentDone);
  };

  // Feedback Resolution (Requirement #25)
  const handleResolveFeedback = (feedbackId: string) => {
    if (!managerResponseText.trim()) {
      alert('Please enter resolution response for the passenger.');
      return;
    }
    store.managerResolveComplaint(feedbackId, managerResponseText);
    setFeedbackResponseId(null);
    setManagerResponseText('');
    alert('Complaint resolved and response communicated to passenger.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 text-ivory-100">
      
      {/* Top Banner */}
      <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono text-gold-400 uppercase tracking-widest font-semibold">
            CENTRAL OPERATIONS COMMAND & DISPATCH
          </span>
          <h1 className="text-2xl font-black tracking-tight text-ivory-100 mt-0.5">
            Operations Manager Console
          </h1>
          <p className="text-xs text-charcoal-400">
            Real-Time Fleet Dispatch, Actual Attendance Audit, Cash Reconciliation & Incident Control
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center gap-1.5 bg-charcoal-950 p-1.5 rounded-xl border border-charcoal-800 text-xs">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'dispatch', label: 'Highway Radar' },
            { id: 'deadhead', label: 'Deadhead & Ferry' },
            { id: 'weather_radar', label: 'Highway Weather & Fog' },
            { id: 'sos_rescue', label: 'Highway SOS & Rescue' },
            { id: 'health_emergency', label: 'Health SOS & AED' },
            { id: 'corridors', label: 'Route Master' },
            { id: 'rest_stops', label: 'Highway Motels & Halts' },
            { id: 'infotainment', label: 'Wi-Fi & In-Seat Power' },
            { id: 'terminal_bays', label: 'Terminal Bays & PAS' },
            { id: 'concessionaires', label: 'Terminal Concessions' },
            { id: 'accessibility', label: 'PRM & Accessibility' },
            { id: 'pet_transit', label: 'Pet & Guide Dog Transit' },
            { id: 'fleet', label: `Fleet (${buses.length})` },
            { id: 'work_orders', label: 'Work Orders' },
            { id: 'workshop_jobs', label: 'Depot Workshop Bays' },
            { id: 'fluid_analysis', label: 'Oil Spectrometry Lab' },
            { id: 'scrap_auction', label: 'Depot Scrap & EPR' },
            { id: 'tyres', label: 'Tyres & Chassis' },
            { id: 'wheel_torque', label: 'Wheel Torque & NDT' },
            { id: 'spare_parts', label: 'Depot Spares ERP' },
            { id: 'compliance', label: 'Statutory Permits' },
            { id: 'rto_permits', label: 'RTO Border & Permits' },
            { id: 'fleet_insurance', label: 'Motor Insurance & PUC' },
            { id: 'ais140', label: 'MoRTH AIS-140' },
            { id: 'roster', label: 'Crew Roster' },
            { id: 'crew_academy', label: 'Driver Academy & LMS' },
            { id: 'safety', label: 'Safety & BAC' },
            { id: 'blackspots', label: 'Accident Blackspots & MoRTH' },
            { id: 'cctv_security', label: 'CCTV Command & SOS' },
            { id: 'dvir_audit', label: 'Driver DVIR & Safety' },
            { id: 'driver_health', label: 'Driver BAC & Vitals' },
            { id: 'wellness_kiosk', label: 'Driver Sleep & HRV Kiosk' },
            { id: 'fatigue_frms', label: 'Crew Fatigue & FRMS' },
            { id: 'fuel', label: 'Depot Fuel Station' },
            { id: 'eco_driving', label: 'Eco-Drive & Carbon' },
            { id: 'ev_charging', label: 'EV Charging & SCADA' },
            { id: 'rooftop_solar', label: 'Rooftop Solar & Grid' },
            { id: 'cargo', label: 'Cargo & Waybills' },
            { id: 'smart_luggage', label: 'Smart Luggage & RFID' },
            { id: 'yield_pricing', label: 'Dynamic Pricing' },
            { id: 'claims', label: 'Insurance & Claims' },
            { id: 'lost_property', label: 'Lost & Found Vault' },
            { id: 'lost_courier', label: 'Lost Luggage Courier' },
            { id: 'gst_compliance', label: 'GST & E-Way Bills' },
            { id: 'agents', label: 'Travel Agents & OTAs' },
            { id: 'charter', label: 'Bus Charters & Events' },
            { id: 'charter_quotes', label: 'Charter Contracts & Quotes' },
            { id: 'fastag', label: 'FASTag & Tolls' },
            { id: 'fastag_disputes', label: 'FASTag NPCI Disputes' },
            { id: 'toll_exemptions', label: 'Toll VIP Exemptions' },
            { id: 'trip_pnl', label: 'Trip P&L Audit' },
            { id: 'asset_depreciation', label: 'Fleet Assets & EMI' },
            { id: 'trips', label: `Trips (${todaysTrips.length})` },
            { id: 'attendance', label: 'Attendance Audit' },
            { id: 'finance', label: 'Finance & Discrepancies' },
            { id: 'cashier_remittance', label: 'Conductor Cash Desk' },
            { id: 'cash_drop_vault', label: 'Vault Cash & CIT' },
            { id: 'etm_simulator', label: 'ETM Stage Simulator' },
            { id: 'delays', label: `Delays (${delayedCount})` },
            { id: 'leaves', label: `Leaves (${leaveRequests.filter((l) => l.status === 'pending').length})` },
            { id: 'cleaning', label: `Cleaning (${cleaningTasks.length})` },
            { id: 'wash_plant', label: 'Wash Gantry & ETP' },
            { id: 'etp_environment', label: 'Depot ETP & Sludge' },
            { id: 'sludge_toxicity', label: 'Sludge Assay & Form-10' },
            { id: 'parcel_franchise', label: 'Parcel Franchise ERP' },
            { id: 'labour_muster', label: 'Labour & Gratuity' },
            { id: 'wifi_ads', label: 'Wi-Fi Ad Network' },
            { id: 'brake_dyno', label: 'Brake Dyno & ABS' },
            { id: 'cng_cascade', label: 'CNG Cascade Safety' },
            { id: 'recovery_cranes', label: 'Recovery Cranes' },
            { id: 'fuel_pilferage', label: 'Fuel Pilferage' },
            { id: 'corporate_shuttle', label: 'Corporate Shuttles' },
            { id: 'fire_safety', label: 'Fire Hydrant & Drills' },
            { id: 'shelter_signage', label: 'Shelter ETA Signage' },
            { id: 'crew_kits', label: 'Crew Kits & Linen' },
            { id: 'network_hub', label: 'National Network Hub' },
            { id: 'passenger_tools', label: 'Refunds & EN/TE/HI' },
            { id: 'kpi_lab', label: 'KPI & Corridor Lab' },
            { id: 'fare_elasticity', label: 'Fare Elasticity' },
            { id: 'shift_handover', label: 'Gate Pass Handover' },
            { id: 'disruption_playbook', label: 'Disruption & Roster' },
            { id: 'feedback', label: `Complaints (${feedback.filter((f) => f.isComplaint).length})` },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`px-3 py-1.5 font-bold rounded-lg transition ${
                activeTab === t.id
                  ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                  : 'text-charcoal-400 hover:text-ivory-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* OVERVIEW TAB: Comprehensive Requirement #17 Metrics */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          
          {/* Section 1: Today's Trips & Passenger Manifest Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Trips Card */}
            <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-lg space-y-3">
              <div className="flex items-center justify-between border-b border-charcoal-800 pb-2">
                <span className="text-xs font-bold text-ivory-200 uppercase font-mono tracking-wider flex items-center space-x-1.5">
                  <BusIcon className="w-4 h-4 text-gold-400" />
                  <span>Today's Trips</span>
                </span>
                <span className="text-xs font-mono font-bold text-gold-400">{todaysTrips.length} Total</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-charcoal-950 p-2 rounded-lg border border-charcoal-850">
                  <span className="text-charcoal-500 block text-[10px]">Scheduled:</span>
                  <span className="font-bold text-ivory-100 font-mono">{scheduledCount}</span>
                </div>
                <div className="bg-charcoal-950 p-2 rounded-lg border border-charcoal-850">
                  <span className="text-charcoal-500 block text-[10px]">Started / In Transit:</span>
                  <span className="font-bold text-emerald-400 font-mono">{startedCount}</span>
                </div>
                <div className="bg-charcoal-950 p-2 rounded-lg border border-charcoal-850">
                  <span className="text-charcoal-500 block text-[10px]">Delayed:</span>
                  <span className="font-bold text-amber-400 font-mono">{delayedCount}</span>
                </div>
                <div className="bg-charcoal-950 p-2 rounded-lg border border-charcoal-850">
                  <span className="text-charcoal-500 block text-[10px]">Completed:</span>
                  <span className="font-bold text-ivory-300 font-mono">{completedCount}</span>
                </div>
              </div>
            </div>

            {/* Passengers Card */}
            <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-lg space-y-3">
              <div className="flex items-center justify-between border-b border-charcoal-800 pb-2">
                <span className="text-xs font-bold text-ivory-200 uppercase font-mono tracking-wider flex items-center space-x-1.5">
                  <Users className="w-4 h-4 text-emerald-400" />
                  <span>Passenger Status</span>
                </span>
                <span className="text-xs font-mono font-bold text-emerald-400">{bookedPassengers} Booked</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-charcoal-950 p-2 rounded-lg border border-charcoal-850">
                  <span className="text-charcoal-500 block text-[10px]">Boarded:</span>
                  <span className="font-bold text-emerald-400 font-mono">{boardedCount}</span>
                </div>
                <div className="bg-charcoal-950 p-2 rounded-lg border border-charcoal-850">
                  <span className="text-charcoal-500 block text-[10px]">No Show:</span>
                  <span className="font-bold text-charcoal-400 font-mono">{noShowCount}</span>
                </div>
                <div className="bg-charcoal-950 p-2 rounded-lg border border-charcoal-850">
                  <span className="text-charcoal-500 block text-[10px]">Cancelled Pax:</span>
                  <span className="font-bold text-burgundy-400 font-mono">{cancelledPassengersCount}</span>
                </div>
                <div className="bg-charcoal-950 p-2 rounded-lg border border-charcoal-850">
                  <span className="text-charcoal-500 block text-[10px]">Awaiting:</span>
                  <span className="font-bold text-gold-400 font-mono">{bookedPassengers - boardedCount}</span>
                </div>
              </div>
            </div>

            {/* Staff Attendance Summary Card */}
            <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-lg space-y-3">
              <div className="flex items-center justify-between border-b border-charcoal-800 pb-2">
                <span className="text-xs font-bold text-ivory-200 uppercase font-mono tracking-wider flex items-center space-x-1.5">
                  <UserCheck className="w-4 h-4 text-cyan-400" />
                  <span>Staff Attendance</span>
                </span>
                <span className="text-xs font-mono font-bold text-cyan-400">{driversPresent + conductorsPresent} Present</span>
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-charcoal-400">Drivers:</span>
                  <span className="font-mono">
                    <strong className="text-emerald-400">{driversPresent}</strong> Present /{' '}
                    <strong className="text-charcoal-500">{driversAbsent}</strong> Abs /{' '}
                    <strong className="text-amber-400">{driversOnLeave}</strong> Leave
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-400">Conductors:</span>
                  <span className="font-mono">
                    <strong className="text-emerald-400">{conductorsPresent}</strong> Present /{' '}
                    <strong className="text-charcoal-500">{conductorsAbsent}</strong> Abs /{' '}
                    <strong className="text-amber-400">{conductorsOnLeave}</strong> Leave
                  </span>
                </div>
                <div className="pt-1 border-t border-charcoal-800 text-[10px] text-charcoal-500">
                  Actual timestamps captured on all punch actions.
                </div>
              </div>
            </div>

            {/* Financial Reconciliation Summary Card */}
            <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-lg space-y-3">
              <div className="flex items-center justify-between border-b border-charcoal-800 pb-2">
                <span className="text-xs font-bold text-ivory-200 uppercase font-mono tracking-wider flex items-center space-x-1.5">
                  <DollarSign className="w-4 h-4 text-gold-400" />
                  <span>Financial Collection</span>
                </span>
                <span className="text-xs font-mono font-bold text-gold-400">{formatCurrency(totalRevenue)}</span>
              </div>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between text-charcoal-400">
                  <span>Online / Gateway:</span>
                  <span className="font-mono font-bold text-ivory-100">{formatCurrency(onlineCollection)}</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Cash Handed:</span>
                  <span className="font-mono font-bold text-forest-400">{formatCurrency(cashCollection)}</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Processed Refunds:</span>
                  <span className="font-mono font-bold text-burgundy-400">{formatCurrency(totalRefunds)}</span>
                </div>
                <div className="flex justify-between text-charcoal-300 font-bold pt-1 border-t border-charcoal-800">
                  <span>Discrepancies:</span>
                  <span className="font-mono text-amber-400">
                    {reconciliations.filter((r) => r.hasDiscrepancy).length} Flagged
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Action Incident Alerts Bar */}
          {delayedCount > 0 && (
            <div className="bg-amber-950/40 border-l-4 border-amber-500 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
                <div className="text-xs">
                  <h4 className="font-bold text-amber-300 uppercase font-mono">
                    Attention Required: {delayedCount} Active Trip Delay{delayedCount > 1 ? 's' : ''} Reported
                  </h4>
                  <p className="text-amber-100 mt-0.5">
                    Drivers have updated delays. Review major delays (&ge; 60 mins) for bus or relief driver reassignment.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab('delays')}
                className="px-4 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-charcoal-950 font-bold text-xs transition"
              >
                Inspect Delays
              </button>
            </div>
          )}

          {/* Discrepancy Alert Bar if any */}
          {reconciliations.some((r) => r.hasDiscrepancy) && (
            <div className="bg-burgundy-950/40 border-l-4 border-burgundy-600 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <ShieldAlert className="w-5 h-5 text-burgundy-400 shrink-0" />
                <div className="text-xs">
                  <h4 className="font-bold text-burgundy-300 uppercase font-mono">
                    Financial Audit Alert: Conductor Collection Discrepancy Flagged
                  </h4>
                  <p className="text-burgundy-100 mt-0.5">
                    Difference detected between expected ticket amount and conductor submitted funds.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab('finance')}
                className="px-4 py-1.5 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs transition"
              >
                Review Ledger
              </button>
            </div>
          )}
        </div>
      )}

      {/* DISPATCH RADAR */}
      {activeTab === 'dispatch' && (
        <LiveDispatchRadar />
      )}

      {/* INTER-DEPOT DEADHEAD REPOSITIONING & EMPTY COACH DISPATCH */}
      {activeTab === 'deadhead' && (
        <DeadheadOptimizationConsole />
      )}

      {/* LIVE HIGHWAY WEATHER RADAR, FOG SENSORS & ADVISORIES */}
      {activeTab === 'weather_radar' && (
        <HighwayWeatherRadar />
      )}

      {/* HIGHWAY EMERGENCY BREAKDOWN RESPONSE & TOWING */}
      {activeTab === 'sos_rescue' && (
        <HighwayRescueManager />
      )}

      {/* HIGHWAY PASSENGER MEDICAL EMERGENCY, ONBOARD AED & TELE-CONSULT */}
      {activeTab === 'health_emergency' && (
        <HighwayHealthEmergencyConsole />
      )}

      {/* ROUTE CORRIDOR & TOLL PLAZAS MASTER */}
      {activeTab === 'corridors' && (
        <RouteCorridorManager />
      )}

      {/* HIGHWAY CONCESSIONAIRE REST STOPS & MOTEL MEAL HALTS */}
      {activeTab === 'rest_stops' && (
        <HighwayRestStopManager />
      )}

      {/* ONBOARD PASSENGER WI-FI STREAMING & IN-BERTH POWER GRID */}
      {activeTab === 'infotainment' && (
        <OnboardInfotainmentPortal />
      )}

      {/* TERMINAL BAY BERTHING & MULTI-LINGUAL AUDIO PAS */}
      {activeTab === 'terminal_bays' && (
        <TerminalBayManager />
      )}

      {/* TERMINAL FOOD COURT & LOUNGE CONCESSIONAIRE SETTLEMENT */}
      {activeTab === 'concessionaires' && (
        <TerminalConcessionaireSettlement />
      )}

      {/* PRM SPECIAL ACCESSIBILITY & HYDRAULIC WHEELCHAIR HOIST */}
      {activeTab === 'accessibility' && (
        <SpecialAssistanceManager />
      )}

      {/* PASSENGER PET & SERVICE ANIMAL TRANSIT COMPLIANCE */}
      {activeTab === 'pet_transit' && (
        <PetTransitManifestManager />
      )}

      {/* FLEET ASSETS REGISTRY */}
      {activeTab === 'fleet' && (
        <FleetInventoryView
          onOpenInspectionModal={(bus) => setInspectingBus(bus)}
          onOpenWorkOrderModal={(bus) => {
            setWorkOrderBus(bus);
            setActiveTab('work_orders');
          }}
        />
      )}

      {/* WORK ORDERS & WORKSHOP MAINTENANCE */}
      {activeTab === 'work_orders' && (
        <MaintenanceWorkOrders initialSelectedBus={workOrderBus} />
      )}

      {/* DEPOT WORKSHOP JOB CARDS & PM HYDRAULIC LIFT BAYS */}
      {activeTab === 'workshop_jobs' && (
        <DepotWorkshopJobCardManager />
      )}

      {/* DEPOT LUBRICANT FLUID ANALYSIS & OIL SPECTROMETRY LAB */}
      {activeTab === 'fluid_analysis' && (
        <DepotFluidAnalysisManager />
      )}

      {/* DEPOT SCRAP SALVAGE AUCTION & EPR RECYCLING */}
      {activeTab === 'scrap_auction' && (
        <DepotScrapAuctionManager />
      )}

      {/* TYRE ASSET LIFECYCLE, PRESSURE & CHASSIS RADAR */}
      {activeTab === 'tyres' && (
        <TyreAssetManager />
      )}

      {/* WHEEL NUT TORQUE CALIBRATION, ULTRASONIC NDT & AXLE ALIGNMENT */}
      {activeTab === 'wheel_torque' && (
        <WheelTorqueAuditConsole />
      )}

      {/* DEPOT SPARE PARTS INVENTORY ERP & MECHANIC ISSUE SLIPS */}
      {activeTab === 'spare_parts' && (
        <SparePartsInventoryManager />
      )}

      {/* STATUTORY COMPLIANCE & PERMITS */}
      {activeTab === 'compliance' && (
        <StatutoryComplianceLedger />
      )}

      {/* RTO INTERSTATE BORDER CHECKPOST & PARIVAHAN CHALLANS */}
      {activeTab === 'rto_permits' && (
        <RtoBorderCheckpostPortal />
      )}

      {/* FLEET COMPREHENSIVE MOTOR INSURANCE PORTFOLIO & BS-6 PUC */}
      {activeTab === 'fleet_insurance' && (
        <FleetInsurancePortfolio />
      )}

      {/* CREW DUTY ROSTER & REST COMPLIANCE */}
      {activeTab === 'roster' && (
        <CrewDutyRoster />
      )}

      {/* INTERCITY CREW TRAINING ACADEMY & HEAVY VEHICLE SIMULATOR */}
      {activeTab === 'crew_academy' && (
        <CrewTrainingAcademyManager />
      )}

      {/* TRIP P&L AUDIT */}
      {activeTab === 'trip_pnl' && (
        <TripProfitLossLedger />
      )}

      {/* FLEET ASSET CAPITALIZATION, DEPRECIATION & LOAN EMI */}
      {activeTab === 'asset_depreciation' && (
        <FleetAssetDepreciationLedger />
      )}

      {/* DRIVER TELEMATICS, ADAS & BREATHALYZER BAC GATE PASS */}
      {activeTab === 'safety' && (
        <DriverSafetyScorecard />
      )}

      {/* HIGHWAY ACCIDENT BLACKSPOT GEOFENCE & MORTH AUDIT */}
      {activeTab === 'blackspots' && (
        <HighwayBlackspotSafetyConsole />
      )}

      {/* ONBOARD 4-CHANNEL CCTV SURVEILLANCE & DIAL 112 SOS */}
      {activeTab === 'cctv_security' && (
        <SecuritySurveillanceCenter />
      )}

      {/* DRIVER PRE-TRIP VEHICLE INSPECTION (DVIR) & SHIFT HANDOVER */}
      {activeTab === 'dvir_audit' && (
        <DriverLogbookView />
      )}

      {/* DRIVER PRE-DEPARTURE BAC BREATHALYZER & HEALTH BIO-KIOSK */}
      {activeTab === 'driver_health' && (
        <DriverHealthBioKiosk />
      )}

      {/* DRIVER BIOMETRIC SLEEP KIOSK & HRV AUTONOMIC AUDIT */}
      {activeTab === 'wellness_kiosk' && (
        <DriverWellnessBiometricConsole />
      )}

      {/* CREW FATIGUE RISK MANAGEMENT (FRMS) & BIO-CIRCADIAN RADAR */}
      {activeTab === 'fatigue_frms' && (
        <CrewFatigueRiskManager />
      )}

      {/* CENTRAL DEPOT FUEL DISPENSATION & UNDERGROUND TANK TELEMETRY */}
      {activeTab === 'fuel' && (
        <DepotFuelStationView />
      )}

      {/* ECO-DRIVE FUEL COACHING TELEMATICS & CARBON CREDITS */}
      {activeTab === 'eco_driving' && (
        <EcoDrivingTelematicsConsole />
      )}

      {/* ELECTRIC BUS (EV) CHARGING DISPENSERS & BATTERY SCADA */}
      {activeTab === 'ev_charging' && (
        <EvChargingTelemetryManager />
      )}

      {/* TERMINAL ROOFTOP SOLAR SCADA & ENERGY SUB-METERING */}
      {activeTab === 'rooftop_solar' && (
        <RooftopSolarTelemetryConsole />
      )}

      {/* CARGO, FREIGHT & BELLY HOLD LUGGAGE WAYBILLS */}
      {activeTab === 'cargo' && (
        <CargoParcelManager />
      )}

      {/* SMART RFID LUGGAGE WEIGHBRIDGE & SECURITY SEALS */}
      {activeTab === 'smart_luggage' && (
        <SmartLuggageRfidTracker />
      )}

      {/* DYNAMIC YIELD MANAGEMENT & ALGORITHMIC SURGE PRICING */}
      {activeTab === 'yield_pricing' && (
        <YieldManagementView />
      )}

      {/* PASSENGER GROUP ACCIDENT INSURANCE & HIGHWAY TRAUMA NETWORK */}
      {activeTab === 'claims' && (
        <AccidentClaimsManager />
      )}

      {/* PASSENGER LOST & FOUND PROPERTY CUSTODY VAULT */}
      {activeTab === 'lost_property' && (
        <LostPropertyVaultManager />
      )}

      {/* LOST LUGGAGE COURIER DOORSTEP DISPATCH & TRACKING */}
      {activeTab === 'lost_courier' && (
        <LostLuggageCourierPortal />
      )}

      {/* MORTH AIS-140 ITS TELEMATICS & INTER-STATE BORDER RTO TAX */}
      {activeTab === 'ais140' && (
        <Ais140RegulatoryHub />
      )}

      {/* GOODS AND SERVICES TAX (GST) & NATIONAL E-WAY BILL GATEWAY */}
      {activeTab === 'gst_compliance' && (
        <GstComplianceLedger />
      )}

      {/* TRAVEL AGENT FRANCHISE COMMISSIONS & OTA API GATEWAY */}
      {activeTab === 'agents' && (
        <AgentCommissionPortal />
      )}

      {/* FULL COACH CHARTER, CORPORATE CONTRACTS & PILGRIMAGE TOURS */}
      {activeTab === 'charter' && (
        <CharterBusContractManager />
      )}

      {/* CORPORATE CHARTER QUOTATION & ROUTE SURVEY DESK */}
      {activeTab === 'charter_quotes' && (
        <CharterQuotationDesk />
      )}

      {/* NHAI FASTAG ETC & HIGHWAY CORRIDOR TOLL AUDIT */}
      {activeTab === 'fastag' && (
        <FastagTollManager />
      )}

      {/* NETC FASTAG ANOMALIES & NPCI DISPUTE REDRESSAL */}
      {activeTab === 'fastag_disputes' && (
        <FastagDisputeManager />
      )}

      {/* NHAI TOLL PLAZA STATUTORY VIP EXEMPTION & ESCORT MANIFEST */}
      {activeTab === 'toll_exemptions' && (
        <TollExemptionManifestConsole />
      )}

      {/* TAB 2: TRIPS MANAGEMENT */}
      {activeTab === 'trips' && (
        <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-ivory-100">
                Daily Trip Dispatch & Telemetry Status
              </h3>
              <p className="text-xs text-charcoal-400">
                Monitor status, scheduled vs actual departure, crew assignments, and passenger loads
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-charcoal-800 text-xs">
              <thead>
                <tr className="text-charcoal-400 uppercase font-mono text-[10px]">
                  <th className="py-2.5 text-left">Trip Code</th>
                  <th className="py-2.5 text-left">Route</th>
                  <th className="py-2.5 text-left">Bus Number</th>
                  <th className="py-2.5 text-left">Driver</th>
                  <th className="py-2.5 text-left">Conductor</th>
                  <th className="py-2.5 text-left">Schedule</th>
                  <th className="py-2.5 text-left">Status</th>
                  <th className="py-2.5 text-left">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-800/60 font-mono">
                {todaysTrips.map((trip) => (
                  <tr key={trip.id} className="hover:bg-charcoal-850/50">
                    <td className="py-3 font-bold text-gold-400">{trip.tripCode}</td>
                    <td className="py-3 font-sans text-ivory-100 font-medium">{trip.routeName}</td>
                    <td className="py-3 text-ivory-200">{trip.busNumber}</td>
                    <td className="py-3 font-sans">
                      <div className="text-ivory-100">{trip.driverName}</div>
                      <span className={`text-[10px] uppercase font-mono ${
                        trip.driverStatus === 'accepted' ? 'text-emerald-400' : 'text-amber-400'
                      }`}>
                        {trip.driverStatus}
                      </span>
                    </td>
                    <td className="py-3 font-sans text-ivory-100">{trip.conductorName}</td>
                    <td className="py-3 text-charcoal-300">
                      {trip.departureTime} &bull; {trip.travelDate}
                    </td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        trip.status === 'started'
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                          : trip.status === 'delayed'
                          ? 'bg-amber-950 text-amber-300 border border-amber-700'
                          : trip.status === 'completed'
                          ? 'bg-charcoal-800 text-charcoal-400'
                          : 'bg-charcoal-950 text-ivory-200 border border-charcoal-700'
                      }`}>
                        {trip.status}
                      </span>
                      {trip.currentDelayMinutes > 0 && (
                        <span className="block text-[10px] text-amber-400 font-mono">
                          +{trip.currentDelayMinutes}m late
                        </span>
                      )}
                    </td>
                    <td className="py-3">
                      <div className="flex items-center space-x-1.5 font-sans">
                        <button
                          type="button"
                          onClick={() => setReassigningTrip(trip)}
                          className="px-2.5 py-1 rounded bg-charcoal-800 hover:bg-charcoal-700 text-gold-400 text-[10px] font-bold transition"
                        >
                          Reassign Crew
                        </button>
                        {trip.status !== 'cancelled' && trip.status !== 'completed' && (
                          <button
                            type="button"
                            onClick={() => setCancellingTrip(trip)}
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

      {/* TAB 3: ATTENDANCE AUDIT (Requirements #7 & #15: ACTUAL CURRENT SYSTEM TIME) */}
      {activeTab === 'attendance' && (
        <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl space-y-6">
          <div className="border-b border-charcoal-800 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-ivory-100 flex items-center space-x-2">
                <UserCheck className="w-4 h-4 text-cyan-400" />
                <span>Commercial Staff Live Attendance Ledger ({today})</span>
              </h3>
              <p className="text-xs text-charcoal-400">
                Audited against live system clock &bull; Late check-in detection active
              </p>
            </div>
            <span className="text-xs font-mono text-charcoal-400 bg-charcoal-950 px-3 py-1 rounded-lg border border-charcoal-800">
              {driverAttendance.length + conductorAttendance.length} Tracked Staff Members
            </span>
          </div>

          {/* Drivers Section */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gold-400 font-mono">
              Commercial Bus Drivers Roster
            </h4>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-charcoal-800 text-xs">
                <thead>
                  <tr className="text-charcoal-400 uppercase font-mono text-[10px]">
                    <th className="py-2 text-left">Emp ID</th>
                    <th className="py-2 text-left">Driver Name</th>
                    <th className="py-2 text-left">Duty Status</th>
                    <th className="py-2 text-left">Actual Check-In Time</th>
                    <th className="py-2 text-left">Actual Check-Out Time</th>
                    <th className="py-2 text-left">Shift / Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal-800/60 font-mono">
                  {driverAttendance.map(({ user, status, checkIn, checkOut, isLate, att }) => (
                    <tr key={user.id} className="hover:bg-charcoal-850/50">
                      <td className="py-2.5 font-bold text-ivory-200">{user.employeeId || 'DRV-N/A'}</td>
                      <td className="py-2.5 font-sans text-ivory-100 font-semibold">{user.name}</td>
                      <td className="py-2.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          status === 'present'
                            ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                            : status === 'late'
                            ? 'bg-amber-950 text-amber-300 border border-amber-700'
                            : status === 'leave'
                            ? 'bg-purple-950 text-purple-300 border border-purple-700'
                            : 'bg-charcoal-800 text-charcoal-500'
                        }`}>
                          {status}
                        </span>
                      </td>
                      <td className="py-2.5 text-ivory-100">
                        {checkIn ? (
                          <span className="text-emerald-400 font-bold">{checkIn}</span>
                        ) : (
                          <span className="text-charcoal-600 italic">--:-- Not Punched</span>
                        )}
                      </td>
                      <td className="py-2.5 text-ivory-100">
                        {checkOut ? (
                          <span className="text-ivory-200 font-bold">{checkOut}</span>
                        ) : (
                          <span className="text-charcoal-600 italic">--:-- On Duty</span>
                        )}
                      </td>
                      <td className="py-2.5 font-sans text-charcoal-400">
                        {att?.notes || (isLate ? 'Flagged LATE' : 'Standard Highway Shift')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Conductors Section */}
          <div className="space-y-3 pt-4 border-t border-charcoal-800">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gold-400 font-mono">
              Bus Conductors Roster
            </h4>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-charcoal-800 text-xs">
                <thead>
                  <tr className="text-charcoal-400 uppercase font-mono text-[10px]">
                    <th className="py-2 text-left">Badge ID</th>
                    <th className="py-2 text-left">Conductor Name</th>
                    <th className="py-2 text-left">Duty Status</th>
                    <th className="py-2 text-left">Actual Check-In Time</th>
                    <th className="py-2 text-left">Actual Check-Out Time</th>
                    <th className="py-2 text-left">Shift / Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal-800/60 font-mono">
                  {conductorAttendance.map(({ user, status, checkIn, checkOut, isLate, att }) => (
                    <tr key={user.id} className="hover:bg-charcoal-850/50">
                      <td className="py-2.5 font-bold text-ivory-200">{user.badgeNumber || user.employeeId}</td>
                      <td className="py-2.5 font-sans text-ivory-100 font-semibold">{user.name}</td>
                      <td className="py-2.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          status === 'present'
                            ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                            : status === 'late'
                            ? 'bg-amber-950 text-amber-300 border border-amber-700'
                            : status === 'leave'
                            ? 'bg-purple-950 text-purple-300 border border-purple-700'
                            : 'bg-charcoal-800 text-charcoal-500'
                        }`}>
                          {status}
                        </span>
                      </td>
                      <td className="py-2.5 text-ivory-100">
                        {checkIn ? (
                          <span className="text-emerald-400 font-bold">{checkIn}</span>
                        ) : (
                          <span className="text-charcoal-600 italic">--:-- Not Punched</span>
                        )}
                      </td>
                      <td className="py-2.5 text-ivory-100">
                        {checkOut ? (
                          <span className="text-ivory-200 font-bold">{checkOut}</span>
                        ) : (
                          <span className="text-charcoal-600 italic">--:-- On Duty</span>
                        )}
                      </td>
                      <td className="py-2.5 font-sans text-charcoal-400">
                        {att?.notes || 'Standard Shift'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: FINANCE & CONDUCTOR DISCREPANCY RECONCILIATION (Requirement #10) */}
      {activeTab === 'finance' && (
        <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-charcoal-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-ivory-100 flex items-center space-x-2">
                <DollarSign className="w-4 h-4 text-gold-400" />
                <span>Conductor Ticket Collection & Discrepancy Monitoring (Requirement #10)</span>
              </h3>
              <p className="text-xs text-charcoal-400">
                Audits Conductor Submitted Funds vs Expected Revenue per Trip Manifest
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-charcoal-800 text-xs">
              <thead>
                <tr className="text-charcoal-400 uppercase font-mono text-[10px]">
                  <th className="py-2.5 text-left">Bus & Trip</th>
                  <th className="py-2.5 text-left">Conductor</th>
                  <th className="py-2.5 text-left">Tickets</th>
                  <th className="py-2.5 text-left">Expected</th>
                  <th className="py-2.5 text-left">Collected (Cash / Digital)</th>
                  <th className="py-2.5 text-left">Difference</th>
                  <th className="py-2.5 text-left">Audit Status</th>
                  <th className="py-2.5 text-left">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-800/60 font-mono">
                {reconciliations.map((rec) => (
                  <tr key={rec.tripId} className="hover:bg-charcoal-850/50">
                    <td className="py-3 font-bold text-ivory-100">
                      <div>{rec.busNumber}</div>
                      <span className="font-sans text-charcoal-400 text-[11px] font-normal">{rec.routeName}</span>
                    </td>
                    <td className="py-3 font-sans text-ivory-200">{rec.conductorName}</td>
                    <td className="py-3 font-bold text-gold-400">{rec.totalTickets}</td>
                    <td className="py-3 font-bold text-ivory-100">₹{rec.expectedAmount.toLocaleString('en-IN')}</td>
                    <td className="py-3">
                      <div className="font-bold text-ivory-100">₹{rec.totalCollected.toLocaleString('en-IN')}</div>
                      <span className="text-[10px] text-charcoal-400">
                        Cash: ₹{rec.collectedCash.toLocaleString('en-IN')} | Digital: ₹{rec.collectedDigital.toLocaleString('en-IN')}
                      </span>
                    </td>
                    <td className="py-3 font-bold">
                      {rec.difference === 0 ? (
                        <span className="text-emerald-400">₹0 (Balanced)</span>
                      ) : rec.difference < 0 ? (
                        <span className="text-burgundy-400 animate-pulse">
                          -₹{Math.abs(rec.difference).toLocaleString('en-IN')} Shortfall
                        </span>
                      ) : (
                        <span className="text-gold-400">+₹{rec.difference.toLocaleString('en-IN')} Surplus</span>
                      )}
                    </td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        rec.hasDiscrepancy
                          ? 'bg-burgundy-950 text-burgundy-400 border border-burgundy-700'
                          : 'bg-emerald-950 text-emerald-400 border border-emerald-700'
                      }`}>
                        {rec.status}
                      </span>
                    </td>
                    <td className="py-3">
                      <button
                        type="button"
                        onClick={() => setSelectedRecon(rec)}
                        className="px-2.5 py-1 rounded bg-charcoal-800 hover:bg-charcoal-700 text-ivory-100 text-[10px] font-bold font-sans transition flex items-center space-x-1"
                      >
                        <Eye className="w-3 h-3 text-gold-400" />
                        <span>Inspect Tickets</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Underlying Ticket Transactions Inspector Drawer Modal (Requirement #10) */}
          {selectedRecon && (
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-750 space-y-3">
              <div className="flex items-center justify-between border-b border-charcoal-800 pb-2">
                <div className="text-xs">
                  <span className="font-bold text-gold-400 font-mono">
                    Underlying Ticket Ledger for {selectedRecon.busNumber} ({selectedRecon.routeName})
                  </span>
                  <div className="text-charcoal-400 text-[11px]">
                    Conductor: {selectedRecon.conductorName} &bull; Expected: ₹{selectedRecon.expectedAmount} vs Collected: ₹{selectedRecon.totalCollected}
                  </div>
                </div>
                <button
                  onClick={() => setSelectedRecon(null)}
                  className="text-xs text-charcoal-400 hover:text-ivory-100"
                >
                  ✕ Close Ledger
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full text-[11px] font-mono divide-y divide-charcoal-800">
                  <thead>
                    <tr className="text-charcoal-500 uppercase">
                      <th className="py-1 text-left">Ticket ID</th>
                      <th className="py-1 text-left">Passenger</th>
                      <th className="py-1 text-left">Seats</th>
                      <th className="py-1 text-left">Amount</th>
                      <th className="py-1 text-left">Payment Mode</th>
                      <th className="py-1 text-left">Collection Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-charcoal-850">
                    {ticketCollections
                      .filter((tc) => tc.tripId === selectedRecon.tripId)
                      .map((tc) => (
                        <tr key={tc.id}>
                          <td className="py-1.5 font-bold text-gold-400">{tc.ticketId}</td>
                          <td className="py-1.5 font-sans text-ivory-100">{tc.passengerName}</td>
                          <td className="py-1.5 text-ivory-200">{tc.seatNumbers.join(', ')}</td>
                          <td className="py-1.5 font-bold text-ivory-100">₹{tc.amount}</td>
                          <td className="py-1.5 uppercase text-charcoal-300">{tc.paymentMethod}</td>
                          <td className="py-1.5 text-charcoal-400">{tc.collectionTime}</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* CONDUCTOR PHYSICAL CASH REMITTANCE & ETM RECONCILIATION */}
      {activeTab === 'cashier_remittance' && (
        <ConductorCashRemittanceDesk />
      )}

      {/* CONDUCTOR ETM CASH DROP VAULT & ARMORED CIT LOGISTICS */}
      {activeTab === 'cash_drop_vault' && (
        <CashDropVaultManager />
      )}

      {/* ELECTRONIC TICKET ISSUANCE MACHINE (ETM) SIMULATOR & FARE MATRIX */}
      {activeTab === 'etm_simulator' && (
        <ConductorEtmSimulator />
      )}

      {/* TAB 5: DELAY & EMERGENCY DISPATCH (Requirement #11, #13) */}
      {activeTab === 'delays' && (
        <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="border-b border-charcoal-800 pb-3">
            <h3 className="text-sm font-bold text-ivory-100 flex items-center space-x-2">
              <Clock className="w-4 h-4 text-amber-400" />
              <span>Active Trip Delays & Operational Emergency Actions (Requirement #13)</span>
            </h3>
            <p className="text-xs text-charcoal-400">
              Manage reported delays, reassign backup buses or relief drivers, and notify affected travelers
            </p>
          </div>

          <div className="space-y-3">
            {todaysTrips
              .filter((t) => t.status === 'delayed' || t.currentDelayMinutes > 0)
              .map((trip) => {
                const isMajor = trip.currentDelayMinutes >= 60;
                return (
                  <div
                    key={trip.id}
                    className={`p-4 rounded-xl border space-y-3 text-xs ${
                      isMajor
                        ? 'bg-burgundy-950/40 border-burgundy-600 shadow-md'
                        : 'bg-charcoal-950 border-charcoal-800'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-0.5 rounded font-mono font-bold text-[10px] uppercase ${
                          isMajor ? 'bg-burgundy-900 text-burgundy-200' : 'bg-amber-950 text-amber-300'
                        }`}>
                          {isMajor ? 'MAJOR DELAY' : 'MODERATE DELAY'} (+{trip.currentDelayMinutes} MIN)
                        </span>
                        <span className="font-mono font-bold text-gold-400">{trip.busNumber}</span>
                        <span className="text-ivory-100 font-semibold">{trip.routeName}</span>
                      </div>

                      <div className="text-charcoal-400 text-[11px]">
                        Driver: <strong className="text-ivory-200">{trip.driverName}</strong> &bull; Conductor: {trip.conductorName}
                      </div>
                    </div>

                    <p className="text-charcoal-300">
                      Reason: <strong className="text-ivory-100">{trip.delayReason || 'Traffic'}</strong>
                      {trip.delayNotes && ` — "${trip.delayNotes}"`}.
                    </p>

                    {/* Operational Action Buttons */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-charcoal-800">
                      <div className="text-[11px] text-charcoal-500 font-mono">
                        Affected Passengers: {bookings.filter((b) => b.tripId === trip.id).length} Bookings
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          type="button"
                          onClick={() => setReassigningTrip(trip)}
                          className="px-3 py-1.5 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 text-gold-400 font-bold text-xs transition"
                        >
                          Reassign Relief Driver
                        </button>
                        <button
                          type="button"
                          onClick={() => setCancellingTrip(trip)}
                          className="px-3 py-1.5 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs transition"
                        >
                          Cancel Trip & 100% Refund
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* TAB 6: LEAVE MANAGEMENT (Requirement #16) */}
      {activeTab === 'leaves' && (
        <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="border-b border-charcoal-800 pb-3">
            <h3 className="text-sm font-bold text-ivory-100 flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-purple-400" />
              <span>Staff Leave Management & Trip Availability Locking (Requirement #16)</span>
            </h3>
            <p className="text-xs text-charcoal-400">
              Approved leaves strictly lock staff out of being assigned to trips on leave dates
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-charcoal-800 text-xs">
              <thead>
                <tr className="text-charcoal-400 uppercase font-mono text-[10px]">
                  <th className="py-2.5 text-left">Staff Member</th>
                  <th className="py-2.5 text-left">Role</th>
                  <th className="py-2.5 text-left">Leave Date</th>
                  <th className="py-2.5 text-left">Type & Reason</th>
                  <th className="py-2.5 text-left">Status</th>
                  <th className="py-2.5 text-left">Decision</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-800/60 font-mono">
                {leaveRequests.map((l) => (
                  <tr key={l.id} className="hover:bg-charcoal-850/50">
                    <td className="py-3 font-sans font-bold text-ivory-100">{l.userName}</td>
                    <td className="py-3 uppercase text-charcoal-300">{l.role}</td>
                    <td className="py-3 text-gold-400 font-bold">{l.leaveDate}</td>
                    <td className="py-3 font-sans text-charcoal-300">
                      <span className="capitalize text-ivory-200 font-bold font-mono">[{l.leaveType}]</span> {l.reason}
                    </td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        l.status === 'approved'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-700'
                          : l.status === 'rejected'
                          ? 'bg-burgundy-950 text-burgundy-400 border border-burgundy-700'
                          : 'bg-amber-950 text-amber-300 border border-amber-700'
                      }`}>
                        {l.status}
                      </span>
                    </td>
                    <td className="py-3">
                      {l.status === 'pending' ? (
                        <div className="flex items-center space-x-1.5 font-sans">
                          <button
                            type="button"
                            onClick={() => handleApproveLeave(l.id)}
                            className="px-2.5 py-1 rounded bg-emerald-800 hover:bg-emerald-700 text-ivory-100 text-[10px] font-bold transition"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRejectLeave(l.id)}
                            className="px-2.5 py-1 rounded bg-burgundy-900 text-burgundy-300 hover:bg-burgundy-800 text-[10px] font-bold transition"
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-[10px] text-charcoal-500 font-sans italic">
                          Reviewed by {l.reviewedBy}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 7: BUS CLEANING TASKS (Requirement #24) & AUTOMATED WASH PLANT */}
      {activeTab === 'cleaning' && (
        <div className="space-y-6">
          <DepotWashSanitizationManager />

          <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="border-b border-charcoal-800 pb-3">
              <h3 className="text-sm font-bold text-ivory-100 flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>Post-Trip Bus Cleaning Checklist Log (Requirement #24)</span>
              </h3>
              <p className="text-xs text-charcoal-400">
                Automatically created on trip completion to inspect seats, floor, windows, interior, luggage, and washroom
              </p>
            </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cleaningTasks.map((ct) => (
              <div
                key={ct.id}
                className="bg-charcoal-950 border border-charcoal-800 rounded-xl p-4 space-y-3 text-xs"
              >
                <div className="flex items-center justify-between border-b border-charcoal-800 pb-2">
                  <div>
                    <span className="font-bold text-gold-400 font-mono text-sm">Bus {ct.busNumber}</span>
                    <div className="text-[11px] text-charcoal-400">Team: {ct.assignedTo}</div>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase font-mono ${
                    ct.status === 'completed'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-700'
                      : 'bg-amber-950 text-amber-300 border border-amber-700'
                  }`}>
                    {ct.status}
                  </span>
                </div>

                {/* Checklist items */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {ct.items.map((item) => (
                    <button
                      key={item.task}
                      type="button"
                      onClick={() => handleToggleCleaningItem(ct.id, item.task, item.done)}
                      className={`p-2 rounded-lg border text-left transition flex items-center justify-between ${
                        item.done
                          ? 'bg-emerald-950/40 border-emerald-600 text-emerald-300 font-semibold'
                          : 'bg-charcoal-900 border-charcoal-800 text-charcoal-400 hover:border-charcoal-700'
                      }`}
                    >
                      <span>{item.task}</span>
                      <span className="font-mono text-xs">{item.done ? '✓' : '○'}</span>
                    </button>
                  ))}
                </div>

                <div className="text-[10px] text-charcoal-500 pt-1 flex justify-between font-mono">
                  <span>Task ID: {ct.id}</span>
                  {ct.completedAt && <span className="text-emerald-400">Sanitized: {ct.completedAt}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      )}

      {/* AUTOMATED ROLL-OVER BUS WASH GANTRY & ETP GREYWATER RECYCLING */}
      {activeTab === 'wash_plant' && (
        <DepotWashSanitizationConsole />
      )}

      {/* DEPOT OIL-WATER INTERCEPTOR & ETP SLUDGE MANAGEMENT */}
      {activeTab === 'etp_environment' && (
        <DepotEtpEnvironmentManager />
      )}
      {activeTab === 'sludge_toxicity' && <DepotSludgeToxicityConsole />}
      {activeTab === 'parcel_franchise' && <ParcelFranchiseNetworkManager />}
      {activeTab === 'labour_muster' && <LabourComplianceRegister />}
      {activeTab === 'wifi_ads' && <WifiAdNetworkManager />}
      {activeTab === 'brake_dyno' && <BrakeDynamometerConsole />}
      {activeTab === 'cng_cascade' && <CngCascadeSafetyConsole />}
      {activeTab === 'recovery_cranes' && <BreakdownRecoveryCenter />}
      {activeTab === 'fuel_pilferage' && <FuelPilferageMonitor />}
      {activeTab === 'corporate_shuttle' && <CorporateShuttleDesk />}
      {activeTab === 'fire_safety' && <DepotFireSafetyConsole />}
      {activeTab === 'shelter_signage' && <ShelterSignageBoard />}
      {activeTab === 'crew_kits' && <CrewKitInventoryManager />}
      {activeTab === 'network_hub' && <NationalNetworkCommandHub />}
      {activeTab === 'passenger_tools' && <PassengerSupportToolsPanel />}
      {activeTab === 'kpi_lab' && <FleetAnalyticsLab />}
      {activeTab === 'fare_elasticity' && <FareElasticitySimulator />}
      {activeTab === 'shift_handover' && <ShiftHandoverChecklistPanel />}
      {activeTab === 'disruption_playbook' && <RouteDisruptionCommandPanel />}

      {/* TAB 8: CUSTOMER FEEDBACK & COMPLAINTS (Requirement #25) */}
      {activeTab === 'feedback' && (
        <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="border-b border-charcoal-800 pb-3">
            <h3 className="text-sm font-bold text-ivory-100 flex items-center space-x-2">
              <MessageSquare className="w-4 h-4 text-gold-400" />
              <span>Customer Journey Feedback & Grievance Resolution (Requirement #25)</span>
            </h3>
            <p className="text-xs text-charcoal-400">
              Investigate passenger ratings, respond to complaints, and resolve operational issues
            </p>
          </div>

          <div className="space-y-3">
            {feedback.map((fb) => (
              <div
                key={fb.id}
                className={`p-4 rounded-xl border space-y-3 text-xs ${
                  fb.isComplaint
                    ? 'bg-burgundy-950/20 border-burgundy-700'
                    : 'bg-charcoal-950 border-charcoal-800'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-charcoal-800 pb-2">
                  <div>
                    <span className="font-bold text-ivory-100">{fb.customerName}</span>
                    <span className="text-charcoal-500 mx-2">&bull;</span>
                    <span className="text-gold-400 font-mono">{fb.pnr}</span>
                    <span className="text-charcoal-500 mx-2">&bull;</span>
                    <span className="text-charcoal-400">Bus {fb.busNumber}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-gold-400">Rating: {fb.overallRating}/5 ★</span>
                    {fb.isComplaint && (
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase font-mono ${
                        fb.complaintStatus === 'resolved'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-700'
                          : 'bg-burgundy-900 text-burgundy-300 border border-burgundy-700'
                      }`}>
                        {fb.complaintStatus}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-charcoal-200 italic">"{fb.comments}"</p>

                {fb.managerResponse && (
                  <div className="bg-charcoal-900 p-2.5 rounded-lg border border-charcoal-800 text-[11px] text-emerald-300 space-y-0.5">
                    <span className="font-bold uppercase tracking-wide text-charcoal-400 block text-[9px]">
                      Operations Manager Official Response:
                    </span>
                    <p>{fb.managerResponse}</p>
                  </div>
                )}

                {fb.isComplaint && fb.complaintStatus !== 'resolved' && (
                  <div className="pt-2 border-t border-charcoal-800 space-y-2">
                    {feedbackResponseId === fb.id ? (
                      <div className="space-y-2">
                        <textarea
                          rows={2}
                          value={managerResponseText}
                          onChange={(e) => setManagerResponseText(e.target.value)}
                          placeholder="Type official corrective action and response to passenger..."
                          className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                        />
                        <div className="flex justify-end space-x-2">
                          <button
                            type="button"
                            onClick={() => setFeedbackResponseId(null)}
                            className="px-3 py-1 rounded text-charcoal-400 hover:text-ivory-100"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => handleResolveFeedback(fb.id)}
                            className="px-4 py-1 rounded bg-emerald-800 hover:bg-emerald-700 text-ivory-100 font-bold"
                          >
                            Send Resolution to Passenger
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setFeedbackResponseId(fb.id);
                          setManagerResponseText('');
                        }}
                        className="px-3 py-1 rounded bg-charcoal-800 hover:bg-charcoal-700 text-gold-400 font-bold"
                      >
                        Respond & Mark Grievance Resolved
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Driver Reassignment Modal (Requirement #13) */}
      {reassigningTrip && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-charcoal-900 border border-gold-500/60 rounded-2xl p-6 shadow-2xl space-y-4 text-ivory-100">
            <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
              <h3 className="text-base font-bold text-gold-400 flex items-center space-x-2">
                <Users className="w-5 h-5 text-gold-500" />
                <span>Reassign Commercial Driver</span>
              </h3>
              <button
                onClick={() => setReassigningTrip(null)}
                className="p-1 text-charcoal-400 hover:text-ivory-100"
              >
                ✕
              </button>
            </div>

            <div className="text-xs text-charcoal-300">
              Trip: <strong className="text-ivory-100">{reassigningTrip.tripCode}</strong> &bull; Bus {reassigningTrip.busNumber}
              <div className="text-charcoal-400 mt-0.5">Current Driver: {reassigningTrip.driverName}</div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal-300 mb-1">
                Select Relief / Replacement Driver:
              </label>
              <select
                value={newDriverId}
                onChange={(e) => setNewDriverId(e.target.value)}
                className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
              >
                <option value="">-- Choose verified driver --</option>
                {drivers.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.employeeId || 'Verified'})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setReassigningTrip(null)}
                className="px-4 py-2 rounded-lg border border-charcoal-700 text-charcoal-300 text-xs hover:bg-charcoal-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDriverReassignment}
                className="px-5 py-2 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md"
              >
                Confirm Reassignment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Trip Modal (Requirement #13) */}
      {cancellingTrip && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-charcoal-900 border border-burgundy-700 rounded-2xl p-6 shadow-2xl space-y-4 text-ivory-100">
            <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
              <h3 className="text-base font-bold text-burgundy-400 flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-burgundy-500" />
                <span>Cancel Trip & Trigger 100% Refund</span>
              </h3>
              <button
                onClick={() => setCancellingTrip(null)}
                className="p-1 text-charcoal-400 hover:text-ivory-100"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-charcoal-300">
              Cancelling trip <strong>{cancellingTrip.tripCode}</strong> immediately triggers automatic 100% full refunds for all booked passengers and transmits emergency cancellation notices.
            </p>

            <div>
              <label className="block text-xs font-semibold text-charcoal-300 mb-1">
                Operational Cancellation Reason:
              </label>
              <textarea
                rows={2}
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
              />
            </div>

            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setCancellingTrip(null)}
                className="px-4 py-2 rounded-lg border border-charcoal-700 text-charcoal-300 text-xs hover:bg-charcoal-800"
              >
                Abort
              </button>
              <button
                type="button"
                onClick={handleConfirmTripCancellation}
                className="px-5 py-2 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md"
              >
                Confirm Cancellation & Process Refunds
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pre-Trip Physical Gate Pass Inspection Modal */}
      {inspectingBus && (
        <PreTripInspectionModal
          bus={inspectingBus}
          onClose={() => setInspectingBus(null)}
        />
      )}
    </div>
  );
};
