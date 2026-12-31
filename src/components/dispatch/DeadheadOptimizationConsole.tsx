import React, { useState } from 'react';
import {
  DeadheadMovementOrder,
  RepositioningReason,
  DeadheadMitigationAction,
} from '../../types/deadheadOptimization';
import {
  INITIAL_DEADHEAD_ORDERS,
  DeadheadOptimizationService,
} from '../../services/deadheadOptimizationService';
import {
  Truck,
  TrendingDown,
  Navigation,
  DollarSign,
  AlertTriangle,
  CheckCircle2,
  Plus,
  Search,
  Zap,
  ArrowRight,
  ShieldCheck,
  Tag,
  Package,
} from 'lucide-react';

export const DeadheadOptimizationConsole: React.FC = () => {
  const [orders, setOrders] = useState<DeadheadMovementOrder[]>(INITIAL_DEADHEAD_ORDERS);
  const [activeTab, setActiveTab] = useState<'orders' | 'new_order'>('orders');
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [busVehicle, setBusVehicle] = useState('TS 08 UB 9900');
  const [source, setSource] = useState('Hyderabad Central Maintenance Depot (MGBS)');
  const [target, setTarget] = useState('Vijayawada Regional Depot 2 (Autonagar)');
  const [distanceKm, setDistanceKm] = useState(274);
  const [reason, setReason] = useState<RepositioningReason>('PEAK_WEEKEND_OUTFLOW_BALANCING');
  const [driver, setDriver] = useState('S. Narsing Rao');
  const [mitigation, setMitigation] = useState<DeadheadMitigationAction>('PUBLISH_SPLIT_FARE_DISCOUNT_SEATS');
  const [recoveredRev, setRecoveredRev] = useState(4800);
  const [depTime, setDepTime] = useState('2026-09-04 15:00 IST');
  const [createdOrder, setCreatedOrder] = useState<DeadheadMovementOrder | null>(null);

  const econ = DeadheadOptimizationService.computeDeadheadEconomics(
    Number(distanceKm),
    Number(recoveredRev)
  );

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const orderNum = `DHO-2026-08${Math.floor(20 + Math.random() * 80)}`;

    const newOrder: DeadheadMovementOrder = {
      orderId: orderNum,
      busVehicleNumber: busVehicle,
      sourceDepot: source,
      targetDepot: target,
      corridorDistanceKm: Number(distanceKm),
      reason,
      assignedFerryDriver: driver,
      fuelEstimatedLitres: econ.fuelLitres,
      fuelCostInr: econ.fuelCost,
      tollChargesEstimatedInr: econ.tolls,
      grossDeadheadCostInr: econ.grossCost,
      mitigationStrategy: mitigation,
      recoveredRevenueInr: Number(recoveredRev),
      netOperationalLossInr: econ.netLoss,
      departureScheduledTime: depTime,
      status: 'SCHEDULED_DISPATCH',
    };

    setOrders([newOrder, ...orders]);
    setCreatedOrder(newOrder);
  };

  const filteredOrders = orders.filter((o) => {
    const q = searchQuery.toLowerCase();
    return (
      o.orderId.toLowerCase().includes(q) ||
      o.busVehicleNumber.toLowerCase().includes(q) ||
      o.assignedFerryDriver.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <TrendingDown className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Inter-Depot Deadhead Mileage Optimization & Empty Coach Ferry Dispatch
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Non-revenue empty-run diesel waste minimization, FASTag toll reconciliation & split-fare revenue recovery
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('orders'); setCreatedOrder(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'orders'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Ferry Movements ({orders.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_order'); setCreatedOrder(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_order'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Dispatch Empty Ferry</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Ferry Movements Registry */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Order ID, Bus Vehicle, Ferry Driver..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            {filteredOrders.map((ord) => (
              <div
                key={ord.orderId}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{ord.orderId}</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">{ord.busVehicleNumber}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      Driver: <strong className="text-ivory-200">{ord.assignedFerryDriver}</strong>
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    ord.status === 'REPOSITIONED_DOCKED'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : ord.status === 'EN_ROUTE_FERRY'
                      ? 'bg-blue-950 text-blue-400 border border-blue-800'
                      : 'bg-amber-950 text-amber-400 border border-amber-800'
                  }`}>
                    {ord.status.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1.5 text-[11px]">
                  <div className="text-charcoal-400">
                    <span>Corridor Ferry Segment ({ord.corridorDistanceKm} KM):</span>
                    <div className="text-gold-400 font-sans mt-0.5 font-bold text-xs">{ord.sourceDepot} &rarr; {ord.targetDepot}</div>
                  </div>
                  <div className="flex justify-between text-charcoal-400 pt-1">
                    <span>Repositioning Reason:</span>
                    <strong className="text-ivory-100">{ord.reason.replace(/_/g, ' ')}</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Fuel Consumption:</span>
                    <span className="text-ivory-200">{ord.fuelEstimatedLitres} Litres (₹{ord.fuelCostInr.toLocaleString()})</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>FASTag Tolls:</span>
                    <span className="text-ivory-200">₹{ord.tollChargesEstimatedInr}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Gross Deadhead Expense:</span>
                    <span className="text-red-400 font-bold">₹{ord.grossDeadheadCostInr.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400 border-t border-charcoal-850 pt-1">
                    <span>Mitigation ({ord.mitigationStrategy.replace(/_/g, ' ')}):</span>
                    <span className="text-emerald-400 font-bold">+₹{ord.recoveredRevenueInr.toLocaleString()} Recovered</span>
                  </div>
                  <div className="flex justify-between text-xs font-bold pt-1 border-t border-charcoal-800">
                    <span>Net Deadhead Loss:</span>
                    <strong className={ord.netOperationalLossInr === 0 ? 'text-emerald-400' : 'text-amber-400'}>
                      {ord.netOperationalLossInr === 0 ? 'Fully Recovered (Zero Loss)' : `₹${ord.netOperationalLossInr.toLocaleString()}`}
                    </strong>
                  </div>
                </div>

                <div className="text-[10px] text-charcoal-500 pt-1">
                  Scheduled Departure: {ord.departureScheduledTime}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Create Deadhead Order Form */}
      {activeTab === 'new_order' && (
        <form onSubmit={handleCreateOrder} className="space-y-6">
          {createdOrder && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>DEADHEAD FERRY ORDER DISPATCHED: {createdOrder.orderId}</span>
              </div>
              <p>
                Repositioning ordered for coach {createdOrder.busVehicleNumber}. Gross Cost: ₹{createdOrder.grossDeadheadCostInr.toLocaleString()}. Recovered via Mitigation: ₹{createdOrder.recoveredRevenueInr.toLocaleString()}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Ferry Routing & Repositioning Mandate
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Coach Number</label>
                  <input
                    type="text"
                    value={busVehicle}
                    onChange={(e) => setBusVehicle(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Assigned Ferry Captain</label>
                  <input
                    type="text"
                    value={driver}
                    onChange={(e) => setDriver(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Origin Base Depot</label>
                <input
                  type="text"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Destination Target Depot</label>
                <input
                  type="text"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Empty Running Distance (KM)</label>
                  <input
                    type="number"
                    value={distanceKm}
                    onChange={(e) => setDistanceKm(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-bold font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Reason for Ferry</label>
                  <select
                    value={reason}
                    onChange={(e) => setReason(e.target.value as any)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  >
                    <option value="PEAK_WEEKEND_OUTFLOW_BALANCING">Peak Weekend Outflow Balancing</option>
                    <option value="DEPOT_MAJOR_WORKSHOP_OVERHAUL">Depot Major Workshop Overhaul</option>
                    <option value="SURPRISE_FESTIVAL_SPECIAL_STANDBY">Festival Special Corridor Standby</option>
                    <option value="POST_CHARTER_RETURN_FERRY">Post-Charter Empty Ferry Return</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Cost Mitigation & Revenue Recovery
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Mitigation Strategy</label>
                <select
                  value={mitigation}
                  onChange={(e) => setMitigation(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="PUBLISH_SPLIT_FARE_DISCOUNT_SEATS">Publish 60% Off Flash Split-Fare Tickets</option>
                  <option value="LOAD_COMMERCIAL_FREIGHT_PARCELS">Load Express Commercial Freight Parcels</option>
                  <option value="COACH_CONVOY_PLATOONING_FUEL_SAVE">Platoon Convoy Behind Preceding Coach</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Recovered Revenue (INR)</label>
                <input
                  type="number"
                  value={recoveredRev}
                  onChange={(e) => setRecoveredRev(Number(e.target.value))}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-emerald-400 font-bold"
                />
              </div>

              <div className="p-4 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-2">
                <div className="flex justify-between text-charcoal-400">
                  <span>Fuel Required ({econ.fuelLitres} L @ ₹98/L):</span>
                  <span className="text-ivory-100">₹{econ.fuelCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Estimated Tolls:</span>
                  <span className="text-ivory-100">₹{econ.tolls.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-red-400 font-bold">
                  <span>Gross Empty Run Cost:</span>
                  <span>₹{econ.grossCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-emerald-400 font-bold">
                  <span>Mitigation Revenue Offset:</span>
                  <span>-₹{recoveredRev.toLocaleString()}</span>
                </div>
                <div className="pt-2 border-t border-charcoal-800 flex justify-between text-sm font-bold">
                  <span>Net Unrecovered Loss:</span>
                  <span className={econ.netLoss === 0 ? 'text-emerald-400' : 'text-amber-400'}>
                    ₹{econ.netLoss.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
              >
                <Navigation className="w-4 h-4 text-gold-400" />
                <span>Authorize & Dispatch Deadhead Ferry Order</span>
              </button>
            </div>
          </div>
        </form>
      )}

    </div>
  );
};
