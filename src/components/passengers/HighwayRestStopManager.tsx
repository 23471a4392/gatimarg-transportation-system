import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { HighwayRestStop, MealVoucherBooking } from '../../types/motel';
import { NH65_REST_STOPS, HighwayMotelService } from '../../services/motelService';
import { 
  Utensils, 
  Coffee, 
  CheckCircle2, 
  AlertTriangle, 
  Search, 
  Plus, 
  Star, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Clock, 
  Sparkles, 
  QrCode, 
  Percent,
  Layers,
  Award
} from 'lucide-react';

const INITIAL_VOUCHERS: MealVoucherBooking[] = [
  {
    id: 'vch-1',
    voucherNumber: 'VCH-NH65-2026-4412',
    pnr: 'PNR-884120',
    passengerName: 'K. Rajesh Kumar',
    seatNumber: 'L-06',
    motelId: 'motel-1',
    motelName: '7 Food Court & Highway Grand Oasis',
    mealItemName: 'Executive Andhra Special Veg Thali + Sweet',
    originalPriceInr: 220,
    discountedPriceInr: 187,
    redemptionStatus: 'ISSUED_ACTIVE',
    qrAuthCode: 'AUTH-QR-7FC-884120',
    issuedTimestamp: '2026-09-03 14:10 IST',
  },
  {
    id: 'vch-2',
    voucherNumber: 'VCH-NH65-2026-4413',
    pnr: 'PNR-772190',
    passengerName: 'Dr. C. V. Subbarao',
    seatNumber: 'L-18',
    motelId: 'motel-1',
    motelName: '7 Food Court & Highway Grand Oasis',
    mealItemName: 'Hyderabadi Dum Biryani (Boneless) + Beverage',
    originalPriceInr: 320,
    discountedPriceInr: 272,
    redemptionStatus: 'REDEEMED_AT_COUNTER',
    qrAuthCode: 'AUTH-QR-7FC-772190',
    issuedTimestamp: '2026-09-02 21:15 IST',
  },
];

