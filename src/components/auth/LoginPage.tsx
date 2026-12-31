import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useStore } from '../../hooks/useStore';
import { UserRole } from '../../types';
import {
  Bus,
  Lock,
  Mail,
  ArrowRight,
  ShieldCheck,
  User,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  KeyRound,
  Phone,
  UserPlus,
} from 'lucide-react';

interface LoginPageProps {
  initialMode?: 'login' | 'signup';
}

export const LoginPage: React.FC<LoginPageProps> = ({ initialMode }) => {
  const { store, users } = useStore();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [mode, setMode] = useState<'login' | 'signup'>(
    initialMode || (searchParams.get('mode') === 'signup' ? 'signup' : 'login')
  );

  // Form Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+91 9');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialMode) {
      setMode(initialMode);
    } else if (searchParams.get('mode') === 'signup') {
      setMode('signup');
    }
  }, [initialMode, searchParams]);

  const getDashboardPath = (role: UserRole) => {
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

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    setLoading(true);

    const result = store.login(email, password);
    setLoading(false);

    if (result.success && result.user) {
      const redirectPath = getDashboardPath(result.user.role);
      navigate(redirectPath);
    } else {
      setErrorMessage(result.error || 'Invalid credentials. Check email and password.');
    }
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!name.trim()) {
      setErrorMessage('Please enter your full name');
      return;
    }
    if (!email.trim()) {
      setErrorMessage('Please enter a valid email address');
      return;
    }
    if (!phone.trim() || phone.trim().length < 10) {
      setErrorMessage('Please enter a valid contact phone number');
      return;
    }
    if (!password.trim()) {
      setErrorMessage('Please choose a secure password');
      return;
    }

    setLoading(true);
    const result = store.registerCustomer({
      name,
      email,
      phone,
      password,
    });
    setLoading(false);

    if (result.success && result.user) {
      setSuccessMessage('Account successfully created! Redirecting to your Customer Dashboard...');
      setTimeout(() => {
        navigate('/customer');
      }, 600);
    } else {
      setErrorMessage(result.error || 'Failed to create account');
    }
  };

  const handleQuickLogin = (demoEmail: string, demoPass: string = 'password123') => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setMode('login');
    const result = store.login(demoEmail, demoPass);
    if (result.success && result.user) {
      navigate(getDashboardPath(result.user.role));
    }
  };

  const demoAccounts = [
    { role: 'Customer / Passenger', name: 'Ananya Rao', email: 'ananya@gmail.com', desc: 'Search, Book, Pay, E-Ticket, Cancel, Feedback', color: 'border-burgundy-600/60 bg-burgundy-950/20' },
    { role: 'Commercial Driver', name: 'Ramesh Kumar', email: 'driver@gatimarg.in', desc: 'Accept/Reject, Check-In, Start, Stop Delay, Complete', color: 'border-emerald-600/60 bg-emerald-950/20' },
    { role: 'Bus Conductor', name: 'Suresh Babu', email: 'conductor@gatimarg.in', desc: 'Check-In, Scan QR, Boarding, Cash & Digital Collections', color: 'border-amber-600/60 bg-amber-950/20' },
    { role: 'Operations Manager', name: 'Vikram Sharma', email: 'manager@gatimarg.in', desc: 'Command Center: Discrepancies, Attendance, Delays, Leaves', color: 'border-gold-600/60 bg-gold-950/20' },
    { role: 'Receptionist / Staff', name: 'Pooja Reddy', email: 'reception@hyderabad.in', desc: 'Counter Booking Desk, Cash/UPI, Boarding Passes', color: 'border-rose-600/60 bg-rose-950/20' },
    { role: 'Bus Operator', name: 'Garuda Transways', email: 'operator@garuda.in', desc: 'Buses, Routes, Schedules, Staff Assignment, Maintenance', color: 'border-indigo-600/60 bg-indigo-950/20' },
    { role: 'CEO / Business Owner', name: 'Rajesh Varma', email: 'ceo@gatimarg.in', desc: 'Executive Analytics, Net Revenue, Occupancy, CSAT', color: 'border-gold-500/80 bg-gold-900/30' },
    { role: 'System Admin', name: 'Sys Admin', email: 'admin@gatimarg.in', desc: 'User Directory, System Health, Database Audits', color: 'border-purple-600/60 bg-purple-950/20' },
  ];

  return (
    <div className="min-h-[92vh] flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8 bg-ivory-100">
      <div className="max-w-md w-full mx-auto space-y-6">
        
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-burgundy-900 text-gold-400 border border-burgundy-700 shadow-xl mb-1">
            <Bus className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-charcoal-950">
            GATIMARG TRANSWAYS
          </h1>
          <p className="text-xs text-charcoal-500 font-medium">
            Transportation Operating System & Enterprise Mobility Portal
          </p>
        </div>

        {/* Login / Sign Up Card */}
        <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-5 text-ivory-100">
          
          {/* Top Mode Tabs */}
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-charcoal-950 rounded-xl border border-charcoal-800 text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMessage('');
                setSuccessMessage('');
              }}
              className={`py-2 px-3 rounded-lg transition text-center flex items-center justify-center space-x-1.5 ${
                mode === 'login'
                  ? 'bg-burgundy-800 text-ivory-100 shadow-md border border-burgundy-600'
                  : 'text-charcoal-400 hover:text-ivory-100'
              }`}
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Login / Sign In</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setErrorMessage('');
                setSuccessMessage('');
              }}
              className={`py-2 px-3 rounded-lg transition text-center flex items-center justify-center space-x-1.5 ${
                mode === 'signup'
                  ? 'bg-burgundy-800 text-ivory-100 shadow-md border border-burgundy-600'
                  : 'text-charcoal-400 hover:text-ivory-100'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Sign Up / Create Account</span>
            </button>
          </div>

          <div className="border-b border-charcoal-800 pb-3">
            <h2 className="text-base font-bold text-ivory-100 flex items-center space-x-2">
              {mode === 'signup' ? (
                <>
                  <UserPlus className="w-4 h-4 text-gold-400" />
                  <span>Create New Passenger Account</span>
                </>
              ) : (
                <>
                  <KeyRound className="w-4 h-4 text-gold-400" />
                  <span>Role-Based Secure Sign In</span>
                </>
              )}
            </h2>
            <p className="text-xs text-charcoal-400 mt-0.5">
              {mode === 'signup'
                ? 'Sign up to reserve seats, track trips live, and manage booking history.'
                : 'Enter credentials to automatically route to your assigned dashboard.'}
            </p>
          </div>

          {errorMessage && (
            <div className="p-3 rounded-lg bg-burgundy-950 border border-burgundy-700 text-burgundy-300 text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {successMessage && (
            <div className="p-3 rounded-lg bg-emerald-950 border border-emerald-700 text-emerald-300 text-xs flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Form */}
          {mode === 'signup' ? (
            <form onSubmit={handleSignUp} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-charcoal-300 font-semibold mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-charcoal-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ramesh Reddy"
                    className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg pl-9 pr-3 py-2 text-sm text-ivory-100 placeholder-charcoal-500 focus:outline-none focus:border-gold-500 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-charcoal-300 font-semibold mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-charcoal-400 absolute left-3 top-2.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. yourname@example.com"
                    className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg pl-9 pr-3 py-2 text-sm text-ivory-100 placeholder-charcoal-500 focus:outline-none focus:border-gold-500 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-charcoal-300 font-semibold mb-1">
                  Mobile Number (for SMS & WhatsApp E-Ticket)
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-charcoal-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg pl-9 pr-3 py-2 text-sm text-ivory-100 placeholder-charcoal-500 focus:outline-none focus:border-gold-500 font-mono transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-charcoal-300 font-semibold mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-charcoal-400 absolute left-3 top-2.5" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a secure password"
                    className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg pl-9 pr-3 py-2 text-sm text-ivory-100 placeholder-charcoal-500 focus:outline-none focus:border-gold-500 transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-sm transition shadow-lg flex items-center justify-center space-x-2 disabled:opacity-50 mt-2"
              >
                <span>{loading ? 'Registering Account...' : 'Create Account & Access Dashboard'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center pt-2 text-charcoal-400">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="text-gold-400 hover:underline font-semibold ml-1"
                >
                  Sign In
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-charcoal-300 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-charcoal-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. ananya@gmail.com or driver@gatimarg.in"
                    className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg pl-9 pr-3 py-2 text-sm text-ivory-100 placeholder-charcoal-500 focus:outline-none focus:border-gold-500 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal-300 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-charcoal-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password (default: password123)"
                    className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg pl-9 pr-3 py-2 text-sm text-ivory-100 placeholder-charcoal-500 focus:outline-none focus:border-gold-500 transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-sm transition shadow-lg flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                <span>{loading ? 'Verifying Credentials...' : 'Sign In & Access Dashboard'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center pt-1 text-xs text-charcoal-400">
                New to GatiMarg?{' '}
                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  className="text-gold-400 hover:underline font-semibold ml-1"
                >
                  Create Passenger Account
                </button>
              </div>
            </form>
          )}

          <div className="text-[11px] text-charcoal-400 text-center flex items-center justify-center space-x-1 border-t border-charcoal-800 pt-3 font-mono">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Automatic role verification & URL protection enabled</span>
          </div>
        </div>
      </div>

      {/* Quick Role Evaluation Selector Grid */}
      <div className="max-w-5xl w-full mx-auto mt-8 pt-6 border-t border-ivory-300 space-y-4">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-charcoal-600 bg-ivory-200 px-3 py-1 rounded-full border border-ivory-300">
            One-Click Role Switch & Demo Credentials (8 Authorized Portals)
          </span>
          <p className="text-xs text-charcoal-500 mt-1">
            Click any staff profile below to populate credentials and immediately access that role's production dashboard.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {demoAccounts.map((account) => (
            <button
              key={account.email}
              type="button"
              onClick={() => handleQuickLogin(account.email)}
              className={`text-left p-3.5 rounded-xl border transition hover:scale-[1.02] shadow-sm hover:shadow-md ${account.color} bg-charcoal-900 border-charcoal-750 hover:border-gold-400`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-gold-400">
                  {account.role}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-charcoal-400" />
              </div>
              <div className="text-sm font-semibold text-ivory-100">
                {account.name}
              </div>
              <div className="text-[11px] text-charcoal-400 font-mono truncate">
                {account.email}
              </div>
              <p className="text-[11px] text-charcoal-300 mt-2 line-clamp-2 border-t border-charcoal-800 pt-1.5 leading-snug">
                {account.desc}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
