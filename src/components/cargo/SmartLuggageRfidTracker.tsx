import React, { useState } from 'react';
import {
  SmartRfidBaggageTag,
  CourierRedeliveryDispatch,
  LuggageSecurityStatus,
  BagHoldBaySection,
} from '../../types/smartLuggage';
import {
  INITIAL_SMART_BAG_TAGS,
  INITIAL_COURIER_DISPATCHES,
  SmartLuggageService,
} from '../../services/smartLuggageService';
import {
  Luggage,
  ShieldCheck,
  Truck,
  Search,
  Plus,
  QrCode,
  CheckCircle2,
  AlertTriangle,
  Scale,
  Send,
  Package,
  Layers,
  Lock,
} from 'lucide-react';

export const SmartLuggageRfidTracker: React.FC = () => {
  const [bagTags, setBagTags] = useState<SmartRfidBaggageTag[]>(INITIAL_SMART_BAG_TAGS);
  const [courierDispatches, setCourierDispatches] = useState<CourierRedeliveryDispatch[]>(INITIAL_COURIER_DISPATCHES);
  const [activeTab, setActiveTab] = useState<'hold_radar' | 'tagging' | 'courier'>('hold_radar');
  const [searchQuery, setSearchQuery] = useState('');

  // Tagging Form State
  const [pnrNumber, setPnrNumber] = useState('GM-PNR-88199');
  const [passengerName, setPassengerName] = useState('Dr. V. Raghavendra');
  const [passengerPhone, setPassengerPhone] = useState('+91 98480 33445');
  const [seatBerth, setSeatBerth] = useState('L-06');
  const [weightKg, setWeightKg] = useState(24.0);
  const [holdSection, setHoldSection] = useState<BagHoldBaySection>('LOWER_FRONT_LEFT');
  const [isFragile, setIsFragile] = useState(false);
  const [createdTag, setCreatedTag] = useState<SmartRfidBaggageTag | null>(null);

  const costCalc = SmartLuggageService.calculateLuggageCost(Number(weightKg));

  const handleCreateBagTag = (e: React.FormEvent) => {
    e.preventDefault();
    const tagCode = `GM-BAG-2026-08${Math.floor(10 + Math.random() * 90)}`;
    const rfidCode = `EPC-96-GEN2-E200-${Math.floor(1000 + Math.random() * 9000)}`;
    const sealCode = `SEAL-RED-${Math.floor(10000 + Math.random() * 90000)}`;

    const newTag: SmartRfidBaggageTag = {
      bagTagBarcode: tagCode,
      rfidChipUid: rfidCode,
      pnrNumber,
      passengerName,
      passengerPhone,
      seatBerthNumber: seatBerth,
      weightKg: Number(weightKg),
      excessWeightSurchargeInr: costCalc.excessSurchargeInr,
      allocatedHoldSection: holdSection,
      tamperSealNumber: sealCode,
      isFragileCargo: isFragile,
      securityStatus: 'LOADED_IN_BELLY_HOLD',
      scannedAtBoardingTerminal: 'Hyderabad MGBS Bay-04',
      registeredTimestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
    };

    setBagTags([newTag, ...bagTags]);
    setCreatedTag(newTag);
  };

  const handleClaimBag = (barcode: string) => {
    setBagTags(
      bagTags.map((b) =>
        b.bagTagBarcode === barcode
          ? {
              ...b,
              securityStatus: 'UNLOADED_TERMINAL_BAGGAGE_CLAIM',
              claimedAtArrivalTerminal: 'Vijayawada PNBS Platform-02 (Passenger Verified Handover)',
            }
          : b
      )
    );
  };

  const filteredTags = bagTags.filter((b) => {
    const q = searchQuery.toLowerCase();
    return (
      b.bagTagBarcode.toLowerCase().includes(q) ||
      b.pnrNumber.toLowerCase().includes(q) ||
      b.passengerName.toLowerCase().includes(q) ||
      b.tamperSealNumber.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Luggage className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Smart RFID Luggage Weighbridge & Belly Hold Security Seal Registry
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            HF RFID Gen-2 tracking, tamper-evident security cable seals, excess weight surcharges & courier doorstep redelivery
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('hold_radar'); setCreatedTag(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'hold_radar'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Baggage Hold Manifest ({bagTags.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('tagging'); setCreatedTag(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'tagging'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Weighbridge & Tag Bag</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('courier'); setCreatedTag(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'courier'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Truck className="w-3.5 h-3.5" />
            <span>Courier Doorstep Redelivery</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Baggage Hold Manifest */}
      {activeTab === 'hold_radar' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Bag Barcode, PNR, Passenger, Tamper Seal..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
            {filteredTags.map((tag) => (
              <div
                key={tag.bagTagBarcode}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{tag.bagTagBarcode}</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">{tag.passengerName}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      PNR: <strong className="text-ivory-200">{tag.pnrNumber}</strong> &bull; Berth: {tag.seatBerthNumber}
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    tag.securityStatus === 'LOADED_IN_BELLY_HOLD'
                      ? 'bg-blue-950 text-blue-400 border border-blue-800'
                      : tag.securityStatus === 'UNLOADED_TERMINAL_BAGGAGE_CLAIM'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : 'bg-amber-950 text-amber-400 border border-amber-800'
                  }`}>
                    {tag.securityStatus.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-[11px] space-y-1">
                  <div className="flex justify-between text-charcoal-400">
                    <span>Weighed Scale:</span>
                    <strong className="text-ivory-100">{tag.weightKg} KG {tag.excessWeightSurchargeInr > 0 ? `(+₹${tag.excessWeightSurchargeInr} excess)` : '(Complimentary)'}</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Belly Hold Bay:</span>
                    <strong className="text-gold-400">{tag.allocatedHoldSection.replace(/_/g, ' ')}</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Tamper Cable Seal:</span>
                    <span className="text-emerald-400 font-bold">{tag.tamperSealNumber}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>RFID Gen-2 UID:</span>
                    <span className="text-charcoal-400 text-[10px]">{tag.rfidChipUid}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Special Handling:</span>
                    <span className={tag.isFragileCargo ? 'text-amber-400 font-bold' : 'text-charcoal-500'}>
                      {tag.isFragileCargo ? 'FRAGILE HANDLE WITH CARE' : 'STANDARD CARGO'}
                    </span>
                  </div>
                </div>

                {tag.securityStatus === 'LOADED_IN_BELLY_HOLD' && (
                  <div className="pt-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleClaimBag(tag.bagTagBarcode)}
                      className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Scan & Handover to Passenger</span>
                    </button>
                  </div>
                )}

                {tag.claimedAtArrivalTerminal && (
                  <div className="text-[10px] text-emerald-400 pt-1">
                    &bull; {tag.claimedAtArrivalTerminal}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Weighbridge & Tagging Form */}
      {activeTab === 'tagging' && (
        <form onSubmit={handleCreateBagTag} className="space-y-6">
          {createdTag && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>BAG TAG & RFID ISSUED: {createdTag.bagTagBarcode}</span>
              </div>
              <p>
                Bag allocated to {createdTag.allocatedHoldSection} under Tamper Seal {createdTag.tamperSealNumber}. Weight: {createdTag.weightKg} KG. Excess Fee: ₹{createdTag.excessWeightSurchargeInr}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Passenger & Booking Details
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">PNR Number</label>
                  <input
                    type="text"
                    value={pnrNumber}
                    onChange={(e) => setPnrNumber(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Berth / Seat</label>
                  <input
                    type="text"
                    value={seatBerth}
                    onChange={(e) => setSeatBerth(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Passenger Name</label>
                <input
                  type="text"
                  value={passengerName}
                  onChange={(e) => setPassengerName(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Mobile Contact</label>
                <input
                  type="text"
                  value={passengerPhone}
                  onChange={(e) => setPassengerPhone(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div className="flex items-center space-x-2 pt-1">
                <input
                  type="checkbox"
                  id="fragileCheck"
                  checked={isFragile}
                  onChange={(e) => setIsFragile(e.target.checked)}
                  className="rounded bg-charcoal-900 border-charcoal-700 text-gold-500 focus:ring-0"
                />
                <label htmlFor="fragileCheck" className="text-xs text-ivory-200">
                  Affix Neon Amber Fragile Cargo Sticker (Electronics / Glassware)
                </label>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Weighbridge Measurement & Belly Bay Assignment
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Scale Weight (KG)</label>
                  <input
                    type="number"
                    step={0.5}
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-emerald-400 font-bold font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Hold Bay Section</label>
                  <select
                    value={holdSection}
                    onChange={(e) => setHoldSection(e.target.value as any)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  >
                    <option value="LOWER_FRONT_LEFT">Lower Front Left Bay</option>
                    <option value="LOWER_FRONT_RIGHT">Lower Front Right Bay</option>
                    <option value="LOWER_REAR_BAY">Lower Rear Central Bay</option>
                    <option value="CABIN_OVERHEAD_RACK">Cabin Overhead Rack</option>
                  </select>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1.5">
                <div className="flex justify-between text-charcoal-400">
                  <span>Free Passenger Allowance:</span>
                  <span className="text-ivory-100">15.0 KG</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Excess Weight:</span>
                  <strong className={costCalc.excessWeightKg > 0 ? 'text-amber-400' : 'text-emerald-400'}>
                    {costCalc.excessWeightKg} KG
                  </strong>
                </div>
                <div className="pt-2 border-t border-charcoal-800 flex justify-between text-emerald-400 font-bold">
                  <span>Excess Baggage Surcharge (₹50/kg):</span>
                  <span className="text-base">₹{costCalc.excessSurchargeInr.toLocaleString()}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
              >
                <QrCode className="w-4 h-4 text-gold-400" />
                <span>Print Thermal Tag & Issue Tamper Cable Seal</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* VIEW 3: Courier Doorstep Redelivery */}
      {activeTab === 'courier' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {courierDispatches.map((cd) => (
              <div
                key={cd.dispatchId}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{cd.airwayBillNumber}</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">{cd.passengerName}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      Courier: <strong className="text-ivory-200">{cd.courierPartner.replace(/_/g, ' ')}</strong>
                    </div>
                  </div>

                  <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-blue-950 text-blue-400 border border-blue-800">
                    {cd.dispatchStatus.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-[11px] space-y-1">
                  <div className="text-charcoal-400">
                    <span>Doorstep Address:</span>
                    <div className="text-ivory-100 font-sans mt-0.5">{cd.deliveryStreetAddress}, {cd.destinationCity} - {cd.pinCode}</div>
                  </div>
                  <div className="flex justify-between text-charcoal-400 pt-1">
                    <span>Consignment Weight:</span>
                    <span className="text-ivory-100">{cd.consignmentWeightKg} KG</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Courier Air Freight Fee:</span>
                    <span className="text-emerald-400 font-bold">₹{cd.deliveryFeeInr} (Paid)</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Estimated Arrival:</span>
                    <strong className="text-gold-400">{cd.estimatedDeliveryDate}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
