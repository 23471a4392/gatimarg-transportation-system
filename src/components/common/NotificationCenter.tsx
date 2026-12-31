import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { AppNotification } from '../../types';
import { formatActualDateTime } from '../../utils/formatters';
import {
  X,
  Bell,
  CheckCheck,
  AlertTriangle,
  Clock,
  Bus,
  FileText,
  DollarSign,
  UserCheck,
  MessageSquare,
  ShieldAlert,
} from 'lucide-react';

interface NotificationCenterProps {
  onClose: () => void;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({ onClose }) => {
  const { currentUser, store, notifications } = useStore();
  const [filterType, setFilterType] = useState<string>('all');

  // Filter notifications strictly for this user or role (Requirement #19)
  const myNotifications = store.getNotificationsForUser(currentUser);

  const filtered = myNotifications.filter((n) => {
    if (filterType === 'all') return true;
    return n.type === filterType;
  });

  const handleNotificationClick = (notif: AppNotification) => {
    store.markNotificationAsRead(notif.id);
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-burgundy-900/60 text-burgundy-300 border-burgundy-600/80';
      case 'high':
        return 'bg-amber-950/60 text-amber-300 border-amber-600/60';
      case 'medium':
        return 'bg-charcoal-700 text-ivory-200 border-charcoal-600';
      default:
        return 'bg-charcoal-800 text-charcoal-300 border-charcoal-700';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'delay':
      case 'emergency':
        return <AlertTriangle className="w-4 h-4 text-burgundy-400" />;
      case 'trip':
        return <Bus className="w-4 h-4 text-gold-400" />;
      case 'booking':
        return <FileText className="w-4 h-4 text-emerald-400" />;
      case 'finance':
        return <DollarSign className="w-4 h-4 text-amber-400" />;
      case 'attendance':
        return <UserCheck className="w-4 h-4 text-cyan-400" />;
      case 'feedback':
        return <MessageSquare className="w-4 h-4 text-purple-400" />;
      default:
        return <Bell className="w-4 h-4 text-charcoal-300" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-charcoal-950/70 backdrop-blur-xs flex justify-end">
      <div className="w-full max-w-md bg-charcoal-900 border-l border-charcoal-800 shadow-2xl h-full flex flex-col animate-in slide-in-from-right duration-200">
        
        {/* Header */}
        <div className="p-4 border-b border-charcoal-800 flex items-center justify-between bg-charcoal-950">
          <div className="flex items-center space-x-2">
            <Bell className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Notification Center
            </h2>
            <span className="text-xs px-2 py-0.5 rounded bg-burgundy-900/60 text-burgundy-300 font-semibold border border-burgundy-700">
              {currentUser?.role?.toUpperCase()}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-charcoal-400 hover:text-ivory-100 hover:bg-charcoal-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toolbar: Category filters & Mark all as read */}
        <div className="px-4 py-2.5 bg-charcoal-850 border-b border-charcoal-800 flex items-center justify-between text-xs">
          <div className="flex space-x-1 overflow-x-auto pb-1 max-w-[70%]">
            {['all', 'trip', 'delay', 'booking', 'finance', 'attendance'].map((t) => (
              <button
                key={t}
                onClick={() => setFilterType(t)}
                className={`px-2 py-1 rounded font-medium capitalize whitespace-nowrap transition ${
                  filterType === t
                    ? 'bg-burgundy-800 text-ivory-100'
                    : 'text-charcoal-400 hover:text-ivory-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <button
            onClick={() => store.markAllNotificationsAsRead(currentUser?.role, currentUser?.id)}
            className="text-gold-400 hover:text-gold-300 flex items-center space-x-1 font-medium transition"
            title="Mark all as read"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            <span>Mark read</span>
          </button>
        </div>

        {/* Notification List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2.5 divide-y divide-charcoal-800/50">
          {filtered.length === 0 ? (
            <div className="py-16 text-center text-charcoal-500 space-y-2">
              <Bell className="w-10 h-10 mx-auto text-charcoal-600 stroke-[1.5]" />
              <p className="text-sm font-medium">No notifications found</p>
              <p className="text-xs text-charcoal-500">
                You are completely up to date for your {currentUser?.role} console.
              </p>
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                onClick={() => handleNotificationClick(item)}
                className={`pt-2.5 pb-2 px-3 rounded-lg border transition cursor-pointer group ${
                  item.read
                    ? 'bg-charcoal-900/40 border-charcoal-800/60 hover:bg-charcoal-800/50'
                    : 'bg-charcoal-850 border-charcoal-700 hover:border-gold-500/50 shadow-xs'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div className="flex items-center space-x-2">
                    <span className="p-1 rounded bg-charcoal-800 border border-charcoal-700">
                      {getTypeIcon(item.type)}
                    </span>
                    <span className="text-xs font-semibold text-ivory-100 group-hover:text-gold-300 transition line-clamp-1">
                      {item.title}
                    </span>
                  </div>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded border uppercase font-mono font-medium ${getPriorityBadge(item.priority)}`}>
                    {item.priority}
                  </span>
                </div>

                <p className="text-xs text-charcoal-300 leading-relaxed pl-7">
                  {item.message}
                </p>

                <div className="flex items-center justify-between mt-2 pl-7 text-[11px] text-charcoal-500 font-mono">
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3 h-3 text-charcoal-400" />
                    <span>{formatActualDateTime(item.timestamp)}</span>
                  </span>

                  {!item.read && (
                    <span className="text-[10px] text-gold-400 font-sans font-medium">
                      Unread &bull; Click to mark read
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-charcoal-950 border-t border-charcoal-800 text-[11px] text-charcoal-400 text-center">
          Strict role-targeted dispatch active &bull; Connected to GatiMarg Live State
        </div>
      </div>
    </div>
  );
};
