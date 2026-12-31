import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { UndergroundFuelTank, FuelDispensationIndent, TankerDecantationLog } from '../../types/fuel';
import { FuelManagementService } from '../../services/fuelService';
import { 
  Fuel, 
  Gauge, 
  AlertTriangle, 
  CheckCircle2, 
  Plus, 
  Calendar, 
  Droplet, 
  Thermometer, 
  Truck, 
  FileText,
  Search,
  ArrowRight
} from 'lucide-react';

const INITIAL_TANKS: UndergroundFuelTank[] = [
  {
    id: 'tank-1',
    tankName: 'Underground Tank 1 (Main HSD Storage)',
    depotLocation: 'MGBS Depot Central Pump Bay',
    fuelGrade: 'BS_VI_HSD_DIESEL',
    totalCapacityLiters: 45000,
    currentStockLiters: 28450,
    dipstickLevelMm: 2180,
    waterBottomLevelMm: 0,
    fuelTemperatureCelsius: 29.4,
    standardDensityAt15C: 832.4,
    reorderLevelLiters: 10000,
    isLowStockAlert: false,
    lastDecantedAt: '2026-09-01T14:30:00Z',
  },
  {
    id: 'tank-2',
    tankName: 'Underground Tank 2 (Reserve HSD Storage)',
    depotLocation: 'MGBS Depot Reserve Bay',
    fuelGrade: 'BS_VI_HSD_DIESEL',
    totalCapacityLiters: 30000,
    currentStockLiters: 8900,
    dipstickLevelMm: 980,
    waterBottomLevelMm: 0,
    fuelTemperatureCelsius: 28.8,
    standardDensityAt15C: 833.1,
    reorderLevelLiters: 10000,
    isLowStockAlert: true,
    lastDecantedAt: '2026-08-25T11:00:00Z',
  },
  {
    id: 'tank-3',
    tankName: 'Above-Ground Tank 3 (AdBlue DEF Aqueous Urea)',
    depotLocation: 'BS-VI Environmental Station Bay 1',
    fuelGrade: 'ADBLUE_DEF_FLUID',
    totalCapacityLiters: 10000,
    currentStockLiters: 6800,
    dipstickLevelMm: 1650,
    waterBottomLevelMm: 0,
    fuelTemperatureCelsius: 27.2,
    standardDensityAt15C: 1090.0,
    reorderLevelLiters: 2500,
    isLowStockAlert: false,
    lastDecantedAt: '2026-08-28T16:00:00Z',
  },
];

const INITIAL_INDENTS: FuelDispensationIndent[] = [
  {
    id: 'ind-1',
    indentSlipNumber: 'IND-HSD-2026-98124',
    timestamp: '2026-09-03T05:30:00Z',
    busId: 'bus-1',
    busNumber: 'TS 09 UA 7788',
    tripCode: 'TRIP-HYD-VJA-001',
    fuelGrade: 'BS_VI_HSD_DIESEL',
    driverName: 'Ramesh Kumar',
    driverLicenseNumber: 'DL-TS-2015-884920',
    pumpDispenserNumber: 'Dispenser Unit 2 (Tokheim High-Flow)',
    pumpMeterStart: 489200.0,
    pumpMeterEnd: 489365.0,
    quantityDispensedLiters: 165.0,
    pricePerLiterInr: 96.50,
    totalCostInr: 15922.50,
    currentOdometerReadingKm: 248900,
    previousOdometerReadingKm: 248240,
    distanceCoveredKm: 660,
    calculatedMileageKmpl: 4.0,
    isMileageAbnormal: false,
    fuelPumpAttendant: 'S. Naresh (Depot Fuel Staff)',
    driverSignedOff: true,
    remarks: 'Pre-departure bunkering. AdBlue checked: 92%.',
  },
  {
    id: 'ind-2',
    indentSlipNumber: 'IND-HSD-2026-98125',
    timestamp: '2026-09-03T06:15:00Z',
    busId: 'bus-2',
    busNumber: 'TS 08 UB 9900',
    tripCode: 'TRIP-HYD-BLR-002',
    fuelGrade: 'BS_VI_HSD_DIESEL',
    driverName: 'Mohd. Shabbir',
    driverLicenseNumber: 'DL-TS-2012-771890',
    pumpDispenserNumber: 'Dispenser Unit 1 (Gilbarco Ultra)',
    pumpMeterStart: 312400.0,
    pumpMeterEnd: 312680.0,
    quantityDispensedLiters: 280.0,
    pricePerLiterInr: 96.50,
    totalCostInr: 27020.00,
    currentOdometerReadingKm: 312500,
    previousOdometerReadingKm: 311400,
    distanceCoveredKm: 1100,
    calculatedMileageKmpl: 3.93,
    isMileageAbnormal: false,
    fuelPumpAttendant: 'S. Naresh (Depot Fuel Staff)',
    driverSignedOff: true,
    remarks: 'Long distance bunkering for Bengaluru round trip.',
  },
];