export const HighwayRestStopManager: React.FC = () => {
  const { bookings } = useStore();
  const [motels] = useState<HighwayRestStop[]>(NH65_REST_STOPS);
  const [vouchers, setVouchers] = useState<MealVoucherBooking[]>(INITIAL_VOUCHERS);
  const [activeTab, setActiveTab] = useState<'motels' | 'preorder' | 'vouchers'>('motels');
  const [searchQuery, setSearchQuery] = useState('');

  // Pre-Order Form State
  const [selectedPnr, setSelectedPnr] = useState(bookings[0]?.pnr || 'PNR-884120');
  const [paxName, setPaxName] = useState('K. Rajesh Kumar');
  const [seatNo, setSeatNo] = useState('L-06');
  const [chosenMotelId, setChosenMotelId] = useState(motels[0].id);
  const [mealType, setMealType] = useState('Executive Andhra Special Veg Thali + Sweet');
  const [basePrice, setBasePrice] = useState(220);
  const [orderSuccess, setOrderSuccess] = useState<MealVoucherBooking | null>(null);

  const handleBookMealVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    const motel = motels.find((m) => m.id === chosenMotelId) || motels[0];
    const { discountedPriceInr } = HighwayMotelService.calculateDiscountedPrice(basePrice, motel.fleetDiscountPercent);

    const vCode = HighwayMotelService.generateVoucherCode();
    const newVoucher: MealVoucherBooking = {
      id: `vch-${Date.now()}`,
      voucherNumber: vCode,
      pnr: selectedPnr,
      passengerName: paxName,
      seatNumber: seatNo,
      motelId: motel.id,
      motelName: motel.motelName,
      mealItemName: mealType,
      originalPriceInr: basePrice,
      discountedPriceInr,
      redemptionStatus: 'ISSUED_ACTIVE',
      qrAuthCode: `AUTH-QR-${vCode.slice(-4)}-${selectedPnr.slice(-4)}`,
      issuedTimestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
    };

    setVouchers([newVoucher, ...vouchers]);
    setOrderSuccess(newVoucher);
  };

  const handleRedeemVoucher = (voucherId: string) => {
    setVouchers(
      vouchers.map((v) =>
        v.id === voucherId
          ? { ...v, redemptionStatus: 'REDEEMED_AT_COUNTER' }
          : v
      )
    );
    alert('Meal Voucher verified and redeemed at highway restaurant POS terminal.');
  };

  const filteredMotels = motels.filter((m) => {
    const q = searchQuery.toLowerCase();
    return (
      m.motelName.toLowerCase().includes(q) ||
      m.locationLandmark.toLowerCase().includes(q) ||
      m.specialtyCuisine.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Utensils className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Highway Concessionaire Motels, Rest Stops & Passenger Meal Vouchers
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            FSSAI hygiene certified food courts on NH-65, clean washrooms, pre-booked meal discounts & digital QR coupons
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('motels'); setOrderSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'motels'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Partner Food Courts ({motels.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('preorder'); setOrderSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'preorder'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Pre-Book Hot Meal (15% Off)</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('vouchers'); setOrderSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'vouchers'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Active Vouchers ({vouchers.length})
          </button>
        </div>
      </div>

      {/* VIEW 1: Partner Motels Directory */}
      {activeTab === 'motels' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Motel Name, Location, Specialty Cuisine..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {filteredMotels.map((m) => (
              <div
                key={m.id}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3 font-mono text-xs"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-[10px] text-gold-400 font-bold uppercase block">
                      Km {m.chainageKm} &bull; {m.averageRestStopMinutes} Min Halt
                    </span>
                    <h4 className="text-sm font-bold text-ivory-100 mt-0.5">{m.motelName}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">{m.locationLandmark}</div>
                  </div>

                  <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-emerald-950 text-emerald-400 border border-emerald-800 shrink-0">
                    {m.fleetDiscountPercent}% OFF
                  </span>
                </div>

                <div className="flex items-center space-x-1 text-amber-400">
                  <span className="text-[10px] text-charcoal-400 mr-1">Hygiene:</span>
                  {Array.from({ length: m.hygieneRatingStars }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                  <span className="text-[10px] text-charcoal-400 ml-1">FSSAI Lic #{m.fssaiLicenseNumber}</span>
                </div>

                <div className="p-2.5 rounded-lg bg-charcoal-900 text-xs font-sans text-charcoal-300">
                  <strong className="text-ivory-100 block mb-0.5 text-[11px] font-mono">Specialty Menu:</strong>
                  {m.specialtyCuisine}
                </div>

                <div className="flex flex-wrap gap-1 text-[9px]">
                  {m.amenities.map((a) => (
                    <span key={a} className="px-1.5 py-0.5 rounded bg-charcoal-900 border border-charcoal-800 text-charcoal-400">
                      {a.replace(/_/g, ' ')}
                    </span>
                  ))}
                </div>

                <div className="pt-2 border-t border-charcoal-850 flex items-center justify-between text-[11px]">
                  <span className="text-charcoal-400">Hotline: {m.contactPhone}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setChosenMotelId(m.id);
                      setActiveTab('preorder');
                    }}
                    className="px-3 py-1 rounded bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs transition"
                  >
                    Pre-Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Pre-Order Meal Form */}
      {activeTab === 'preorder' && (
        <form onSubmit={handleBookMealVoucher} className="space-y-4">
          {orderSuccess && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>MEAL VOUCHER CONFIRMED: {orderSuccess.voucherNumber}</span>
              </div>
              <p>
                Hot meal reserved for {orderSuccess.passengerName} (Seat {orderSuccess.seatNumber}) at <strong>{orderSuccess.motelName}</strong>. Show QR code at billing counter. Paid ₹{orderSuccess.discountedPriceInr} (Saved ₹{orderSuccess.originalPriceInr - orderSuccess.discountedPriceInr}).
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Passenger & Booking Details
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Ticket PNR Number</label>
                <input
                  type="text"
                  value={selectedPnr}
                  onChange={(e) => setSelectedPnr(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono uppercase"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Passenger Name</label>
                  <input
                    type="text"
                    value={paxName}
                    onChange={(e) => setPaxName(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Berth / Seat Number</label>
                  <input
                    type="text"
                    value={seatNo}
                    onChange={(e) => setSeatNo(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Select Highway Food Court & Meal Combo
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Designated Highway Halt</label>
                <select
                  value={chosenMotelId}
                  onChange={(e) => setChosenMotelId(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                >
                  {motels.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.motelName} (Km {m.chainageKm} &bull; {m.fleetDiscountPercent}% Fleet Off)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Meal Combo Package</label>
                <select
                  value={mealType}
                  onChange={(e) => {
                    setMealType(e.target.value);
                    if (e.target.value.includes('Biryani')) setBasePrice(320);
                    else if (e.target.value.includes('Snack')) setBasePrice(150);
                    else setBasePrice(220);
                  }}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="Executive Andhra Special Veg Thali + Sweet">Executive Andhra Special Veg Thali + Sweet (₹220)</option>
                  <option value="Hyderabadi Dum Biryani (Boneless) + Beverage">Hyderabadi Dum Biryani (Boneless) + Beverage (₹320)</option>
                  <option value="South Indian Tiffin Platter (Idli, Vada, Dosa, Filter Coffee)">South Indian Tiffin Platter & Filter Coffee (₹150)</option>
                </select>
              </div>

              <div className="p-3 rounded-lg bg-charcoal-900 text-xs font-mono space-y-1">
                <div className="flex justify-between text-charcoal-400">
                  <span>Regular Counter Price:</span>
                  <span>₹{basePrice}</span>
                </div>
                <div className="flex justify-between text-emerald-400 font-bold">
                  <span>GatiMarg Corporate Partner Discount (15%):</span>
                  <span>-₹{Math.round(basePrice * 0.15)}</span>
                </div>
                <div className="flex justify-between text-ivory-100 font-bold pt-1 border-t border-charcoal-800 text-sm">
                  <span>Payable Online:</span>
                  <span className="text-gold-400">₹{basePrice - Math.round(basePrice * 0.15)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-2"
            >
              <Utensils className="w-4 h-4 text-gold-400" />
              <span>Generate Pre-Paid Food Voucher QR</span>
            </button>
          </div>
        </form>
      )}

      {/* VIEW 3: Active Vouchers Ledger */}
      {activeTab === 'vouchers' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {vouchers.map((vch) => (
              <div
                key={vch.id}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3 font-mono text-xs"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{vch.voucherNumber}</span>
                    <h4 className="text-sm font-bold text-ivory-100 mt-0.5">{vch.passengerName} (Seat {vch.seatNumber})</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">PNR: {vch.pnr} &bull; {vch.motelName}</div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    vch.redemptionStatus === 'REDEEMED_AT_COUNTER'
                      ? 'bg-charcoal-800 text-charcoal-400'
                      : 'bg-emerald-950 text-emerald-400 border border-emerald-800 animate-pulse'
                  }`}>
                    {vch.redemptionStatus.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1 text-xs">
                  <div className="text-ivory-100 font-bold font-sans">{vch.mealItemName}</div>
                  <div className="flex justify-between text-[11px] text-charcoal-400 pt-1">
                    <span>Discounted Amount:</span>
                    <strong className="text-gold-400">₹{vch.discountedPriceInr}</strong>
                  </div>
                  <div className="flex justify-between text-[10px] text-charcoal-500 font-mono">
                    <span>Voucher Auth Code:</span>
                    <strong className="text-ivory-200">{vch.qrAuthCode}</strong>
                  </div>
                </div>

                {vch.redemptionStatus === 'ISSUED_ACTIVE' && (
                  <button
                    type="button"
                    onClick={() => handleRedeemVoucher(vch.id)}
                    className="w-full py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-ivory-100 font-bold text-xs transition flex items-center justify-center space-x-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Redeem at Food Court POS Counter</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
