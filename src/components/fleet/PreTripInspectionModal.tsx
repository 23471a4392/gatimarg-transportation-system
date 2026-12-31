import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { Bus, InspectionCheckItem } from '../../types';
import { 
  X, 
  CheckSquare, 
  Square, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Wrench,
  Fuel,
  Gauge
} from 'lucide-react';

interface PreTripInspectionModalProps {
  bus: Bus;
  onClose: () => void;
}

const DEFAULT_INSPECTION_ITEMS: InspectionCheckItem[] = [
  { id: 'it-1', category: 'safety', label: 'Emergency escape push-out windows & safety hammers (4 locations)', passed: true, requiresImmediateAttention: true },
  { id: 'it-2', category: 'safety', label: '4 kg Dry chemical powder fire extinguishers pressure gauge in green', passed: true, requiresImmediateAttention: true },
  { id: 'it-3', category: 'safety', label: 'First aid trauma kit stocked with bandages, antiseptic, burn gauze', passed: true, requiresImmediateAttention: true },
  { id: 'it-4', category: 'mechanical', label: 'Dual pneumatic air service brake holding & reservoir pressure (> 8.5 bar)', passed: true, requiresImmediateAttention: true },
  { id: 'it-5', category: 'mechanical', label: 'Steering drag link & tie-rod end backlash test', passed: true, requiresImmediateAttention: false },
  { id: 'it-6', category: 'mechanical', label: 'Tyre tread depth (> 3.5mm) and wheel nut torque indicators aligned', passed: true, requiresImmediateAttention: true },
  { id: 'it-7', category: 'electrical', label: 'All LED high/low beams, indicators, side marker lamps, and brake lights', passed: true, requiresImmediateAttention: true },
  { id: 'it-8', category: 'electrical', label: 'Electronic speed governor calibrated (80-85 km/h AIS-018 certified)', passed: true, requiresImmediateAttention: true },
  { id: 'it-9', category: 'electrical', label: 'Vehicle GPS tracking unit transmitting live telematics heartbeat', passed: true, requiresImmediateAttention: true },
  { id: 'it-10', category: 'interior', label: 'Berth reading lamps, privacy curtains, and 230V/USB charging outlets', passed: true, requiresImmediateAttention: false },
  { id: 'it-11', category: 'hygiene', label: 'Fresh sanitized linen sets & pillow covers sealed in travel pouches', passed: true, requiresImmediateAttention: false },
  { id: 'it-12', category: 'hygiene', label: 'Cabin deodorization & floor disinfectant scrubbing completed', passed: true, requiresImmediateAttention: false },
];

export const PreTripInspectionModal: React.FC<PreTripInspectionModalProps> = ({ bus, onClose }) => {
  const { currentUser, store } = useStore();
  const [items, setItems] = useState<InspectionCheckItem[]>(DEFAULT_INSPECTION_ITEMS);
  const [odometer, setOdometer] = useState(248900);
  const [fuelPercent, setFuelPercent] = useState(92);
  const [defectNotes, setDefectNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleItem = (id: string) => {
    setItems(items.map((it) => it.id === id ? { ...it, passed: !it.passed } : it));
  };

  const allPassed = items.every((it) => it.passed);
  const criticalFailed = items.some((it) => !it.passed && it.requiresImmediateAttention);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    store.submitPreTripInspection({
      busId: bus.id,
      busNumber: bus.busNumber,
      inspectorName: currentUser?.name || 'Ramesh Kumar (Captain)',
      inspectorRole: currentUser?.role === 'driver' ? 'driver' : 'supervisor',
      odometerReadingKm: Number(odometer),
      fuelLevelPercent: Number(fuelPercent),
      adBlueLevelPercent: 88,
      tyrePressureAllNormal: true,
      emergencyHammerPresent: true,
      fireExtinguisherCharged: true,
      firstAidBoxStocked: true,
      cleanlinessSignedOff: true,
      gpsDeviceOperational: true,
      speedGovernorTested: true,
      passed: !criticalFailed,
      gatePassIssued: !criticalFailed,
      gatePassId: !criticalFailed ? `GP-${Date.now().toString().slice(-6)}` : undefined,
      defectNotes: defectNotes.trim() || undefined,
      items,
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/85 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-charcoal-900 border border-charcoal-750 rounded-2xl shadow-2xl text-ivory-100 overflow-hidden animate-in fade-in-50 duration-150">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-charcoal-800 bg-charcoal-950/60">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gold-950 border border-gold-700 flex items-center justify-center text-gold-400 shadow-md">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-ivory-100">
                12-Point Pre-Trip Roadworthiness Audit & Gate Pass
              </h2>
              <p className="text-xs text-charcoal-400 font-mono">
                Bus {bus.busNumber} &bull; {bus.busType}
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

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          
          {submitted && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 flex items-center space-x-2 animate-in zoom-in-95">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Inspection audit successfully signed off and authorized for highway departure!</span>
            </div>
          )}

          {/* Odometer & Fuel Reading */}
          <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800">
            <div>
              <label className="block text-[10px] uppercase font-mono text-charcoal-400 mb-1">
                Departure Odometer (km)
              </label>
              <input
                type="number"
                value={odometer}
                onChange={(e) => setOdometer(Number(e.target.value))}
                required
                className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono focus:outline-none focus:border-gold-500"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-mono text-charcoal-400 mb-1">
                Fuel Tank Reading (%)
              </label>
              <input
                type="number"
                min={10}
                max={100}
                value={fuelPercent}
                onChange={(e) => setFuelPercent(Number(e.target.value))}
                required
                className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono focus:outline-none focus:border-gold-500"
              />
            </div>
          </div>

          {/* Checkoff Checklist */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
              Vehicle Safety Audit Items
            </h3>

            <div className="space-y-2">
              {items.map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  className={`p-3 rounded-xl border cursor-pointer transition flex items-center justify-between text-xs ${
                    item.passed
                      ? 'bg-charcoal-950 border-charcoal-800 hover:border-charcoal-700'
                      : 'bg-red-950/40 border-red-800 text-red-200'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    {item.passed ? (
                      <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <Square className="w-4 h-4 text-red-400 shrink-0" />
                    )}
                    <span className={item.passed ? 'text-ivory-100' : 'text-red-300 font-semibold'}>
                      {item.label}
                    </span>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase ${
                    item.passed ? 'bg-emerald-950 text-emerald-400' : 'bg-red-950 text-red-400 font-bold'
                  }`}>
                    {item.passed ? 'Pass' : 'Defect'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Defect Remarks */}
          <div>
            <label className="block text-[11px] text-charcoal-400 mb-1">
              Mechanic / Driver Pre-Trip Observations (Optional)
            </label>
            <input
              type="text"
              value={defectNotes}
              onChange={(e) => setDefectNotes(e.target.value)}
              placeholder="e.g. Minor scuff on left rear bumper, all vital safety parameters checked"
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          {/* Authorization Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-charcoal-800">
            <div className="text-[11px] font-mono text-charcoal-400">
              Auditor: <strong className="text-ivory-200">{currentUser?.name || 'Driver / Supervisor'}</strong>
            </div>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-charcoal-700 text-charcoal-300 text-xs hover:text-ivory-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-gold-500 hover:bg-gold-400 text-charcoal-950 font-bold text-xs shadow-md transition"
              >
                Authorize & Issue Gate Pass
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
