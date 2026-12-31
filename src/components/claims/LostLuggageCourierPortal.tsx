import React, { useState } from 'react';
import {
  LostLuggageCourierDispatch,
  CourierPartnerAgency,
  LostCourierDeliveryStatus,
} from '../../types/lostLuggageCourier';
import {
  INITIAL_COURIER_DISPATCHES,
  LostLuggageCourierService,
} from '../../services/lostLuggageCourierService';
import {
  PackageCheck,
  Truck,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Search,
  MapPin,
  FileText,
  DollarSign,
  UserCheck,
} from 'lucide-react';

export const LostLuggageCourierPortal: React.FC = () => {
  const [dispatches, setDispatches] = useState<LostLuggageCourierDispatch[]>(INITIAL_COURIER_DISPATCHES);
  const [activeTab, setActiveTab] = useState<'dispatches' | 'new_dispatch'>('dispatches');
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [vaultTag, setVaultTag] = useState('LF-2026-055');
  const [itemDesc, setItemDesc] = useState('Apple iPad Pro 11" in blue magnetic folio cover');
  const [tripCode, setTripCode] = useState('HYD-VJA-EXP-03');
  const [passenger, setPassenger] = useState('K. Venkatramana');
  const [phone, setPhone] = useState('+91 98480 77124');
  const [address, setAddress] = useState('Plot 21, Road No 10, Jubilee Hills, Hyderabad - 500033');
  const [courier, setCourier] = useState<CourierPartnerAgency>('BLUE_DART_EXPRESS');
  const [weight, setWeight] = useState(1.2);
  const [declaredVal, setDeclaredVal] = useState(65000);
  const [createdDispatch, setCreatedDispatch] = useState<LostLuggageCourierDispatch | null>(null);

  const shippingCost = LostLuggageCourierService.calculateShipping(Number(weight), Number(declaredVal));

  const handleCreateDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    const docNum = `LUG-DISP-2026-08${Math.floor(20 + Math.random() * 80)}`;
    const awb = `BD-88120${Math.floor(1000 + Math.random() * 9000)}-IN`;
    const today = new Date().toISOString().substring(0, 10);
    const estDeliv = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().substring(0, 10);

    const newDisp: LostLuggageCourierDispatch = {
      dispatchDocketNumber: docNum,
      foundItemVaultTagId: vaultTag,
      itemDescription: itemDesc,
      recoveredTripCode: tripCode,
      ownerPassengerName: passenger,
      ownerContactPhone: phone,
      recipientShippingAddress: address,
      courierAgency: courier,
      courierAirwayBillAwb: awb,
      weightKg: Number(weight),
      courierShippingChargeInr: shippingCost,
      transitInsuranceDeclaredValueInr: Number(declaredVal),
      aadhaarOtpVerificationTimestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
      status: 'PICKED_UP_BY_COURIER',
      dispatchVaultOfficerName: 'P. Subba Rao (Vault In-Charge)',
      dispatchedDate: today,
      estimatedDeliveryDate: estDeliv,
    };

    setDispatches([newDisp, ...dispatches]);
    setCreatedDispatch(newDisp);
  };

  const filteredDispatches = dispatches.filter((d) => {
    const q = searchQuery.toLowerCase();
    return (
      d.dispatchDocketNumber.toLowerCase().includes(q) ||
      d.foundItemVaultTagId.toLowerCase().includes(q) ||
      d.ownerPassengerName.toLowerCase().includes(q) ||
      d.courierAirwayBillAwb.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <PackageCheck className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Passenger Lost Luggage Courier Delivery Tracking & Doorstep Vault Dispatch
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Reclaimed vault belongings doorstep dispatch, Blue Dart/DTDC airway bill tracking & Aadhaar OTP ownership verification
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('dispatches'); setCreatedDispatch(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'dispatches'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Courier Shipments ({dispatches.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_dispatch'); setCreatedDispatch(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_dispatch'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Dispatch Item from Vault</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Dispatches Registry */}
      {activeTab === 'dispatches' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Dispatch Docket #, Vault Tag, Passenger Name, AWB..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            {filteredDispatches.map((disp) => (
              <div
                key={disp.dispatchDocketNumber}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{disp.dispatchDocketNumber}</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">{disp.ownerPassengerName}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      Phone: <strong className="text-ivory-200">{disp.ownerContactPhone}</strong> &bull; Vault Tag: {disp.foundItemVaultTagId}
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    disp.status === 'SAFELY_DELIVERED_TO_OWNER'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : 'bg-blue-950 text-blue-400 border border-blue-800 animate-pulse'
                  }`}>
                    {disp.status.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1.5 text-[11px]">
                  <p className="text-charcoal-200 font-sans font-semibold">
                    {disp.itemDescription}
                  </p>
                  <div className="flex justify-between text-charcoal-400 pt-1 border-t border-charcoal-850">
                    <span>Courier & Airway Bill:</span>
                    <strong className="text-gold-400">{disp.courierAgency.replace(/_/g, ' ')} ({disp.courierAirwayBillAwb})</strong>
                  </div>
                  <div className="text-charcoal-400">
                    <span>Doorstep Address:</span>
                    <div className="text-ivory-200 font-sans mt-0.5">{disp.recipientShippingAddress}</div>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Package Weight & Insured Value:</span>
                    <span className="text-ivory-200">{disp.weightKg} kg (Insured for ₹{disp.transitInsuranceDeclaredValueInr.toLocaleString()})</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400 pt-1 border-t border-charcoal-850 font-bold">
                    <span>Shipping Charges Paid:</span>
                    <span className="text-emerald-400">₹{disp.courierShippingChargeInr}</span>
                  </div>
                </div>

                <div className="text-[10px] text-charcoal-500 pt-1 flex justify-between">
                  <span>Aadhaar OTP Verified: {disp.aadhaarOtpVerificationTimestamp}</span>
                  <span>Est. Delivery: {disp.estimatedDeliveryDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Dispatch from Vault Form */}
      {activeTab === 'new_dispatch' && (
        <form onSubmit={handleCreateDispatch} className="space-y-6">
          {createdDispatch && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>COURIER SHIPMENT BOOKED: {createdDispatch.dispatchDocketNumber}</span>
              </div>
              <p>
                Belonging dispatched to {createdDispatch.ownerPassengerName}. Airway Bill: {createdDispatch.courierAirwayBillAwb}. Total Shipping & Insurance: ₹{createdDispatch.courierShippingChargeInr}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Recovered Vault Belonging Details
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Vault Inventory Tag #</label>
                  <input
                    type="text"
                    value={vaultTag}
                    onChange={(e) => setVaultTag(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Recovered Trip Code</label>
                  <input
                    type="text"
                    value={tripCode}
                    onChange={(e) => setTripCode(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Item Description</label>
                <textarea
                  rows={2}
                  value={itemDesc}
                  onChange={(e) => setItemDesc(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 font-sans"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Verified Passenger Name</label>
                  <input
                    type="text"
                    value={passenger}
                    onChange={(e) => setPassenger(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Recipient Destination Address</label>
                <textarea
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 font-sans"
                />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Logistics Carrier & Transit Insurance
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Express Courier Carrier</label>
                <select
                  value={courier}
                  onChange={(e) => setCourier(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="BLUE_DART_EXPRESS">Blue Dart Express (Apex Priority)</option>
                  <option value="DTDC_AIR_CARGO">DTDC Air Cargo</option>
                  <option value="DELHIVERY_SURFACE">Delhivery Surface Express</option>
                  <option value="SPEED_POST_INDIA">Speed Post India</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Dead Weight (Kg)</label>
                  <input
                    type="number"
                    step={0.1}
                    value={weight}
                    onChange={(e) => setWeight(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Insured Value (INR)</label>
                  <input
                    type="number"
                    value={declaredVal}
                    onChange={(e) => setDeclaredVal(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-bold"
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-charcoal-900 border border-charcoal-800 flex justify-between items-center">
                <span className="text-charcoal-400">Total Shipping & Transit Cover:</span>
                <strong className="text-emerald-400 text-base">₹{shippingCost}</strong>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
              >
                <Truck className="w-4 h-4 text-gold-400" />
                <span>Verify Aadhaar OTP & Generate Airway Bill</span>
              </button>
            </div>
          </div>
        </form>
      )}

    </div>
  );
};
