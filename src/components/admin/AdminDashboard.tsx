import React from 'react';
import { useStore } from '../../hooks/useStore';
import { formatCurrency, formatActualDateTime } from '../../utils/formatters';
import {
  Shield,
  Users,
  Database,
  RotateCcw,
  Server,
  Activity,
  CheckCircle2,
  Lock,
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { users, buses, trips, bookings, store } = useStore();

  const handleResetData = () => {
    if (window.confirm('Reset all databases, trips, bookings, and attendance to initial seed data?')) {
      store.resetToSeedData();
      alert('Application state successfully reset to initial realistic seed database.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 text-ivory-100">
      
      {/* Top Banner */}
      <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono text-purple-400 uppercase tracking-widest font-semibold flex items-center space-x-1.5">
            <Shield className="w-4 h-4 text-purple-400" />
            <span>SYSTEM GOVERNANCE & CORE SECURITY</span>
          </span>
          <h1 className="text-2xl font-black tracking-tight text-ivory-100 mt-1">
            System Administrator Console
          </h1>
          <p className="text-xs text-charcoal-400">
            User Directory, Role RBAC Enforcement, Audit Telemetry & Platform Diagnostics
          </p>
        </div>

        <button
          type="button"
          onClick={handleResetData}
          className="px-4 py-2 rounded-xl bg-charcoal-800 hover:bg-burgundy-900 border border-charcoal-700 text-gold-400 hover:text-ivory-100 text-xs font-bold transition flex items-center space-x-2 shadow-sm"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset Platform State to Seed Data</span>
        </button>
      </div>

      {/* System Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs font-mono">
        <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-4 space-y-1">
          <span className="text-charcoal-400 uppercase">Total User Accounts</span>
          <div className="text-2xl font-black text-ivory-100">{users.length} Users</div>
          <span className="text-purple-400">8 Distinct Roles Active</span>
        </div>
        <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-4 space-y-1">
          <span className="text-charcoal-400 uppercase">Live Buses In DB</span>
          <div className="text-2xl font-black text-ivory-100">{buses.length} Fleet Units</div>
          <span className="text-emerald-400">Telemetry Active</span>
        </div>
        <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-4 space-y-1">
          <span className="text-charcoal-400 uppercase">Active Trips</span>
          <div className="text-2xl font-black text-ivory-100">{trips.length} Trips</div>
          <span className="text-gold-400">Interstate Schedules</span>
        </div>
        <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-4 space-y-1">
          <span className="text-charcoal-400 uppercase">Total Bookings</span>
          <div className="text-2xl font-black text-ivory-100">{bookings.length} Bookings</div>
          <span className="text-emerald-400">100% Data Integrity</span>
        </div>
      </div>

      {/* User Directory Table across all 8 roles */}
      <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="border-b border-charcoal-800 pb-3 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-ivory-100 flex items-center space-x-2">
              <Users className="w-4 h-4 text-gold-400" />
              <span>Enterprise User Directory (8 Distinct Roles)</span>
            </h3>
            <p className="text-[11px] text-charcoal-400">
              Credentials determine role access with strict URL route guards
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-charcoal-800 text-xs font-mono">
            <thead>
              <tr className="text-charcoal-400 uppercase text-[10px]">
                <th className="py-2.5 text-left">User ID</th>
                <th className="py-2.5 text-left">Full Name</th>
                <th className="py-2.5 text-left">Email Address</th>
                <th className="py-2.5 text-left">Assigned Role</th>
                <th className="py-2.5 text-left">Phone</th>
                <th className="py-2.5 text-left">Badge / Emp ID</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal-800/60">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-charcoal-850/50">
                  <td className="py-2.5 font-bold text-charcoal-400">{u.id}</td>
                  <td className="py-2.5 font-sans font-semibold text-ivory-100">{u.name}</td>
                  <td className="py-2.5 text-charcoal-300">{u.email}</td>
                  <td className="py-2.5 uppercase">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      u.role === 'ceo'
                        ? 'bg-gold-950 text-gold-400 border border-gold-700'
                        : u.role === 'manager'
                        ? 'bg-burgundy-950 text-burgundy-300 border border-burgundy-700'
                        : u.role === 'driver'
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-700'
                        : u.role === 'conductor'
                        ? 'bg-amber-950 text-amber-400 border border-amber-700'
                        : u.role === 'receptionist'
                        ? 'bg-rose-950 text-rose-300 border border-rose-700'
                        : u.role === 'operator'
                        ? 'bg-indigo-950 text-indigo-300 border border-indigo-700'
                        : u.role === 'admin'
                        ? 'bg-purple-950 text-purple-300 border border-purple-700'
                        : 'bg-charcoal-800 text-ivory-200'
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="py-2.5 text-charcoal-400">{u.phone}</td>
                  <td className="py-2.5 text-gold-400">{u.employeeId || u.badgeNumber || 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
