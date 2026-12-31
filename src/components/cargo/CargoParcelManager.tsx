import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { CargoConsignment, CargoConsignmentType } from '../../types/cargo';
import { CargoFreightService } from '../../services/cargoService';
import { 
  Package, 
  Truck, 
  Search, 
  Plus, 
  Printer, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  ShieldCheck, 
  ArrowRight,
  Receipt,
  FileText,
  KeyRound
} from 'lucide-react';

const INITIAL_CONSIGNMENTS: CargoConsignment[] = [
  {
    id: 'cg-1',
    lrNumber: 'LR-HYD-VJA-84920',
    bookingDate: '2026-09-02T16:30:00Z',
    originDepot: 'MGBS Hyderabad Cargo Hub Bay 4',
    destinationDepot: 'PNBS Vijayawada Cargo Office',
    assignedTripId: 'trip-hyd-vja-1',
    assignedTripCode: 'TRIP-HYD-VJA-001',
    assignedBusNumber: 'TS 09 UA 7788',
    consignor: {
      name: 'Sri Krishna Pharma Distributors',
      phone: '+91 98480 11223',
      gstin: '36AAACK1234F1Z8',
      address: 'Plot 44, IDA Uppal',
      city: 'Hyderabad',
    },
    consignee: {
      name: 'Apollo Pharmacy Central Store',
      phone: '+91 94401 88990',
      address: 'Besant Road, Governorpet',
      city: 'Vijayawada',
    },
    consignmentType: 'commercial_carton',
    description: 'Temperature sensitive medical supplies and diagnostic reagents',
    numberOfPackages: 4,
    actualWeightKg: 48,
    lengthCm: 60,
    widthCm: 50,
    heightCm: 45,
    volumetricWeightKg: 27,
    chargeableWeightKg: 48,
    declaredValueInr: 65000,
    freightRatePerKg: 18,
    basicFreightInr: 864,
    doorDeliveryFeeInr: 120,
    handlingChargesInr: 50,
    cargoGstInr: 186,
    totalFreightPayableInr: 1220,
    paymentMode: 'paid_at_booking',
    paymentStatus: 'paid',
    status: 'in_transit_corridor',
    deliveryOtp: '748291',
    loadedAt: '2026-09-02T22:15:00Z',
    handlingInstructions: 'Store in cool ventilated section of belly hold. Do not stack over 3 high.',
  },
  {
    id: 'cg-2',
    lrNumber: 'LR-HYD-VJA-84921',
    bookingDate: '2026-09-03T09:10:00Z',
    originDepot: 'MGBS Hyderabad Cargo Hub Bay 4',
    destinationDepot: 'PNBS Vijayawada Cargo Office',
    consignor: {
      name: 'Pochampally Handloom Weavers Society',
      phone: '+91 98492 44332',
      address: 'Sultan Bazar',
      city: 'Hyderabad',
    },
    consignee: {
      name: 'Kothapeta Silk Emporium',
      phone: '+91 99887 76655',
      address: 'One Town Commercial Street',
      city: 'Vijayawada',
    },
    consignmentType: 'textiles_garments',
    description: 'Silk sarees in weatherproof sealed bundles',
    numberOfPackages: 2,
    actualWeightKg: 22,
    lengthCm: 50,
    widthCm: 40,
    heightCm: 30,
    volumetricWeightKg: 12,
    chargeableWeightKg: 22,
    declaredValueInr: 45000,
    freightRatePerKg: 18,
    basicFreightInr: 396,
    doorDeliveryFeeInr: 0,
    handlingChargesInr: 50,
    cargoGstInr: 80,
    totalFreightPayableInr: 526,
    paymentMode: 'to_pay_at_delivery',
    paymentStatus: 'pending',
    status: 'ready_for_consignee_pickup',
    deliveryOtp: '391024',
    handlingInstructions: 'Keep completely dry.',
  },
];

