import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { WashPlantTelemetry, WashSanitizationRecord, WashPackageType } from '../../types/washSanitization';
import { INITIAL_WASH_TELEMETRY, INITIAL_WASH_RECORDS, WashSanitizationService } from '../../services/washSanitizationService';
import { 
  Droplets, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Search, 
  Plus, 
  Clock, 
  ShieldCheck, 
  FileText, 
  Layers, 
  Award, 
  Gauge, 
  Star, 
  RefreshCw,
  Wind
} from 'lucide-react';

export const DepotWashSanitizationConsole: React.FC = () => {
  const { buses } = useStore();
  const [telemetry, setTelemetry] = useState<WashPlantTelemetry>(INITIAL_WASH_TELEMETRY);
  const [washLogs, setWashLogs] = useState<WashSanitizationRecord[]>(INITIAL_WASH_RECORDS);
  const [activeTab, setActiveTab] = useState<'wash_ledger' | 'new_wash' | 'plant_telemetry'>('wash_ledger');
  const [searchQuery, setSearchQuery] = useState('');

  // Intake Form State
  const [selectedBus, setSelectedBus] = useState('TS 09 UA 7788');
  const [selectedPackage, setSelectedPackage] = useState<WashPackageType>('COMPLETE_MASTER_DETAIL');
  const [technician, setTechnician] = useState('B. Mallaiah (Wash Plant Supervisor)');
  const [chemicalName, setChemicalName] = useState('Hospital-Grade Silver H2O2 + QAC Micro-Mist');
  const [evacuateToilet, setEvacuateToilet] = useState(true);
  const [cleanlinessScore, setCleanlinessScore] = useState(5);
  const [createdWash, setCreatedWash] = useState<WashSanitizationRecord | null>(null);

  const estimate = WashSanitizationService.estimateConsumption(selectedPackage);

  const handleStartWashCycle = (e: React.FormEvent) => {
    e.preventDefault();
    const wCode = `WSH-2026-08${Math.floor(10 + Math.random() * 90)}`;
    const certNum = `HYG-CERT-2026-08${Math.floor(10 + Math.random() * 90)}`;

    const newRecord: WashSanitizationRecord = {
      id: `wsh-${Date.now()}`,
      washCode: wCode,
      busVehicleNumber: selectedBus,
      packageType: selectedPackage,
      technicianName: technician,
      waterUsedLiters: estimate.freshWaterLiters + estimate.recycledWaterLiters,
      recycledWaterLiters: estimate.recycledWaterLiters,
      antimicrobialChemical: chemicalName,
      bioToiletEvacuated: evacuateToilet,
      cleanlinessScore: Number(cleanlinessScore),
      certificateNumber: certNum,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
    };

    setWashLogs([newRecord, ...washLogs]);
    setCreatedWash(newRecord);
    setTelemetry({
      ...telemetry,
      coachesWashedToday: telemetry.coachesWashedToday + 1,
      waterTankLevelLiters: Math.max(5000, telemetry.waterTankLevelLiters - estimate.freshWaterLiters),
    });
  };

  const filteredLogs = washLogs.filter((log) => {
    const q = searchQuery.toLowerCase();
    return (
      log.busVehicleNumber.toLowerCase().includes(q) ||
      log.washCode.toLowerCase().includes(q) ||
      log.certificateNumber.toLowerCase().includes(q) ||
      log.technicianName.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Droplets className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Automated Roll-Over Wash Gantry, ETP Greywater Recycling & Cabin Fogging
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            120 Bar underbody mud jets, 85% Greywater Effluent Treatment Plant (ETP), antimicrobial fogging & bio-toilet evacuation
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('wash_ledger'); setCreatedWash(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'wash_ledger'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Wash & Hygiene Ledger ({washLogs.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_wash'); setCreatedWash(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_wash'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Intake Coach for Wash</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('plant_telemetry'); setCreatedWash(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'plant_telemetry'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            ETP Plant Telemetry
          </button>
        </div>
      </div>

      {/* VIEW 1: Wash & Hygiene Records Matrix */}
      {activeTab === 'wash_ledger' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Vehicle Number, Certificate #, Package, Technician..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredLogs.map((log) => (
              <div
                key={log.id}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3 font-mono text-xs"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{log.washCode}</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">{log.busVehicleNumber}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      Certificate: <strong className="text-emerald-400">{log.certificateNumber}</strong>
                    </div>
                  </div>

                  <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-emerald-950 text-emerald-400 border border-emerald-800">
                    HYGIENE CERTIFIED
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-[11px] space-y-1">
                  <div className="flex justify-between text-charcoal-300">
                    <span>Package:</span>
                    <strong className="text-gold-400">{log.packageType.replace(/_/g, ' ')}</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Supervisor:</span>
                    <span className="text-ivory-100">{log.technicianName}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Water Consumed:</span>
                    <span className="text-ivory-200">{log.waterUsedLiters}L ({log.recycledWaterLiters}L ETP Recycled)</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Bio-Toilet Dump & Flush:</span>
                    <span className={log.bioToiletEvacuated ? 'text-emerald-400 font-bold' : 'text-charcoal-500'}>
                      {log.bioToiletEvacuated ? 'EVACUATED & DISINFECTED' : 'NOT APPLICABLE'}
                    </span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Antimicrobial Chemical:</span>
                    <span className="text-ivory-200">{log.antimicrobialChemical}</span>
                  </div>
                  <div className="pt-1.5 border-t border-charcoal-800 flex justify-between items-center text-xs">
                    <span className="text-charcoal-400">Cleanliness Rating:</span>
                    <div className="flex text-gold-400">
                      {[...Array(log.cleanlinessScore)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-gold-400" />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="text-right text-[10px] text-charcoal-500 pt-1">
                  {log.timestamp}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Intake Coach for Wash Cycle Form */}
      {activeTab === 'new_wash' && (
        <form onSubmit={handleStartWashCycle} className="space-y-6">
          {createdWash && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>WASH & SANITIZATION CERTIFIED: {createdWash.certificateNumber}</span>
              </div>
              <p>
                Coach {createdWash.busVehicleNumber} sanitized under package {createdWash.packageType}. Total Water: {createdWash.waterUsedLiters}L (Saved {createdWash.recycledWaterLiters}L via greywater recycling).
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Left Column: Coach & Wash Package */}
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Coach Selection & Wash Cycle Mode
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Select Coach</label>
                <select
                  value={selectedBus}
                  onChange={(e) => setSelectedBus(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                >
                  {buses.map((b) => (
                    <option key={b.id} value={b.busNumber}>
                      {b.busNumber} &bull; {b.busType}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Wash & Sanitization Package</label>
                <select
                  value={selectedPackage}
                  onChange={(e) => setSelectedPackage(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="COMPLETE_MASTER_DETAIL">Complete Master Detail (Exterior + Underbody + Cabin Fogging)</option>
                  <option value="EXPRESS_EXTERIOR_BRUSH">Express Exterior Brush Wash (8 mins turnaround)</option>
                  <option value="CHASSIS_UNDERBODY_FOAM">Heavy Chassis Underbody Wash (Mud & Grease De-scaling)</option>
                  <option value="CABIN_ANTIMICROBIAL_FOG">Deep Antimicrobial Berth & AC Duct Fogging</option>
                  <option value="BIO_TOILET_DUMP_FLUSH">Bio-Toilet Vacuum Evacuation & Dump Flush</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Antimicrobial Chemical Sanitizer</label>
                <input
                  type="text"
                  value={chemicalName}
                  onChange={(e) => setChemicalName(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Wash Plant Supervisor</label>
                <input
                  type="text"
                  value={technician}
                  onChange={(e) => setTechnician(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div className="flex items-center space-x-2 pt-1">
                <input
                  type="checkbox"
                  id="evacuateCheck"
                  checked={evacuateToilet}
                  onChange={(e) => setEvacuateToilet(e.target.checked)}
                  className="rounded bg-charcoal-900 border-charcoal-700 text-gold-500 focus:ring-0"
                />
                <label htmlFor="evacuateCheck" className="text-xs text-ivory-200">
                  Vacuum pump bio-toilet waste tank & refill enzymatic blue chemical
                </label>
              </div>
            </div>

            {/* Right Column: Water Consumption & ETP Recovery */}
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Water Conservation & Effluent Treatment (ETP)
              </h3>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-2">
                <div className="flex justify-between text-charcoal-400">
                  <span>Cycle Duration:</span>
                  <strong className="text-ivory-100">{estimate.cycleDurationMinutes} Minutes</strong>
                </div>

                <div className="flex justify-between text-charcoal-400">
                  <span>Fresh Municipal Water:</span>
                  <strong className="text-ivory-100">{estimate.freshWaterLiters} Litres</strong>
                </div>

                <div className="flex justify-between text-emerald-400 font-bold">
                  <span>Recycled Greywater (85% ETP):</span>
                  <span>{estimate.recycledWaterLiters} Litres</span>
                </div>

                <div className="pt-2 border-t border-charcoal-800 flex justify-between text-gold-400 font-bold">
                  <span>Total Water Jet Volume:</span>
                  <span>{estimate.freshWaterLiters + estimate.recycledWaterLiters} Litres</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-800/60 text-emerald-300 text-[11px] font-sans">
                <strong>Zero-Liquid Discharge (ZLD) Depot:</strong> Greywater from the underbody wash pit is pumped through multi-grade sand and activated carbon filtration beds, saving over 75,000 litres of fresh groundwater every month.
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Post-Wash Cleanliness Rating</label>
                <select
                  value={cleanlinessScore}
                  onChange={(e) => setCleanlinessScore(Number(e.target.value))}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-bold font-mono"
                >
                  <option value={5}>5 Stars (Spotless / Showroom Condition)</option>
                  <option value={4}>4 Stars (Very Good Cleanliness)</option>
                  <option value={3}>3 Stars (Acceptable Minimum Standard)</option>
                </select>
              </div>
            </div>

          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-2"
            >
              <Droplets className="w-4 h-4 text-gold-400" />
              <span>Engage Automatic Wash & Issue Hygiene Certificate</span>
            </button>
          </div>
        </form>
      )}

      {/* VIEW 3: ETP Plant Telemetry */}
      {activeTab === 'plant_telemetry' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono">
          <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-2">
            <span className="text-[10px] text-charcoal-400 uppercase block font-bold">Water Storage Reservoir</span>
            <div className="text-2xl font-bold text-ivory-100">{telemetry.waterTankLevelLiters.toLocaleString()} L</div>
            <span className="text-[10px] text-emerald-400 block font-sans">Fresh Groundwater Reserve: 92% Full</span>
          </div>

          <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-2">
            <span className="text-[10px] text-charcoal-400 uppercase block font-bold">High-Pressure Jet Pump</span>
            <div className="text-2xl font-bold text-emerald-400">{telemetry.pumpPressureBar} Bar</div>
            <span className="text-[10px] text-charcoal-400 block font-sans">Underbody & Wheel-Arch Oscillation Active</span>
          </div>

          <div className="p-5 rounded-2xl bg-charcoal-950 border border-gold-500/30 space-y-2">
            <span className="text-[10px] text-gold-400 uppercase block font-bold">ETP Greywater Recovery</span>
            <div className="text-2xl font-bold text-gold-400">{telemetry.etpGreywaterRecycledPercent}%</div>
            <span className="text-[10px] text-charcoal-300 block font-sans">Coaches Washed Today: {telemetry.coachesWashedToday}</span>
          </div>
        </div>
      )}

    </div>
  );
};