export const DepotFuelStationView: React.FC = () => {
  const { buses, trips } = useStore();
  const [tanks, setTanks] = useState<UndergroundFuelTank[]>(INITIAL_TANKS);
  const [indents, setIndents] = useState<FuelDispensationIndent[]>(INITIAL_INDENTS);
  const [activeTab, setActiveTab] = useState<'dispense' | 'tanks' | 'indents_list'>('dispense');

  // Form State
  const [selectedBusId, setSelectedBusId] = useState(buses[0]?.id || '');
  const [driverName, setDriverName] = useState('Ramesh Kumar');
  const [currentOdo, setCurrentOdo] = useState(249560);
  const [prevOdo, setPrevOdo] = useState(248900);
  const [liters, setLiters] = useState(160);
  const [pumpUnit, setPumpUnit] = useState('Dispenser Unit 2 (Tokheim High-Flow)');
  const [fuelGrade, setFuelGrade] = useState<'BS_VI_HSD_DIESEL' | 'ADBLUE_DEF_FLUID'>('BS_VI_HSD_DIESEL');
  const [indentSuccess, setIndentSuccess] = useState<FuelDispensationIndent | null>(null);

  const targetBus = buses.find((b) => b.id === selectedBusId) || buses[0];
  const distanceKm = Math.max(0, currentOdo - prevOdo);
  const mileageAudit = FuelManagementService.evaluateMileage(distanceKm, liters);

  const pricePerLiter = fuelGrade === 'BS_VI_HSD_DIESEL' ? 96.50 : 54.00;
  const totalAmount = Math.round(liters * pricePerLiter * 100) / 100;

  const handleCreateIndent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetBus || liters <= 0) return;

    const newSlipNumber = `IND-${fuelGrade === 'BS_VI_HSD_DIESEL' ? 'HSD' : 'DEF'}-2026-${Math.floor(10000 + Math.random() * 90000)}`;

    const newIndent: FuelDispensationIndent = {
      id: `ind-${Date.now()}`,
      indentSlipNumber: newSlipNumber,
      timestamp: new Date().toISOString(),
      busId: targetBus.id,
      busNumber: targetBus.busNumber,
      tripCode: 'TRIP-HYD-VJA-001',
      fuelGrade,
      driverName,
      driverLicenseNumber: 'DL-TS-COMM-88910',
      pumpDispenserNumber: pumpUnit,
      pumpMeterStart: 489365.0,
      pumpMeterEnd: 489365.0 + liters,
      quantityDispensedLiters: liters,
      pricePerLiterInr: pricePerLiter,
      totalCostInr: totalAmount,
      currentOdometerReadingKm: currentOdo,
      previousOdometerReadingKm: prevOdo,
      distanceCoveredKm: distanceKm,
      calculatedMileageKmpl: mileageAudit.mileageKmpl,
      isMileageAbnormal: mileageAudit.status === 'abnormal_high_consumption',
      fuelPumpAttendant: 'S. Naresh (Depot Fuel Staff)',
      driverSignedOff: true,
      remarks: mileageAudit.message,
    };

    setIndents([newIndent, ...indents]);
    setIndentSuccess(newIndent);

    // Deduct from tank
    setTanks(tanks.map((t) => {
      if (t.fuelGrade === fuelGrade && t.currentStockLiters >= liters) {
        const remaining = t.currentStockLiters - liters;
        return {
          ...t,
          currentStockLiters: remaining,
          isLowStockAlert: remaining <= t.reorderLevelLiters,
        };
      }
      return t;
    }));
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-5 text-ivory-100">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Fuel className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Central Depot Fuel Dispensation & Underground Tank Telemetry
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            High-Speed Diesel (HSD) & AdBlue DEF automated metering, electronic indents & fleet mileage auditor
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('dispense'); setIndentSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'dispense'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Issue Fuel Indent
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('tanks'); setIndentSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'tanks'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Underground Tanks ({tanks.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('indents_list'); setIndentSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'indents_list'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Indent Audit Ledger ({indents.length})
          </button>
        </div>
      </div>

      {/* VIEW 1: Electronic Fuel Indent Form */}
      {activeTab === 'dispense' && (
        <form onSubmit={handleCreateIndent} className="space-y-4">
          {indentSuccess && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>ELECTRONIC FUEL INDENT DISPENSED: {indentSuccess.indentSlipNumber}</span>
              </div>
              <p>
                Successfully logged {indentSuccess.quantityDispensedLiters} Liters of {indentSuccess.fuelGrade.replace(/_/g, ' ')} for {indentSuccess.busNumber}. Total debit: <strong>₹{indentSuccess.totalCostInr.toLocaleString('en-IN')}</strong>. Mileage verified: <strong>{indentSuccess.calculatedMileageKmpl} km/L</strong>.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Bus & Driver Selection */}
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Vehicle & Captain Credentials
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Select Bus from Fleet</label>
                <select
                  value={selectedBusId}
                  onChange={(e) => setSelectedBusId(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono focus:outline-none focus:border-gold-500"
                >
                  {buses.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.busNumber} &bull; {b.busType} ({b.operatorName})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Authorized Driver / Captain</label>
                <input
                  type="text"
                  value={driverName}
                  onChange={(e) => setDriverName(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Fuel Grade</label>
                  <select
                    value={fuelGrade}
                    onChange={(e) => setFuelGrade(e.target.value as any)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  >
                    <option value="BS_VI_HSD_DIESEL">BS-VI HSD Diesel (₹96.50/L)</option>
                    <option value="ADBLUE_DEF_FLUID">AdBlue DEF Exhaust Fluid (₹54.00/L)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Dispenser Unit</label>
                  <select
                    value={pumpUnit}
                    onChange={(e) => setPumpUnit(e.target.value)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  >
                    <option value="Dispenser Unit 1 (Gilbarco Ultra)">Pump 1 (Gilbarco Ultra)</option>
                    <option value="Dispenser Unit 2 (Tokheim High-Flow)">Pump 2 (Tokheim High-Flow)</option>
                    <option value="Dispenser Unit 3 (AdBlue High-Precision)">Pump 3 (AdBlue DEF)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Odometer & Mileage Auditor */}
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Odometer Telemetry & Bunkering Quantity
              </h3>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Current Odometer (km)</label>
                  <input
                    type="number"
                    value={currentOdo}
                    onChange={(e) => setCurrentOdo(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Previous Bunkering Odo</label>
                  <input
                    type="number"
                    value={prevOdo}
                    onChange={(e) => setPrevOdo(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Quantity Dispensed (Liters)</label>
                <input
                  type="number"
                  value={liters}
                  onChange={(e) => setLiters(Number(e.target.value))}
                  min={10}
                  max={500}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono font-bold"
                />
              </div>

              {/* Real-time Mileage Audit Strip */}
              <div className={`p-3 rounded-lg border text-xs font-mono space-y-1 ${
                mileageAudit.status === 'optimal'
                  ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300'
                  : mileageAudit.status === 'abnormal_high_consumption'
                  ? 'bg-red-950/40 border-red-800 text-red-300'
                  : 'bg-charcoal-900 border-charcoal-800 text-charcoal-300'
              }`}>
                <div className="flex justify-between font-bold">
                  <span>Distance Run: {distanceKm} km</span>
                  <span>Calculated Mileage: {mileageAudit.mileageKmpl} km/L</span>
                </div>
                <div className="text-[10px]">{mileageAudit.message}</div>
              </div>
            </div>

          </div>

          {/* Cost Summary & Indent Submission */}
          <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <div>
              Rate: <span className="text-gold-400 font-bold">₹{pricePerLiter}/L</span> &bull; Liters: <span className="text-ivory-100 font-bold">{liters} L</span>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-sm font-black text-emerald-400">
                Total Amount: ₹{totalAmount.toLocaleString('en-IN')}
              </span>

              <button
                type="submit"
                className="px-6 py-2 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Issue & Authorize Bunkering Indent</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* VIEW 2: Underground Tank Gauges */}
      {activeTab === 'tanks' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tanks.map((tank) => {
            const stockPercent = Math.round((tank.currentStockLiters / tank.totalCapacityLiters) * 100);

            return (
              <div
                key={tank.id}
                className="p-5 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-4"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs font-bold text-gold-400 font-mono">{tank.fuelGrade.replace(/_/g, ' ')}</span>
                    <h4 className="text-sm font-bold text-ivory-100 mt-0.5">{tank.tankName}</h4>
                    <div className="text-[10px] text-charcoal-400 font-mono">{tank.depotLocation}</div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                    tank.isLowStockAlert
                      ? 'bg-red-950 text-red-400 border border-red-800 animate-pulse'
                      : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                  }`}>
                    {tank.isLowStockAlert ? 'LOW REORDER' : 'NORMAL'}
                  </span>
                </div>

                {/* Visual Gauge */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-charcoal-400">Current Stock:</span>
                    <strong className="text-ivory-100">{tank.currentStockLiters.toLocaleString('en-IN')} / {tank.totalCapacityLiters.toLocaleString('en-IN')} L</strong>
                  </div>

                  <div className="w-full bg-charcoal-800 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        stockPercent < 25
                          ? 'bg-red-500'
                          : stockPercent < 40
                          ? 'bg-amber-400'
                          : 'bg-gradient-to-r from-emerald-500 to-teal-400'
                      }`}
                      style={{ width: `${stockPercent}%` }}
                    />
                  </div>

                  <div className="flex justify-between text-[10px] font-mono text-charcoal-400">
                    <span>{stockPercent}% Capacity</span>
                    <span>Reorder Threshold: {tank.reorderLevelLiters.toLocaleString('en-IN')} L</span>
                  </div>
                </div>

                {/* Telemetry Measurements */}
                <div className="grid grid-cols-2 gap-2 p-3 rounded-lg bg-charcoal-900 text-xs font-mono text-charcoal-300">
                  <div>
                    <span className="text-[10px] text-charcoal-500 block">Dipstick Level:</span>
                    <span className="font-bold text-ivory-100">{tank.dipstickLevelMm} mm</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-charcoal-500 block">Temperature:</span>
                    <span className="font-bold text-ivory-100">{tank.fuelTemperatureCelsius}°C</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-charcoal-500 block">Water Bottom:</span>
                    <span className="font-bold text-emerald-400">{tank.waterBottomLevelMm} mm (Zero)</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-charcoal-500 block">Density @ 15°C:</span>
                    <span className="font-bold text-ivory-100">{tank.standardDensityAt15C} kg/m³</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW 3: Indents Audit Ledger */}
      {activeTab === 'indents_list' && (
        <div className="space-y-3">
          <div className="overflow-x-auto rounded-xl border border-charcoal-800">
            <table className="min-w-full divide-y divide-charcoal-800 text-xs font-mono">
              <thead className="bg-charcoal-950 text-charcoal-400 uppercase text-[10px]">
                <tr>
                  <th className="p-3 text-left">Slip Number</th>
                  <th className="p-3 text-left">Bus Number</th>
                  <th className="p-3 text-left">Driver</th>
                  <th className="p-3 text-right">Liters</th>
                  <th className="p-3 text-right">Total (₹)</th>
                  <th className="p-3 text-right">Distance</th>
                  <th className="p-3 text-right">Mileage</th>
                  <th className="p-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-800 bg-charcoal-900/60">
                {indents.map((ind) => (
                  <tr key={ind.id} className="hover:bg-charcoal-850/50">
                    <td className="p-3 text-gold-400 font-bold">{ind.indentSlipNumber}</td>
                    <td className="p-3 text-ivory-100 font-bold">{ind.busNumber}</td>
                    <td className="p-3 text-charcoal-300 font-sans">{ind.driverName}</td>
                    <td className="p-3 text-right text-ivory-100 font-bold">{ind.quantityDispensedLiters} L</td>
                    <td className="p-3 text-right text-emerald-400 font-bold">₹{ind.totalCostInr.toLocaleString('en-IN')}</td>
                    <td className="p-3 text-right text-charcoal-300">{ind.distanceCoveredKm} km</td>
                    <td className={`p-3 text-right font-bold ${
                      ind.isMileageAbnormal ? 'text-red-400' : 'text-emerald-400'
                    }`}>
                      {ind.calculatedMileageKmpl} km/L
                    </td>
                    <td className="p-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                        ind.isMileageAbnormal ? 'bg-red-950 text-red-400' : 'bg-emerald-950 text-emerald-400'
                      }`}>
                        {ind.isMileageAbnormal ? 'FLAGGED' : 'PASSED'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
