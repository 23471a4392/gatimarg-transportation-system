import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useStore } from '../../hooks/useStore';
import {
  Bus,
  Bell,
  LogOut,
  UserCheck,
  Shield,
  Menu,
  X,
  Compass,
  FileText,
  DollarSign,
  Briefcase,
  Layers,
  Settings,
  AlertTriangle,
} from 'lucide-react';
import { NotificationCenter } from './NotificationCenter';

export const Navbar: React.FC = () => {
  const { currentUser, store, notifications } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const unreadCount = notifications.filter((n) => {
    if (!currentUser) return false;
    const forMe = n.recipientUserId === currentUser.id || n.recipientRole === currentUser.role || n.recipientRole === 'all';
    return forMe && !n.read;
  }).length;

  const handleLogout = () => {
    store.logout();
    navigate('/');
  };

  const getRoleBadge = (role?: string) => {
    switch (role) {
      case 'ceo':
        return { label: 'CEO / Owner', bg: 'bg-gold-500/15 text-gold-400 border-gold-500/30' };
      case 'manager':
        return { label: 'Operations Manager', bg: 'bg-burgundy-700/20 text-burgundy-300 border-burgundy-600/40' };
      case 'driver':
        return { label: 'Commercial Driver', bg: 'bg-emerald-950/40 text-emerald-400 border-emerald-600/30' };
      case 'conductor':
        return { label: 'Bus Conductor', bg: 'bg-amber-950/40 text-amber-400 border-amber-600/30' };
      case 'receptionist':
        return { label: 'Counter Booking Desk', bg: 'bg-rose-950/40 text-rose-300 border-rose-600/30' };
      case 'operator':
        return { label: 'Fleet Operator', bg: 'bg-indigo-950/40 text-indigo-300 border-indigo-600/30' };
      case 'admin':
        return { label: 'System Admin', bg: 'bg-purple-950/40 text-purple-300 border-purple-600/30' };
      default:
        return { label: 'Passenger', bg: 'bg-charcoal-700 text-ivory-200 border-charcoal-600' };
    }
  };

  const badge = getRoleBadge(currentUser?.role);

  // Determine dashboard link based on role
  const getDashboardPath = (role?: string) => {
    switch (role) {
      case 'ceo': return '/ceo';
      case 'manager': return '/manager';
      case 'driver': return '/driver';
      case 'conductor': return '/conductor';
      case 'receptionist': return '/receptionist';
      case 'operator': return '/operator';
      case 'admin': return '/admin';
      default: return '/customer';
    }
  };

  return (
    <>
      <header className="bg-charcoal-900 border-b border-charcoal-800 text-ivory-100 sticky top-0 z-40 shadow-lg">
        {/* Main Navigation Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Brand / Logo */}
            <div className="flex items-center space-x-3">
              <Link to={currentUser ? getDashboardPath(currentUser.role) : '/'} className="flex items-center space-x-3 group">
                <div className="w-10 h-10 rounded-lg bg-burgundy-800 border border-burgundy-600 flex items-center justify-center text-ivory-100 shadow-md group-hover:bg-burgundy-700 transition">
                  <Bus className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <span className="text-lg font-bold tracking-tight text-ivory-100 flex items-center space-x-1">
                    <span>GATIMARG</span>
                    <span className="text-xs px-1.5 py-0.5 rounded bg-burgundy-900 text-gold-400 border border-burgundy-700 font-mono uppercase tracking-wider">
                      OS
                    </span>
                  </span>
                  <p className="text-[10px] text-charcoal-400 tracking-wider uppercase font-medium">
                    Integrated Mobility & Operations
                  </p>
                </div>
              </Link>
            </div>

            {/* Role-Specific Navigation Links */}
            {currentUser && (
              <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
                <Link
                  to={getDashboardPath(currentUser.role)}
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent('nav-dashboard-clicked'));
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
                    location.pathname === getDashboardPath(currentUser.role)
                      ? 'bg-burgundy-800 text-ivory-100 border border-burgundy-600 shadow-sm'
                      : 'text-charcoal-300 hover:text-ivory-100 hover:bg-charcoal-800'
                  }`}
                >
                  Dashboard
                </Link>

                {currentUser.role === 'customer' && (
                  <>
                    <Link
                      to="/customer/search"
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition ${
                        location.pathname.includes('/search')
                          ? 'bg-burgundy-800 text-ivory-100 border border-burgundy-600'
                          : 'text-charcoal-300 hover:text-ivory-100 hover:bg-charcoal-800'
                      }`}
                    >
                      Book Tickets
                    </Link>
                    <Link
                      to="/customer/my-bookings"
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition ${
                        location.pathname.includes('/my-bookings')
                          ? 'bg-burgundy-800 text-ivory-100 border border-burgundy-600'
                          : 'text-charcoal-300 hover:text-ivory-100 hover:bg-charcoal-800'
                      }`}
                    >
                      My Bookings & E-Tickets
                    </Link>
                  </>
                )}

                {currentUser.role === 'receptionist' && (
                  <Link
                    to="/receptionist/counter-booking"
                    className="px-3 py-1.5 text-xs font-medium rounded-md text-charcoal-300 hover:text-ivory-100 hover:bg-charcoal-800 transition"
                  >
                    Quick Counter Sale
                  </Link>
                )}
              </nav>
            )}

            {/* Right Side Controls: Role Badge, Notifications, User Menu */}
            <div className="flex items-center space-x-3">
              {currentUser ? (
                <>
                  {/* Current Active Role Badge (Explicit, no switcher) */}
                  <div className="hidden sm:flex items-center space-x-2">
                    <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${badge.bg}`}>
                      {badge.label}
                    </span>
                  </div>

                  {/* Notification Center Trigger */}
                  <button
                    onClick={() => setShowNotifications(true)}
                    className="relative p-2 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 text-charcoal-300 hover:text-ivory-100 transition border border-charcoal-700"
                    title="Role Notification Center"
                  >
                    <Bell className="w-4 h-4 text-ivory-200" />
                    {unreadCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-burgundy-600 text-ivory-100 font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center border-2 border-charcoal-900 animate-pulse">
                        {unreadCount}
                      </span>
                    )}
                  </button>

                  {/* User Profile info & Logout */}
                  <div className="flex items-center space-x-2 pl-2 border-l border-charcoal-750">
                    {currentUser.avatar ? (
                      <img
                        src={currentUser.avatar}
                        alt={currentUser.name}
                        className="w-8 h-8 rounded-full object-cover border border-gold-500/40"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-burgundy-900 text-gold-400 border border-burgundy-700 flex items-center justify-center font-bold text-xs">
                        {currentUser.name.charAt(0)}
                      </div>
                    )}
                    <div className="hidden lg:block text-left">
                      <p className="text-xs font-medium text-ivory-100 leading-tight">
                        {currentUser.name}
                      </p>
                      <p className="text-[10px] text-charcoal-400 font-mono">
                        {currentUser.employeeId || currentUser.email}
                      </p>
                    </div>

                    <button
                      onClick={handleLogout}
                      className="p-1.5 rounded text-charcoal-400 hover:text-burgundy-400 hover:bg-charcoal-800 transition ml-1"
                      title="Sign Out"
                    >
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex items-center space-x-2">
                  <Link
                    to="/login"
                    className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-charcoal-800 hover:bg-charcoal-700 text-ivory-100 border border-charcoal-700 transition shadow-sm"
                  >
                    Login / Sign In
                  </Link>
                  <Link
                    to="/signup"
                    className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 border border-burgundy-600 transition shadow-sm"
                  >
                    Sign Up / Create Account
                  </Link>
                </div>
              )}

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg bg-charcoal-800 text-charcoal-300"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-charcoal-850 border-b border-charcoal-750 px-4 pt-2 pb-4 space-y-2">
            {currentUser ? (
              <>
                <div className="pb-2 mb-2 border-b border-charcoal-700 flex justify-between items-center">
                  <div>
                    <div className="text-sm font-semibold text-ivory-100">{currentUser.name}</div>
                    <div className="text-xs text-charcoal-400">{currentUser.email}</div>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${badge.bg}`}>
                    {badge.label}
                  </span>
                </div>
                <Link
                  to={getDashboardPath(currentUser.role)}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    window.dispatchEvent(new CustomEvent('nav-dashboard-clicked'));
                  }}
                  className="block px-3 py-2 rounded text-sm text-ivory-200 hover:bg-charcoal-700"
                >
                  Dashboard
                </Link>
                {currentUser.role === 'customer' && (
                  <Link
                    to="/customer/my-bookings"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded text-sm text-ivory-200 hover:bg-charcoal-700"
                  >
                    My Bookings
                  </Link>
                )}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="w-full text-left px-3 py-2 rounded text-sm text-burgundy-300 hover:bg-charcoal-700"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <div className="space-y-2 pt-1">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 text-center rounded bg-charcoal-800 hover:bg-charcoal-750 text-ivory-100 text-xs font-semibold border border-charcoal-700"
                >
                  Login / Sign In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 text-center rounded bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 text-xs font-semibold border border-burgundy-600"
                >
                  Sign Up / Create Account
                </Link>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Notification Drawer Modal */}
      {showNotifications && (
        <NotificationCenter onClose={() => setShowNotifications(false)} />
      )}
    </>
  );
};
