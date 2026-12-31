import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { WorkOrder, WorkOrderStatus, Bus } from '../../types';
import { 
  Wrench, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Plus, 
  FileText, 
  DollarSign, 
  X 
} from 'lucide-react';

interface MaintenanceWorkOrdersProps {
  initialSelectedBus?: Bus | null;
  onClose?: () => void;
}

export const MaintenanceWorkOrders: React.FC<MaintenanceWorkOrdersProps> = ({
  initialSelectedBus,
  onClose,
}) => {
  const { workOrders, buses, store } = useStore();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // New Work Order Form State
  const [busId, setBusId] = useState(initialSelectedBus?.id || buses[0]?.id || '');
  const [workType, setWorkType] = useState<any>('preventative_10k');
  const [priority, setPriority] = useState<any>('medium');
  const [technician, setTechnician] = useState('M. Raghavan (Senior Diesel Mechanic)');
  const [depotLocation, setDepotLocation] = useState('MGBS Central Workshop Bay 2');
  const [defectDescription, setDefectDescription] = useState('');
  const [estimatedHours, setEstimatedHours] = useState(4.0);

  const filteredOrders = workOrders.filter((w) => {
    return statusFilter === 'all' || w.status === statusFilter;
  });

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const targetBus = buses.find((b) => b.id === busId);
    if (!targetBus || !defectDescription.trim()) return;

    store.createWorkOrder({
      busId: targetBus.id,
      busNumber: targetBus.busNumber,
      workType,
      priority,
      reportedBy: 'Operations & Engineering Desk',
      assignedTechnician: technician,
      depotLocation,
      targetCompletionAt: new Date(Date.now() + 48 * 3600 * 1000).toISOString(),
      estimatedLaborHours: Number(estimatedHours),
      laborRatePerHour: 450,
      partsUsed: [],
      totalPartsCost: 0,
      totalLaborCost: Number(estimatedHours) * 450,
      totalCost: Number(estimatedHours) * 450,
      defectDescription: defectDescription.trim(),
      mechanicSignOff: false,
    });

    setDefectDescription('');
    setShowCreateForm(false);
  };

  const handleStatusChange = (orderId: string, newStatus: WorkOrderStatus) => {
    const details = newStatus === 'completed' ? 'Quality audit passed. Test driven in depot yard.' : undefined;
    store.updateWorkOrderStatus(orderId, newStatus, details);
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-5 text-ivory-100">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <h2 className="text-base font-bold text-ivory-100 flex items-center space-x-2">
            <Wrench className="w-5 h-5 text-gold-400" />
            <span>Depot Maintenance Work Orders & Overhauls ({workOrders.length})</span>
          </h2>
          <p className="text-xs text-charcoal-400 font-mono">
            Preventative maintenance intervals, pneumatic brake services & parts replacement
          </p>
        </div>

        <div className="flex items-center space-x-2.5">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
          >
            <option value="all">All Orders</option>
            <option value="scheduled">Scheduled</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          <button
            type="button"
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="px-3.5 py-1.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 text-xs font-bold transition flex items-center space-x-1.5 shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{showCreateForm ? 'Cancel' : 'New Work Order'}</span>
          </button>
        </div>
      </div>

      {/* New Work Order Form */}
      {showCreateForm && (
        <form onSubmit={handleCreateOrder} className="p-4 rounded-xl bg-charcoal-950 border border-burgundy-900/60 space-y-3 animate-in fade-in-50">
          <div className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
            Create Depot Engineering Work Order
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[10px] text-charcoal-400 mb-1">Target Bus</label>
              <select
                value={busId}
                onChange={(e) => setBusId(e.target.value)}
                className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500 font-mono"
              >
                {buses.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.busNumber} &bull; {b.busType}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] text-charcoal-400 mb-1">Work Order Type</label>
              <select
                value={workType}
                onChange={(e) => setWorkType(e.target.value as any)}
                className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
              >
                <option value="preventative_10k">10,000 km Preventative Maintenance</option>
                <option value="brake_system_overhaul">Air Brake & Booster Overhaul</option>
                <option value="air_conditioning_service">Cabin AC Compressor & Filter Service</option>
                <option value="suspension_bushing">Suspension & Air Bellows Inspection</option>
                <option value="electrical_battery">Electrical, Alternator & Dual Batteries</option>
                <option value="tyre_rotation_replacement">Tyre Alignment & Radial Replacement</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] text-charcoal-400 mb-1">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as any)}
                className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
              >
                <option value="low">Low (Routine)</option>
                <option value="medium">Medium (Scheduled Interval)</option>
                <option value="high">High (Driver Defect Report)</option>
                <option value="critical">Critical (Safety Hold)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] text-charcoal-400 mb-1">Assigned Lead Mechanic</label>
              <input
                type="text"
                value={technician}
                onChange={(e) => setTechnician(e.target.value)}
                className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
              />
            </div>

            <div>
              <label className="block text-[10px] text-charcoal-400 mb-1">Depot Workshop Bay</label>
              <input
                type="text"
                value={depotLocation}
                onChange={(e) => setDepotLocation(e.target.value)}
                className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] text-charcoal-400 mb-1">Work Description & Observations</label>
            <input
              type="text"
              value={defectDescription}
              onChange={(e) => setDefectDescription(e.target.value)}
              required
              placeholder="e.g. Scheduled oil filter replacement and rear axle brake pad inspection."
              className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="flex items-center justify-end space-x-2 pt-2">
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="px-3 py-1.5 rounded-lg border border-charcoal-700 text-charcoal-400 text-xs hover:text-ivory-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 text-xs font-bold shadow-md"
            >
              Open Work Order
            </button>
          </div>
        </form>
      )}

      {/* Orders List */}
      <div className="space-y-3">
        {filteredOrders.map((order) => (
          <div
            key={order.id}
            className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 hover:border-charcoal-700 transition space-y-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-gold-400 font-mono">{order.orderNumber}</span>
                <span className="text-xs font-bold text-ivory-100 bg-charcoal-900 px-2 py-0.5 rounded font-mono">
                  {order.busNumber}
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                  order.priority === 'critical'
                    ? 'bg-red-950 text-red-400 border border-red-800'
                    : order.priority === 'high'
                    ? 'bg-amber-950 text-amber-400 border border-amber-800'
                    : 'bg-charcoal-800 text-charcoal-300'
                }`}>
                  {order.priority}
                </span>
              </div>

              {/* Status Selector */}
              <div className="flex items-center space-x-2">
                <span className="text-[10px] text-charcoal-400 font-mono">Status:</span>
                <select
                  value={order.status}
                  onChange={(e) => handleStatusChange(order.id, e.target.value as any)}
                  className={`text-[11px] font-bold font-mono px-2 py-1 rounded border ${
                    order.status === 'completed'
                      ? 'bg-emerald-950 text-emerald-400 border-emerald-800'
                      : order.status === 'in_progress'
                      ? 'bg-amber-950 text-amber-400 border-amber-800'
                      : 'bg-charcoal-900 text-charcoal-300 border-charcoal-700'
                  }`}
                >
                  <option value="scheduled">Scheduled</option>
                  <option value="in_progress">In Progress</option>
                  <option value="awaiting_parts">Awaiting Parts</option>
                  <option value="completed">Completed & Sign-off</option>
                </select>
              </div>
            </div>

            <p className="text-xs text-ivory-100">{order.defectDescription}</p>

            {order.partsUsed.length > 0 && (
              <div className="p-2.5 rounded-lg bg-charcoal-900 text-[11px] font-mono space-y-1 text-charcoal-300">
                <div className="font-bold text-gold-400 text-[10px] uppercase">Spare Parts Installed:</div>
                {order.partsUsed.map((p, idx) => (
                  <div key={idx} className="flex justify-between">
                    <span>{p.partName} (x{p.quantity})</span>
                    <span>₹{p.totalCost.toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between text-[11px] text-charcoal-400 pt-2 border-t border-charcoal-850 font-mono">
              <div>Lead: <span className="text-ivory-200">{order.assignedTechnician}</span> &bull; {order.depotLocation}</div>
              <div>Est. Spend: <strong className="text-gold-400">₹{order.totalCost.toLocaleString('en-IN')}</strong></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