export const CargoParcelManager: React.FC = () => {
  const { trips } = useStore();
  const [consignments, setConsignments] = useState<CargoConsignment[]>(INITIAL_CONSIGNMENTS);
  const [activeTab, setActiveTab] = useState<'tracking' | 'book_parcel' | 'manifest'>('tracking');
  const [searchQuery, setSearchQuery] = useState('');

  // Booking Form State
  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [senderGstin, setSenderGstin] = useState('');
  const [receiverName, setReceiverName] = useState('');
  const [receiverPhone, setReceiverPhone] = useState('');
  const [receiverAddress, setReceiverAddress] = useState('');
  const [consignmentType, setConsignmentType] = useState<CargoConsignmentType>('commercial_carton');
  const [description, setDescription] = useState('');
  const [weightKg, setWeightKg] = useState(15);
  const [lenCm, setLenCm] = useState(40);
  const [widCm, setWidCm] = useState(30);
  const [hgtCm, setHgtCm] = useState(25);
  const [declaredVal, setDeclaredVal] = useState(10000);
  const [doorDelivery, setDoorDelivery] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState<CargoConsignment | null>(null);

  // OTP Handover State
  const [handoverConsignment, setHandoverConsignment] = useState<CargoConsignment | null>(null);
  const [enteredOtp, setEnteredOtp] = useState('');
  const [idType, setIdType] = useState('Aadhaar Card');
  const [idNumber, setIdNumber] = useState('');
  const [otpError, setOtpError] = useState<string | null>(null);

  // Live Freight Quote
  const quote = CargoFreightService.calculateFreightQuote({
    actualWeightKg: Number(weightKg) || 1,
    lengthCm: Number(lenCm) || 10,
    widthCm: Number(widCm) || 10,
    heightCm: Number(hgtCm) || 10,
    consignmentType,
    declaredValueInr: Number(declaredVal) || 1000,
    requiresDoorDelivery: doorDelivery,
  });

  const handleCreateConsignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName || !senderPhone || !receiverName || !receiverPhone || !description) return;

    const newLrNumber = `LR-HYD-VJA-${Math.floor(10000 + Math.random() * 90000)}`;
    const newOtp = CargoFreightService.generateDeliveryOtp();

    const created: CargoConsignment = {
      id: `cg-${Date.now()}`,
      lrNumber: newLrNumber,
      bookingDate: new Date().toISOString(),
      originDepot: 'MGBS Hyderabad Cargo Hub Bay 4',
      destinationDepot: 'PNBS Vijayawada Cargo Office',
      assignedTripId: trips[0]?.id,
      assignedTripCode: trips[0]?.tripCode,
      assignedBusNumber: trips[0]?.busNumber,
      consignor: {
        name: senderName,
        phone: senderPhone,
        gstin: senderGstin || undefined,
        address: 'Secunderabad Commercial Zone',
        city: 'Hyderabad',
      },
      consignee: {
        name: receiverName,
        phone: receiverPhone,
        address: receiverAddress,
        city: 'Vijayawada',
      },
      consignmentType,
      description,
      numberOfPackages: 1,
      actualWeightKg: Number(weightKg),
      lengthCm: Number(lenCm),
      widthCm: Number(widCm),
      heightCm: Number(hgtCm),
      volumetricWeightKg: quote.volumetricWeightKg,
      chargeableWeightKg: quote.chargeableWeightKg,
      declaredValueInr: Number(declaredVal),
      freightRatePerKg: quote.ratePerKg,
      basicFreightInr: quote.basicFreightInr,
      doorDeliveryFeeInr: quote.doorDeliveryFeeInr,
      handlingChargesInr: quote.handlingChargesInr,
      cargoGstInr: quote.cargoGstInr,
      totalFreightPayableInr: quote.totalFreightPayableInr,
      paymentMode: 'paid_at_booking',
      paymentStatus: 'paid',
      status: 'manifested',
      deliveryOtp: newOtp,
    };

    setConsignments([created, ...consignments]);
    setBookingSuccess(created);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!handoverConsignment) return;

    const res = CargoFreightService.verifyAndDeliver(
      handoverConsignment,
      enteredOtp,
      idType,
      idNumber
    );

    if (res.success && res.updatedConsignment) {
      setConsignments(
        consignments.map((c) => (c.id === res.updatedConsignment!.id ? res.updatedConsignment! : c))
      );
      setHandoverConsignment(null);
      setEnteredOtp('');
      setIdNumber('');
      setOtpError(null);
    } else {
      setOtpError(res.error || 'OTP verification failed.');
    }
  };

  const filtered = consignments.filter((c) => {
    const q = searchQuery.toLowerCase();
    return (
      c.lrNumber.toLowerCase().includes(q) ||
      c.consignor.name.toLowerCase().includes(q) ||
      c.consignee.name.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-5 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Package className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              GatiMarg Cargo, Freight & Interstate Luggage Hold Logistics
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Commercial parcel waybills (LR), belly hold weight distribution & OTP-secured consignee release
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('tracking'); setBookingSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'tracking'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Waybill Register ({consignments.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('book_parcel'); setBookingSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'book_parcel'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Book New Parcel</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('manifest'); setBookingSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'manifest'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Belly Hold Manifest
          </button>
        </div>
      </div>

      {/* TAB 1: Tracking & Waybill Register */}
      {activeTab === 'tracking' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search LR Number (e.g. LR-HYD-VJA), Consignor, Consignee..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="space-y-3">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-charcoal-850 pb-2.5">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-bold text-gold-400 font-mono">{item.lrNumber}</span>
                    <span className="text-xs text-charcoal-300 font-sans font-semibold">
                      {item.originDepot.split(' ')[0]} → {item.destinationDepot.split(' ')[0]}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                      item.status === 'delivered_successfully'
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                        : item.status === 'in_transit_corridor'
                        ? 'bg-amber-950 text-amber-400 border border-amber-800'
                        : 'bg-charcoal-900 text-charcoal-300'
                    }`}>
                      {item.status.replace(/_/g, ' ')}
                    </span>
                  </div>

                  <div className="text-right font-mono text-xs">
                    <span className="text-gold-400 font-bold">₹{item.totalFreightPayableInr}</span>{' '}
                    <span className="text-charcoal-400 font-sans">({item.paymentMode.replace(/_/g, ' ')})</span>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-mono text-charcoal-400 block">Sender / Consignor:</span>
                    <div className="font-bold text-ivory-100">{item.consignor.name}</div>
                    <div className="text-charcoal-400 font-mono text-[11px]">{item.consignor.phone}</div>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-mono text-charcoal-400 block">Recipient / Consignee:</span>
                    <div className="font-bold text-ivory-100">{item.consignee.name}</div>
                    <div className="text-charcoal-400 font-mono text-[11px]">{item.consignee.phone}</div>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-mono text-charcoal-400 block">Hold Loading & Weight:</span>
                    <div className="font-mono text-ivory-100">
                      {item.actualWeightKg} kg (Chargeable: {item.chargeableWeightKg} kg)
                    </div>
                    <div className="text-[10px] text-charcoal-400 font-mono">
                      Bus: {item.assignedBusNumber || 'In Depot Staging'}
                    </div>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="flex items-center justify-between pt-2 border-t border-charcoal-850 text-xs">
                  <div className="text-charcoal-400 font-mono text-[11px]">
                    Type: <strong className="text-ivory-200">{item.consignmentType.replace('_', ' ')}</strong> &bull; Packages: {item.numberOfPackages}
                  </div>

                  <div className="flex items-center space-x-2">
                    {item.status === 'ready_for_consignee_pickup' && (
                      <button
                        type="button"
                        onClick={() => { setHandoverConsignment(item); setOtpError(null); }}
                        className="px-3 py-1 rounded-lg bg-emerald-950 border border-emerald-700 text-emerald-300 hover:bg-emerald-900 font-bold text-xs flex items-center space-x-1"
                      >
                        <KeyRound className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Verify Delivery OTP</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => alert(`Printing Waybill ${item.lrNumber}\nSender: ${item.consignor.name}\nRecipient: ${item.consignee.name}\nFreight: ₹${item.totalFreightPayableInr}`)}
                      className="px-3 py-1 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 text-ivory-100 font-semibold border border-charcoal-700 flex items-center space-x-1"
                    >
                      <Printer className="w-3.5 h-3.5 text-gold-400" />
                      <span>Print LR</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: Book New Parcel */}
      {activeTab === 'book_parcel' && (
        <form onSubmit={handleCreateConsignment} className="space-y-4">
          {bookingSuccess && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>WAYBILL REGISTERED: {bookingSuccess.lrNumber}</span>
              </div>
              <p>
                Consignment booked and scheduled for belly hold loading. Secure Delivery Verification OTP has been dispatched to consignee: <strong>{bookingSuccess.deliveryOtp}</strong>.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Sender Column */}
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Consignor / Sender Information
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Company or Sender Full Name</label>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  required
                  placeholder="e.g. Hyderabad Auto Spares Corp"
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Sender Mobile (+91)</label>
                  <input
                    type="text"
                    value={senderPhone}
                    onChange={(e) => setSenderPhone(e.target.value)}
                    required
                    placeholder="98480 12345"
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono focus:outline-none focus:border-gold-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Sender GSTIN (Optional)</label>
                  <input
                    type="text"
                    value={senderGstin}
                    onChange={(e) => setSenderGstin(e.target.value)}
                    placeholder="36AAAAA0000A1Z5"
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono focus:outline-none focus:border-gold-500 uppercase"
                  />
                </div>
              </div>
            </div>

            {/* Recipient Column */}
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Consignee / Recipient Information
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Recipient Name / Business</label>
                <input
                  type="text"
                  value={receiverName}
                  onChange={(e) => setReceiverName(e.target.value)}
                  required
                  placeholder="e.g. Vijayawada Motors Service"
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Recipient Mobile (+91)</label>
                <input
                  type="text"
                  value={receiverPhone}
                  onChange={(e) => setReceiverPhone(e.target.value)}
                  required
                  placeholder="94401 54321"
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Destination Address in Vijayawada</label>
                <input
                  type="text"
                  value={receiverAddress}
                  onChange={(e) => setReceiverAddress(e.target.value)}
                  required
                  placeholder="e.g. Autonagar Gate 3, Vijayawada"
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                />
              </div>
            </div>

          </div>

          {/* Consignment Dimensions & Pricing Engine */}
          <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
            <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
              Package Parameters & Automatic Volumetric Calculation
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div>
                <label className="block text-[10px] text-charcoal-400 mb-1">Actual Weight (kg)</label>
                <input
                  type="number"
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  min={1}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] text-charcoal-400 mb-1">Length (cm)</label>
                <input
                  type="number"
                  value={lenCm}
                  onChange={(e) => setLenCm(Number(e.target.value))}
                  min={10}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] text-charcoal-400 mb-1">Width (cm)</label>
                <input
                  type="number"
                  value={widCm}
                  onChange={(e) => setWidCm(Number(e.target.value))}
                  min={10}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] text-charcoal-400 mb-1">Height (cm)</label>
                <input
                  type="number"
                  value={hgtCm}
                  onChange={(e) => setHgtCm(Number(e.target.value))}
                  min={10}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] text-charcoal-400 mb-1">Declared Value (₹)</label>
                <input
                  type="number"
                  value={declaredVal}
                  onChange={(e) => setDeclaredVal(Number(e.target.value))}
                  min={500}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Consignment Category</label>
                <select
                  value={consignmentType}
                  onChange={(e) => setConsignmentType(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                >
                  <option value="commercial_carton">Commercial Merchandise Carton (₹18/kg)</option>
                  <option value="electronics_fragile">Fragile Electronics & Optical Instruments (₹28/kg)</option>
                  <option value="textiles_garments">Textiles & Garment Bundles (₹18/kg)</option>
                  <option value="auto_spare_parts">Automotive Spares & Engine Assemblies (₹22/kg)</option>
                  <option value="perishable_agri">Perishable Agricultural Freight (₹24/kg)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Description of Contents</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  placeholder="e.g. Brake calipers and hydraulic clutch cylinders"
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                />
              </div>
            </div>

            {/* Freight Quote Strip */}
            <div className="p-3.5 rounded-xl bg-charcoal-900 border border-charcoal-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
              <div>
                Volumetric Weight: <strong className="text-gold-400">{quote.volumetricWeightKg} kg</strong> (Chargeable: <strong className="text-ivory-100">{quote.chargeableWeightKg} kg</strong>)
              </div>

              <div className="flex items-center space-x-3">
                <span className="text-charcoal-400">Basic Freight: ₹{quote.basicFreightInr}</span>
                <span className="text-charcoal-400">+ GST 18%: ₹{quote.cargoGstInr}</span>
                <span className="text-base font-bold text-emerald-400 font-mono">
                  Total: ₹{quote.totalFreightPayableInr}
                </span>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-2"
            >
              <Receipt className="w-4 h-4 text-gold-400" />
              <span>Issue Waybill (LR) & Generate Consignee OTP</span>
            </button>
          </div>
        </form>
      )}

      {/* TAB 3: Belly Hold Manifest */}
      {activeTab === 'manifest' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-ivory-100">
                  Bus Belly Luggage Hold Manifest — TS 09 UA 7788
                </h3>
                <div className="text-xs text-charcoal-400 font-mono">
                  Trip: TRIP-HYD-VJA-001 &bull; Route: Hyderabad → Vijayawada
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 text-xs font-mono font-bold">
                Capacity: 70 / 850 kg (8.2% Utilized)
              </span>
            </div>

            <div className="w-full bg-charcoal-800 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-emerald-500 to-gold-400 h-full rounded-full"
                style={{ width: '8.2%' }}
              />
            </div>

            <div className="overflow-x-auto rounded-lg border border-charcoal-800 text-xs font-mono">
              <table className="min-w-full divide-y divide-charcoal-800">
                <thead className="bg-charcoal-900 text-charcoal-400 uppercase text-[10px]">
                  <tr>
                    <th className="p-2.5 text-left">LR Number</th>
                    <th className="p-2.5 text-left">Consignee</th>
                    <th className="p-2.5 text-left">Category</th>
                    <th className="p-2.5 text-right">Weight (kg)</th>
                    <th className="p-2.5 text-right">Freight (₹)</th>
                    <th className="p-2.5 text-center">Security Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal-800 bg-charcoal-950">
                  {consignments.map((c) => (
                    <tr key={c.id}>
                      <td className="p-2.5 text-gold-400 font-bold">{c.lrNumber}</td>
                      <td className="p-2.5 text-ivory-100 font-sans">{c.consignee.name}</td>
                      <td className="p-2.5 text-charcoal-400">{c.consignmentType.replace('_', ' ')}</td>
                      <td className="p-2.5 text-right font-bold text-ivory-100">{c.actualWeightKg} kg</td>
                      <td className="p-2.5 text-right text-emerald-400 font-bold">₹{c.totalFreightPayableInr}</td>
                      <td className="p-2.5 text-center">
                        <span className="px-2 py-0.5 rounded text-[9px] bg-emerald-950 text-emerald-400">
                          X-RAY SCANNED
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* OTP Delivery Handover Modal */}
      {handoverConsignment && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/85 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-charcoal-900 border border-charcoal-750 rounded-2xl shadow-2xl p-6 text-ivory-100 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
              <h3 className="text-base font-bold text-ivory-100 flex items-center space-x-2">
                <KeyRound className="w-5 h-5 text-gold-400" />
                <span>Consignee Parcel Handover & OTP</span>
              </h3>
              <button
                type="button"
                onClick={() => setHandoverConsignment(null)}
                className="text-charcoal-400 hover:text-ivory-100 text-xs"
              >
                Cancel
              </button>
            </div>

            {otpError && (
              <div className="p-3 rounded-xl bg-burgundy-950 border border-burgundy-700 text-xs text-burgundy-200 flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-burgundy-400 shrink-0" />
                <span>{otpError}</span>
              </div>
            )}

            <div className="p-3 rounded-xl bg-charcoal-950 border border-charcoal-800 text-xs font-mono space-y-1">
              <div>LR Number: <strong className="text-gold-400">{handoverConsignment.lrNumber}</strong></div>
              <div>Consignee: <span className="text-ivory-100">{handoverConsignment.consignee.name}</span></div>
              <div>Phone: <span className="text-charcoal-300">{handoverConsignment.consignee.phone}</span></div>
            </div>

            <form onSubmit={handleVerifyOtp} className="space-y-3">
              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">
                  6-Digit SMS Verification OTP (Sent to Consignee)
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={enteredOtp}
                  onChange={(e) => setEnteredOtp(e.target.value)}
                  required
                  placeholder="Enter 6-digit OTP"
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-2 text-center text-lg font-mono tracking-widest text-gold-400 font-bold focus:outline-none focus:border-gold-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] text-charcoal-400 mb-1">ID Proof Type</label>
                  <select
                    value={idType}
                    onChange={(e) => setIdType(e.target.value)}
                    className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  >
                    <option value="Aadhaar Card">Aadhaar Card</option>
                    <option value="Driving License">Driving License</option>
                    <option value="Voter ID">Voter ID</option>
                    <option value="Company ID">Company ID Card</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] text-charcoal-400 mb-1">Last 4 Digits of ID</label>
                  <input
                    type="text"
                    maxLength={4}
                    value={idNumber}
                    onChange={(e) => setIdNumber(e.target.value)}
                    required
                    placeholder="e.g. 9482"
                    className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Verify OTP & Mark Handover Completed</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
