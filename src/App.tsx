import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from './hooks/useStore';
import { Navbar } from './components/common/Navbar';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { LoginPage } from './components/auth/LoginPage';
import { CustomerDashboard } from './components/customer/CustomerDashboard';
import { DriverDashboard } from './components/driver/DriverDashboard';
import { ConductorDashboard } from './components/conductor/ConductorDashboard';
import { ReceptionistDashboard } from './components/receptionist/ReceptionistDashboard';
import { ManagerDashboard } from './components/manager/ManagerDashboard';
import { OperatorDashboard } from './components/operator/OperatorDashboard';
import { CEODashboard } from './components/ceo/CEODashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { UserRole } from './types';

// Helper to route staff to their dashboards or guests/customers to discovery landing page
const LandingOrDashboard: React.FC = () => {
  const { currentUser } = useStore();

  if (currentUser && currentUser.role !== 'customer') {
    switch (currentUser.role) {
      case 'ceo': return <Navigate to="/ceo" replace />;
      case 'manager': return <Navigate to="/manager" replace />;
      case 'driver': return <Navigate to="/driver" replace />;
      case 'conductor': return <Navigate to="/conductor" replace />;
      case 'receptionist': return <Navigate to="/receptionist" replace />;
      case 'operator': return <Navigate to="/operator" replace />;
      case 'admin': return <Navigate to="/admin" replace />;
    }
  }

  // Both guests and customer passengers access the trip discovery & booking portal
  return <CustomerDashboard />;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-ivory-100 flex flex-col font-sans selection:bg-burgundy-800 selection:text-ivory-100">
        <Navbar />

        <main className="flex-1">
          <Routes>
            {/* Landing Page (Shows available trips & Prominent Sign Up / Login) */}
            <Route path="/" element={<LandingOrDashboard />} />

            {/* Authentication */}
            <Route path="/login" element={<LoginPage initialMode="login" />} />
            <Route path="/signup" element={<LoginPage initialMode="signup" />} />

            {/* Customer Discovery & Booking Routes */}
            <Route path="/customer" element={<CustomerDashboard />} />
            <Route path="/customer/search" element={<CustomerDashboard />} />
            <Route path="/customer/my-bookings" element={<CustomerDashboard />} />
            <Route path="/customer/ticket/:bookingId" element={<CustomerDashboard />} />

            {/* Driver Dashboard */}
            <Route
              path="/driver"
              element={
                <ProtectedRoute allowedRoles={['driver']}>
                  <DriverDashboard />
                </ProtectedRoute>
              }
            />

            {/* Conductor Dashboard */}
            <Route
              path="/conductor"
              element={
                <ProtectedRoute allowedRoles={['conductor']}>
                  <ConductorDashboard />
                </ProtectedRoute>
              }
            />

            {/* Receptionist Dashboard */}
            <Route
              path="/receptionist"
              element={
                <ProtectedRoute allowedRoles={['receptionist']}>
                  <ReceptionistDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/receptionist/counter-booking"
              element={
                <ProtectedRoute allowedRoles={['receptionist']}>
                  <ReceptionistDashboard />
                </ProtectedRoute>
              }
            />

            {/* Manager Operations Command Center */}
            <Route
              path="/manager"
              element={
                <ProtectedRoute allowedRoles={['manager']}>
                  <ManagerDashboard />
                </ProtectedRoute>
              }
            />

            {/* Operator Dashboard */}
            <Route
              path="/operator"
              element={
                <ProtectedRoute allowedRoles={['operator']}>
                  <OperatorDashboard />
                </ProtectedRoute>
              }
            />

            {/* CEO Executive Dashboard */}
            <Route
              path="/ceo"
              element={
                <ProtectedRoute allowedRoles={['ceo']}>
                  <CEODashboard />
                </ProtectedRoute>
              }
            />

            {/* Admin Console */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            {/* Fallback */}
            <Route path="*" element={<LandingOrDashboard />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <footer className="bg-charcoal-950 border-t border-charcoal-850 text-charcoal-400 py-6 px-4 text-xs font-mono">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-gold-400 font-bold">GatiMarg Transways OS</span> &bull; Production Transportation Mobility Platform
            </div>
            <div className="flex items-center space-x-4">
              <span>Zero Mock Delays &bull; Actual System Timestamps</span>
              <span>&bull;</span>
              <span>All 8 Roles Integrated</span>
            </div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
};

export default App;
