import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { Trip } from '../../types';
import { 
  X, 
  Banknote, 
  DollarSign, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck,
  Receipt
} from 'lucide-react';

interface ConductorCashRemittanceModalProps {
  trip: Trip;
  onClose: () => void;
}

export const ConductorCashRemittanceModal: React.FC<ConductorCashRemittanceModalProps> = ({
  trip,
  onClose,
}) => {
  const { currentUser, store } = useStore();

  const [n500, setN500] = useState(30);
  const [n200, setN200] = useState(10);
  const [n100, setN100] = useState(15);
  const [n50, setN50] = useState(10);
  const [n20, setN20] = useState(0);
  const [n10, setN10] = useState(0);
  const [upi, setUpi] = useState(12000);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const physicalCash = 
    (n500 * 500) + 
    (n200 * 200) + 
    (n100 * 100) + 
    (n50 * 50) + 
    (n20 * 20) + 
    (n10 * 10);

  const totalRemittance = physicalCash + Number(upi);
  const expectedSystemRevenue = trip.baseFare * (trip.seats.length - trip.availableSeatsCount);
  const variance = totalRemittance - expectedSystemRevenue;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    store.submitConductorRemittance({
      conductorId: currentUser?.id || trip.conductorId,
      conductorName: currentUser?.name || trip.conductorName,
      tripId: trip.id,
      tripCode: trip.tripCode,
      busNumber: trip.busNumber,
      travelDate: trip.travelDate,
      denominations: {
        notes500: Number(n500),
        notes200: Number(n200),
        notes100: Number(n100),
        notes50: Number(n50),
        notes20: Number(n20),
        notes10: Number(n10),
        coinsTotal: 0,
        totalPhysicalCash: physicalCash,
      },
      digitalCollectionsUpi: Number(upi),
      totalRemittanceAmount: totalRemittance,
      expectedRevenuePerSystem: expectedSystemRevenue,
      varianceAmount: variance,
      hasVariance: variance !== 0,
      cashierSignedOff: true,
      notes: notes.trim() || undefined,
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/85 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-charcoal-900 border border-charcoal-750 rounded-2xl shadow-2xl text-ivory-100 overflow-hidden animate-in fade-in-50 duration-150">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-charcoal-800 bg-charcoal-950/60">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-950 border border-emerald-700 flex items-center justify-center text-emerald-400 shadow-md">
              <Banknote className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-ivory-100">
                End-of-Trip Conductor Cash Bag Remittance
              </h2>
              <p className="text-xs text-charcoal-400 font-mono">
                {trip.tripCode} &bull; Bus: {trip.busNumber} &bull; Conductor: {trip.conductorName}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-charcoal-400 hover:text-ivory-100 hover:bg-charcoal-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          
          {submitted && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 flex items-center space-x-2 animate-in zoom-in-95">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Remittance envelope sealed, logged, and submitted to depot cashier treasury!</span>
            </div>
          )}

          {/* Denominations Entry Table */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
              Physical Currency Note Count
            </h3>

            <div className="grid grid-cols-3 gap-2.5 text-xs font-mono">
              <div className="p-2.5 rounded-lg bg-charcoal-950 border border-charcoal-800">
                <label className="block text-[10px] text-charcoal-400 mb-1">₹500 Notes (x)</label>
                <input
                  type="number"
                  min={0}
                  value={n500}
                  onChange={(e) => setN500(Number(e.target.value))}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded px-2 py-1 text-ivory-100 font-bold"
                />
                <div className="text-[10px] text-emerald-400 text-right mt-1">= ₹{n500 * 500}</div>
              </div>

              <div className="p-2.5 rounded-lg bg-charcoal-950 border border-charcoal-800">
                <label className="block text-[10px] text-charcoal-400 mb-1">₹200 Notes (x)</label>
                <input
                  type="number"
                  min={0}
                  value={n200}
                  onChange={(e) => setN200(Number(e.target.value))}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded px-2 py-1 text-ivory-100 font-bold"
                />
                <div className="text-[10px] text-emerald-400 text-right mt-1">= ₹{n200 * 200}</div>
              </div>

              <div className="p-2.5 rounded-lg bg-charcoal-950 border border-charcoal-800">
                <label className="block text-[10px] text-charcoal-400 mb-1">₹100 Notes (x)</label>
                <input
                  type="number"
                  min={0}
                  value={n100}
                  onChange={(e) => setN100(Number(e.target.value))}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded px-2 py-1 text-ivory-100 font-bold"
                />
                <div className="text-[10px] text-emerald-400 text-right mt-1">= ₹{n100 * 100}</div>
              </div>

              <div className="p-2.5 rounded-lg bg-charcoal-950 border border-charcoal-800">
                <label className="block text-[10px] text-charcoal-400 mb-1">₹50 Notes (x)</label>
                <input
                  type="number"
                  min={0}
                  value={n50}
                  onChange={(e) => setN50(Number(e.target.value))}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded px-2 py-1 text-ivory-100 font-bold"
                />
                <div className="text-[10px] text-emerald-400 text-right mt-1">= ₹{n50 * 50}</div>
              </div>

              <div className="p-2.5 rounded-lg bg-charcoal-950 border border-charcoal-800">
                <label className="block text-[10px] text-charcoal-400 mb-1">₹20 Notes (x)</label>
                <input
                  type="number"
                  min={0}
                  value={n20}
                  onChange={(e) => setN20(Number(e.target.value))}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded px-2 py-1 text-ivory-100 font-bold"
                />
                <div className="text-[10px] text-emerald-400 text-right mt-1">= ₹{n20 * 20}</div>
              </div>

              <div className="p-2.5 rounded-lg bg-charcoal-950 border border-charcoal-800">
                <label className="block text-[10px] text-charcoal-400 mb-1">₹10 Notes (x)</label>
                <input
                  type="number"
                  min={0}
                  value={n10}
                  onChange={(e) => setN10(Number(e.target.value))}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded px-2 py-1 text-ivory-100 font-bold"
                />
                <div className="text-[10px] text-emerald-400 text-right mt-1">= ₹{n10 * 10}</div>
              </div>
            </div>
          </div>

          {/* Digital UPI Collections Entry */}
          <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800">
            <label className="block text-[11px] text-charcoal-400 mb-1 font-mono">
              Dynamic UPI QR Code Digital Collections (INR)
            </label>
            <input
              type="number"
              value={upi}
              onChange={(e) => setUpi(Number(e.target.value))}
              required
              className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-3 py-2 text-xs text-ivory-100 font-mono font-bold focus:outline-none focus:border-gold-500"
            />
          </div>

          {/* Remittance Totals & Variance */}
          <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-1.5 font-mono text-xs">
            <div className="flex justify-between text-charcoal-400">
              <span>Physical Cash Total:</span>
              <span className="text-ivory-100 font-bold">₹{physicalCash.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-charcoal-400">
              <span>Digital UPI Total:</span>
              <span className="text-ivory-100 font-bold">₹{Number(upi).toLocaleString('en-IN')}</span>
            </div>
            <div className="border-t border-charcoal-800 pt-2 flex justify-between font-bold text-sm">
              <span className="text-gold-400">Total Remittance Deposited:</span>
              <span className="text-gold-400">₹{totalRemittance.toLocaleString('en-IN')}</span>
            </div>
          </div>

          {/* Footer Action */}
          <div className="flex items-center justify-end space-x-3 pt-3 border-t border-charcoal-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-charcoal-700 text-charcoal-300 text-xs hover:text-ivory-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-ivory-100 font-bold text-xs shadow-md transition"
            >
              Confirm Deposit & Hand Over Cash Bag
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
