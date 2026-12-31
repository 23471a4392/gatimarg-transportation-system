import React from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useStore } from '../../hooks/useStore';
import { UserRole } from '../../types';
import { ShieldAlert, ArrowLeft, Lock } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles: UserRole[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { currentUser } = useStore();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(currentUser.role)) {
    const getHomePath = (role: UserRole) => {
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
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-charcoal-900 border border-burgundy-700/60 rounded-xl p-6 text-center shadow-2xl space-y-4">
          <div className="w-14 h-14 bg-burgundy-900/60 border border-burgundy-600 rounded-full flex items-center justify-center mx-auto text-burgundy-400">
            <Lock className="w-7 h-7" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-xl font-bold text-ivory-100">Access Denied</h2>
            <p className="text-xs text-charcoal-400 uppercase tracking-wider font-mono">
              HTTP 403 Forbidden &bull; Role Unauthorized
            </p>
          </div>

          <p className="text-sm text-charcoal-300 leading-relaxed">
            This module requires authorization for{' '}
            <strong className="text-gold-400 capitalize">{allowedRoles.join(', ')}</strong>.
            You are authenticated as <strong className="text-ivory-100 capitalize">{currentUser.role}</strong> ({currentUser.name}).
          </p>

          <div className="p-3 bg-charcoal-950 rounded-lg border border-charcoal-800 text-xs text-charcoal-400 text-left font-mono">
            <div>User ID: {currentUser.id}</div>
            <div>Authorized Role: {currentUser.role}</div>
            <div>Dashboard Access: Enforced by GatiMarg Security Layer</div>
          </div>

          <div className="pt-2">
            <Link
              to={getHomePath(currentUser.role)}
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-semibold text-sm transition shadow-md"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to My Authorized Dashboard</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
