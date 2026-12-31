import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { Bus, BusStatus } from '../../types';
import { 
  Bus as BusIcon, 
  Search, 
  Filter, 
  Wrench, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  ShieldCheck, 
  Sparkles,
  ChevronRight,
  Plus
} from 'lucide-react';

interface FleetInventoryViewProps {
  onOpenWorkOrderModal?: (bus: Bus) => void;
  onOpenInspectionModal?: (bus: Bus) => void;
}

export const FleetInventoryView: React.FC<FleetInventoryViewProps> = ({
  onOpenWorkOrderModal,
  onOpenInspectionModal,
}) => {
  const { buses, workOrders, store } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedBus, setSelectedBus] = useState<Bus | null>(null);

  const filteredBuses = buses.filter((b) => {
    const matchesSearch = 
      b.busNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.registrationNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.busType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.operatorName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-5 text-ivory-100">
      
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <h2 className="text-base font-bold text-ivory-100 flex items-center space-x-2">
            <BusIcon className="w-5 h-5 text-gold-400" />
            <span>Commercial Fleet Registry & Asset Engineering ({buses.length} Vehicles)</span>
          </h2>
          <p className="text-xs text-charcoal-400 font-mono">
            Heavy commercial multi-axle sleeper & luxury seater asset telemetry
          </p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-charcoal-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Bus Number, Type..."
              className="bg-charcoal-950 border border-charcoal-700 rounded-xl pl-8 pr-3 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500 w-48 sm:w-60"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
          >
            <option value="all">All Fleet Statuses</option>
            <option value="active">Active & Bookable</option>
            <option value="maintenance">In Maintenance Workshop</option>
            <option value="cleaning">Depot Sanitization</option>
          </select>
        </div>
      </div>

      {/* Grid of Buses */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredBuses.map((bus) => {
          const openOrders = workOrders.filter((w) => w.busId === bus.id && w.status !== 'completed');
          const isSelected = selectedBus?.id === bus.id;

          return (
            <div
              key={bus.id}
              className={`p-4 rounded-xl border transition space-y-3 ${
                isSelected
                  ? 'bg-burgundy-950/40 border-gold-400 ring-1 ring-gold-400'
                  : 'bg-charcoal-950 border-charcoal-800 hover:border-charcoal-700'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-sm font-bold text-gold-400 font-mono flex items-center space-x-2">
                    <span>{bus.busNumber}</span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                      bus.status === 'active'
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                        : bus.status === 'maintenance'
                        ? 'bg-amber-950 text-amber-400 border border-amber-800'
                        : 'bg-charcoal-800 text-charcoal-300'
                    }`}>
                      {bus.status}
                    </span>
                  </div>
                  <h4 className="text-xs font-semibold text-ivory-100 mt-0.5">{bus.busType}</h4>
                  <div className="text-[10px] text-charcoal-400 font-mono mt-0.5">
                    Reg: {bus.registrationNumber} &bull; Operator: {bus.operatorName}
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs font-bold text-ivory-100 font-mono">{bus.capacity} Seats</div>
                  <div className="text-[10px] text-gold-400 font-mono">★ {bus.rating.toFixed(2)}</div>
                </div>
              </div>

              {/* Engine & Tyre Health */}
              <div className="grid grid-cols-2 gap-2 p-2.5 rounded-lg bg-charcoal-900 border border-charcoal-800/80 text-[11px] font-mono">
                <div>
                  <span className="text-charcoal-400 block text-[9px] uppercase">Engine Diagnostics</span>
                  <span className={`font-bold ${
                    bus.maintenance.engineHealth === 'Excellent' || bus.maintenance.engineHealth === 'Good'
                      ? 'text-emerald-400'
                      : 'text-amber-400'
                  }`}>
                    {bus.maintenance.engineHealth}
                  </span>
                </div>

                <div>
                  <span className="text-charcoal-400 block text-[9px] uppercase">Tyre Condition</span>
                  <span className={`font-bold ${
                    bus.maintenance.tyreCondition === 'Good' ? 'text-emerald-400' : 'text-burgundy-400'
                  }`}>
                    {bus.maintenance.tyreCondition}
                  </span>
                </div>
              </div>

              {/* Maintenance Expiry Badges */}
              <div className="space-y-1 text-[10px] font-mono text-charcoal-400">
                <div className="flex justify-between">
                  <span>Insurance Expiry:</span>
                  <span className="text-ivory-200">{bus.maintenance.insuranceExpiry}</span>
                </div>
                <div className="flex justify-between">
                  <span>Fitness Cert (FC):</span>
                  <span className="text-ivory-200">{bus.maintenance.fitnessCertExpiry}</span>
                </div>
                <div className="flex justify-between">
                  <span>Next Service Due:</span>
                  <span className="text-gold-400 font-bold">{bus.maintenance.nextServiceDue}</span>
                </div>
              </div>

              {/* Open Work Orders Badge */}
              {openOrders.length > 0 && (
                <div className="p-2 rounded bg-amber-950/60 border border-amber-800/60 text-[10px] text-amber-300 flex items-center space-x-1.5 font-mono">
                  <Wrench className="w-3 h-3 text-amber-400" />
                  <span>{openOrders.length} active maintenance work order(s) open</span>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center space-x-2 pt-2 border-t border-charcoal-800/80 text-[11px]">
                {onOpenInspectionModal && (
                  <button
                    type="button"
                    onClick={() => onOpenInspectionModal(bus)}
                    className="flex-1 py-1 rounded bg-charcoal-800 hover:bg-charcoal-750 text-ivory-100 font-semibold border border-charcoal-700 transition"
                  >
                    Inspect
                  </button>
                )}

                {onOpenWorkOrderModal && (
                  <button
                    type="button"
                    onClick={() => onOpenWorkOrderModal(bus)}
                    className="flex-1 py-1 rounded bg-burgundy-950/80 hover:bg-burgundy-900 text-gold-300 font-semibold border border-burgundy-800 transition"
                  >
                    + Work Order
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
