import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { TyreAsset, WheelPosition, TyreInspectionLog } from '../../types/tyres';
import { TyreManagementService } from '../../services/tyreService';
import { 
  CircleDot, 
  Disc, 
  CheckCircle2, 
  AlertTriangle, 
  Plus, 
  Wrench, 
  Search, 
  ArrowRight,
  TrendingDown,
  RotateCw,
  Clock,
  Zap,
  Activity,
  ShieldCheck
} from 'lucide-react';

const INITIAL_TYRES: TyreAsset[] = [
  {
    id: 'tyre-1',
    serialNumber: 'MICH-XMULTI-88120',
    brand: 'Michelin',
    modelPattern: 'X MultiWay 3D XZE',
    sizeSpecification: '295/80 R22.5',
    mountedBusId: 'bus-1',
    mountedBusNumber: 'TS 09 UA 7788',
    currentWheelPosition: 'FRONT_LEFT_STEER',
    currentTreadDepthMm: 11.4,
    initialTreadDepthMm: 16.0,
    currentPressurePsi: 118,
    recommendedPressurePsi: 120,
    totalKmRun: 58000,
    currentCycleKmRun: 58000,
    retreadStage: 'ORIGINAL_FACTORY_NEW',
    purchaseCostInr: 28500,
    retreadingCumulativeCostInr: 0,
    costPerKmInr: 0.49,
    isWearCritical: false,
    isPressureAbnormal: false,
    mountedDate: '2026-03-10',
  },
  {
    id: 'tyre-2',
    serialNumber: 'MICH-XMULTI-88121',
    brand: 'Michelin',
    modelPattern: 'X MultiWay 3D XZE',
    sizeSpecification: '295/80 R22.5',
    mountedBusId: 'bus-1',
    mountedBusNumber: 'TS 09 UA 7788',
    currentWheelPosition: 'FRONT_RIGHT_STEER',
    currentTreadDepthMm: 11.2,
    initialTreadDepthMm: 16.0,
    currentPressurePsi: 119,
    recommendedPressurePsi: 120,
    totalKmRun: 58000,
    currentCycleKmRun: 58000,
    retreadStage: 'ORIGINAL_FACTORY_NEW',
    purchaseCostInr: 28500,
    retreadingCumulativeCostInr: 0,
    costPerKmInr: 0.49,
    isWearCritical: false,
    isPressureAbnormal: false,
    mountedDate: '2026-03-10',
  },
  {
    id: 'tyre-3',
    serialNumber: 'BRDG-R150-77410',
    brand: 'Bridgestone',
    modelPattern: 'R150 Premium Radial',
    sizeSpecification: '295/80 R22.5',
    mountedBusId: 'bus-1',
    mountedBusNumber: 'TS 09 UA 7788',
    currentWheelPosition: 'REAR_LEFT_OUTER_DRIVE',
    currentTreadDepthMm: 4.8,
    initialTreadDepthMm: 16.0,
    currentPressurePsi: 121,
    recommendedPressurePsi: 120,
    totalKmRun: 142000,
    currentCycleKmRun: 62000,
    retreadStage: 'RETREAD_STAGE_1_COLD_PROCURED',
    purchaseCostInr: 26000,
    retreadingCumulativeCostInr: 6500,
    costPerKmInr: 0.23,
    isWearCritical: false,
    isPressureAbnormal: false,
    mountedDate: '2025-11-15',
  },
  {
    id: 'tyre-4',
    serialNumber: 'BRDG-R150-77411',
    brand: 'Bridgestone',
    modelPattern: 'R150 Premium Radial',
    sizeSpecification: '295/80 R22.5',
    mountedBusId: 'bus-1',
    mountedBusNumber: 'TS 09 UA 7788',
    currentWheelPosition: 'REAR_LEFT_INNER_DRIVE',
    currentTreadDepthMm: 3.2,
    initialTreadDepthMm: 16.0,
    currentPressurePsi: 104,
    recommendedPressurePsi: 120,
    totalKmRun: 156000,
    currentCycleKmRun: 76000,
    retreadStage: 'RETREAD_STAGE_1_COLD_PROCURED',
    purchaseCostInr: 26000,
    retreadingCumulativeCostInr: 6500,
    costPerKmInr: 0.21,
    isWearCritical: true, // Under 4.0 mm
    isPressureAbnormal: true, // < 105 PSI
    mountedDate: '2025-10-01',
  },
  {
    id: 'tyre-5',
    serialNumber: 'APOL-ENDU-99014',
    brand: 'Apollo',
    modelPattern: 'EnduRace RA',
    sizeSpecification: '295/80 R22.5',
    mountedBusId: 'bus-1',
    mountedBusNumber: 'TS 09 UA 7788',
    currentWheelPosition: 'REAR_RIGHT_INNER_DRIVE',
    currentTreadDepthMm: 7.6,
    initialTreadDepthMm: 16.0,
    currentPressurePsi: 120,
    recommendedPressurePsi: 120,
    totalKmRun: 95000,
    currentCycleKmRun: 95000,
    retreadStage: 'ORIGINAL_FACTORY_NEW',
    purchaseCostInr: 24500,
    retreadingCumulativeCostInr: 0,
    costPerKmInr: 0.26,
    isWearCritical: false,
    isPressureAbnormal: false,
    mountedDate: '2026-01-20',
  },
  {
    id: 'tyre-6',
    serialNumber: 'APOL-ENDU-99015',
    brand: 'Apollo',
    modelPattern: 'EnduRace RA',
    sizeSpecification: '295/80 R22.5',
    mountedBusId: 'bus-1',
    mountedBusNumber: 'TS 09 UA 7788',
    currentWheelPosition: 'REAR_RIGHT_OUTER_DRIVE',
    currentTreadDepthMm: 7.2,
    initialTreadDepthMm: 16.0,
    currentPressurePsi: 119,
    recommendedPressurePsi: 120,
    totalKmRun: 95000,
    currentCycleKmRun: 95000,
    retreadStage: 'ORIGINAL_FACTORY_NEW',
    purchaseCostInr: 24500,
    retreadingCumulativeCostInr: 0,
    costPerKmInr: 0.26,
    isWearCritical: false,
    isPressureAbnormal: false,
    mountedDate: '2026-01-20',
  },
  {
    id: 'tyre-7',
    serialNumber: 'MRF-STEEL-44810',
    brand: 'MRF',
    modelPattern: 'Steel Muscle S3C8',
    sizeSpecification: '295/80 R22.5',
    mountedBusId: 'bus-1',
    mountedBusNumber: 'TS 09 UA 7788',
    currentWheelPosition: 'TAG_LEFT_AXLE',
    currentTreadDepthMm: 8.9,
    initialTreadDepthMm: 16.0,
    currentPressurePsi: 115,
    recommendedPressurePsi: 115,
    totalKmRun: 82000,
    currentCycleKmRun: 82000,
    retreadStage: 'ORIGINAL_FACTORY_NEW',
    purchaseCostInr: 23800,
    retreadingCumulativeCostInr: 0,
    costPerKmInr: 0.29,
    isWearCritical: false,
    isPressureAbnormal: false,
    mountedDate: '2026-02-14',
  },
  {
    id: 'tyre-8',
    serialNumber: 'MRF-STEEL-44811',
    brand: 'MRF',
    modelPattern: 'Steel Muscle S3C8',
    sizeSpecification: '295/80 R22.5',
    mountedBusId: 'bus-1',
    mountedBusNumber: 'TS 09 UA 7788',
    currentWheelPosition: 'TAG_RIGHT_AXLE',
    currentTreadDepthMm: 8.7,
    initialTreadDepthMm: 16.0,
    currentPressurePsi: 116,
    recommendedPressurePsi: 115,
    totalKmRun: 82000,
    currentCycleKmRun: 82000,
    retreadStage: 'ORIGINAL_FACTORY_NEW',
    purchaseCostInr: 23800,
    retreadingCumulativeCostInr: 0,
    costPerKmInr: 0.29,
    isWearCritical: false,
    isPressureAbnormal: false,
    mountedDate: '2026-02-14',
  },
];

export const TyreAssetManager: React.FC = () => {
  const { buses } = useStore();
  const [tyres, setTyres] = useState<TyreAsset[]>(INITIAL_TYRES);
  const [selectedBusNumber, setSelectedBusNumber] = useState('TS 09 UA 7788');
  const [selectedTyreId, setSelectedTyreId] = useState<string>(INITIAL_TYRES[0].id);
  const [activeTab, setActiveTab] = useState<'chassis_diagram' | 'inventory' | 'register_tyre'>('chassis_diagram');
  const [searchQuery, setSearchQuery] = useState('');

  // Register Form State
  const [serialNum, setSerialNum] = useState('');
  const [brand, setBrand] = useState<'Michelin' | 'Bridgestone' | 'Apollo' | 'MRF' | 'JK Tyre'>('Michelin');
  const [model, setModel] = useState('X MultiWay 3D XZE');
  const [mountPos, setMountPos] = useState<WheelPosition>('SPARE_STEPNEY');
  const [treadMm, setTreadMm] = useState(16.0);
  const [costInr, setCostInr] = useState(28500);
  const [regSuccess, setRegSuccess] = useState<TyreAsset | null>(null);

  const selectedTyre = tyres.find((t) => t.id === selectedTyreId) || tyres[0];
  const busTyres = tyres.filter((t) => t.mountedBusNumber === selectedBusNumber);

  const handleRegisterTyre = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serialNum) return;

    const newTyre: TyreAsset = {
      id: `tyre-${Date.now()}`,
      serialNumber: serialNum,
      brand,
      modelPattern: model,
      sizeSpecification: '295/80 R22.5',
      mountedBusNumber: selectedBusNumber,
      currentWheelPosition: mountPos,
      currentTreadDepthMm: Number(treadMm),
      initialTreadDepthMm: Number(treadMm),
      currentPressurePsi: 120,
      recommendedPressurePsi: 120,
      totalKmRun: 0,
      currentCycleKmRun: 0,
      retreadStage: 'ORIGINAL_FACTORY_NEW',
      purchaseCostInr: Number(costInr),
      retreadingCumulativeCostInr: 0,
      costPerKmInr: 0,
      isWearCritical: false,
      isPressureAbnormal: false,
      mountedDate: new Date().toISOString().split('T')[0],
    };

    setTyres([newTyre, ...tyres]);
    setRegSuccess(newTyre);
    setSerialNum('');
  };

  const getTyreAtPos = (pos: WheelPosition) => {
    return busTyres.find((t) => t.currentWheelPosition === pos);
  };

  const renderWheelBox = (pos: WheelPosition, label: string) => {
    const t = getTyreAtPos(pos);
    const isSelected = t && t.id === selectedTyre?.id;

    if (!t) {
      return (
        <div className="p-3 rounded-xl border border-dashed border-charcoal-700 bg-charcoal-950/40 text-center text-xs font-mono text-charcoal-500">
          <div>{label}</div>
          <div className="text-[10px] text-charcoal-600 mt-1">Empty Hub</div>
        </div>
      );
    }

    const wear = TyreManagementService.evaluateTyreStatus(t.currentTreadDepthMm, t.currentPressurePsi);

    return (
      <button
        type="button"
        onClick={() => setSelectedTyreId(t.id)}
        className={`w-full p-3 rounded-xl border text-left transition ${
          isSelected
            ? 'border-gold-400 bg-charcoal-900 shadow-lg ring-1 ring-gold-400/50'
            : wear.wearStatus === 'CRITICAL_LEGAL_LIMIT' || wear.pressureStatus !== 'OPTIMAL'
            ? 'border-red-700/80 bg-red-950/20 hover:bg-charcoal-900'
            : 'border-charcoal-800 bg-charcoal-950 hover:bg-charcoal-900'
        }`}
      >
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="font-bold text-ivory-100">{label}</span>
          <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold ${
            t.currentPressurePsi < 110 ? 'bg-red-950 text-red-400' : 'bg-charcoal-800 text-gold-400'
          }`}>
            {t.currentPressurePsi} PSI
          </span>
        </div>

        <div className="text-[11px] font-mono text-charcoal-300 mt-1 truncate">
          {t.serialNumber.split('-')[0]}-{t.serialNumber.split('-')[1]}
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono mt-1.5 pt-1.5 border-t border-charcoal-800">
          <span className="text-charcoal-400">Tread:</span>
          <span className={`font-bold ${
            t.currentTreadDepthMm <= 4.0 ? 'text-red-400' : 'text-emerald-400'
          }`}>
            {t.currentTreadDepthMm} mm
          </span>
        </div>
      </button>
    );
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Disc className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Commercial Fleet Tyre Asset Lifecycle, Pressure & Retread Manager
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Multi-axle chassis wheel position mapping, tread depth gauges, CPKM telemetry & cold retreading cycles
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('chassis_diagram'); setRegSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'chassis_diagram'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Chassis Wheel Radar
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('inventory'); setRegSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'inventory'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Tyre Ledger ({tyres.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('register_tyre'); setRegSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'register_tyre'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Mount / Register Tyre</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Multi-Axle Chassis Wheel Radar */}
      {activeTab === 'chassis_diagram' && (
        <div className="space-y-6">
          
          {/* Bus Selector */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800 text-xs font-mono">
            <span className="text-charcoal-400">Select Coach to Inspect:</span>
            <div className="flex items-center space-x-2">
              <span className="text-gold-400 font-bold">{selectedBusNumber}</span>
              <span className="text-charcoal-500">&bull; Volvo 9600 B11R 6x2 Multi-Axle (8 Wheels + Spare)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Chassis Wheel Layout Visualizer */}
            <div className="lg:col-span-2 p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-5">
              <div className="text-center pb-2 border-b border-charcoal-800 text-xs font-mono font-bold text-gold-400 uppercase tracking-widest">
                FRONT STEER AXLE (CABIN / DIRECTIONAL)
              </div>

              {/* Axle 1: Front Steer */}
              <div className="grid grid-cols-2 gap-8 px-4 sm:px-12">
                {renderWheelBox('FRONT_LEFT_STEER', 'FL (Front Left Steer)')}
                {renderWheelBox('FRONT_RIGHT_STEER', 'FR (Front Right Steer)')}
              </div>

              <div className="text-center py-1 text-[11px] font-mono text-charcoal-500">
                &mdash;&mdash; Underfloor Luggage Belly Hold Section &mdash;&mdash;
              </div>

              {/* Axle 2: Rear Dual Drive Axle */}
              <div className="text-center pb-1 text-xs font-mono font-bold text-ivory-200 uppercase tracking-wider">
                AXLE 2: DUAL REAR DRIVE AXLE (ENGINE POWER TORQUE)
              </div>
              <div className="grid grid-cols-4 gap-2 sm:gap-4 px-2">
                {renderWheelBox('REAR_LEFT_OUTER_DRIVE', 'RL Outer')}
                {renderWheelBox('REAR_LEFT_INNER_DRIVE', 'RL Inner')}
                {renderWheelBox('REAR_RIGHT_INNER_DRIVE', 'RR Inner')}
                {renderWheelBox('REAR_RIGHT_OUTER_DRIVE', 'RR Outer')}
              </div>

              {/* Axle 3: Tag / Trailing Axle */}
              <div className="text-center pt-2 pb-1 text-xs font-mono font-bold text-ivory-200 uppercase tracking-wider">
                AXLE 3: REAR TAG / DEAD AXLE (LOAD CARRIER)
              </div>
              <div className="grid grid-cols-2 gap-8 px-4 sm:px-12">
                {renderWheelBox('TAG_LEFT_AXLE', 'TL (Tag Left)')}
                {renderWheelBox('TAG_RIGHT_AXLE', 'TR (Tag Right)')}
              </div>
            </div>

            {/* Selected Wheel Detailed Diagnostic Panel */}
            {selectedTyre && (
              <div className="p-5 rounded-2xl bg-charcoal-950 border border-gold-500/40 space-y-4 text-xs font-mono">
                <div className="border-b border-charcoal-800 pb-2.5">
                  <span className="text-[10px] uppercase text-gold-400 font-bold block">
                    Wheel Telemetry Diagnostic
                  </span>
                  <h3 className="text-base font-bold text-ivory-100 mt-0.5">
                    {TyreManagementService.getPositionLabel(selectedTyre.currentWheelPosition)}
                  </h3>
                  <div className="text-[11px] text-charcoal-400 mt-0.5">
                    Serial: <strong className="text-gold-400">{selectedTyre.serialNumber}</strong>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-charcoal-400">Brand & Pattern:</span>
                    <strong className="text-ivory-100">{selectedTyre.brand} {selectedTyre.modelPattern}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal-400">Size:</span>
                    <strong className="text-ivory-100">{selectedTyre.sizeSpecification}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal-400">Cold Pressure:</span>
                    <strong className={`font-bold ${
                      selectedTyre.currentPressurePsi < 110 ? 'text-red-400' : 'text-emerald-400'
                    }`}>
                      {selectedTyre.currentPressurePsi} PSI (Target: 120)
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal-400">Current Tread Depth:</span>
                    <strong className={`font-bold ${
                      selectedTyre.currentTreadDepthMm <= 4.0 ? 'text-red-400' : 'text-emerald-400'
                    }`}>
                      {selectedTyre.currentTreadDepthMm} mm / 16.0 mm
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal-400">Remaining Safe Km:</span>
                    <strong className="text-gold-400 font-bold">
                      {TyreManagementService.calculateRemainingKm(selectedTyre.currentTreadDepthMm).toLocaleString('en-IN')} km
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal-400">Retread Lifecycle:</span>
                    <span className="text-ivory-200 font-bold">{selectedTyre.retreadStage.replace(/_/g, ' ')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal-400">Cost Per Km (CPKM):</span>
                    <strong className="text-emerald-400 font-bold">₹{selectedTyre.costPerKmInr} / km</strong>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-[11px] text-charcoal-300 space-y-1">
                  <div className="text-gold-400 font-bold">Depot Maintenance Advisory:</div>
                  {selectedTyre.currentTreadDepthMm <= 4.0 ? (
                    <p className="text-red-300">
                      Tread depth is below 4.0 mm! Schedule demounting for Cold Procured Retreading before casing cord damage occurs.
                    </p>
                  ) : (
                    <p className="text-emerald-300">
                      Tread and casing are within optimal highway cruise parameters. Next rotation scheduled at 75,000 km.
                    </p>
                  )}
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* VIEW 2: Fleet Tyre Inventory Table */}
      {activeTab === 'inventory' && (
        <div className="space-y-4">
          <div className="overflow-x-auto rounded-xl border border-charcoal-800">
            <table className="min-w-full divide-y divide-charcoal-800 text-xs font-mono">
              <thead className="bg-charcoal-950 text-charcoal-400 uppercase text-[10px]">
                <tr>
                  <th className="p-3 text-left">Serial Number</th>
                  <th className="p-3 text-left">Brand & Model</th>
                  <th className="p-3 text-left">Bus & Position</th>
                  <th className="p-3 text-right">Tread (mm)</th>
                  <th className="p-3 text-right">PSI</th>
                  <th className="p-3 text-right">Total Km</th>
                  <th className="p-3 text-right">CPKM (₹)</th>
                  <th className="p-3 text-center">Lifecycle Stage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-800 bg-charcoal-900/60">
                {tyres.map((t) => (
                  <tr key={t.id} className="hover:bg-charcoal-850/50">
                    <td className="p-3 text-gold-400 font-bold">{t.serialNumber}</td>
                    <td className="p-3 text-ivory-100 font-sans">{t.brand} {t.modelPattern}</td>
                    <td className="p-3 text-charcoal-300">
                      {t.mountedBusNumber || 'Yard'} &bull; {t.currentWheelPosition.split('_')[0]}
                    </td>
                    <td className={`p-3 text-right font-bold ${
                      t.currentTreadDepthMm <= 4.0 ? 'text-red-400' : 'text-emerald-400'
                    }`}>
                      {t.currentTreadDepthMm} mm
                    </td>
                    <td className={`p-3 text-right font-bold ${
                      t.currentPressurePsi < 110 ? 'text-red-400' : 'text-ivory-100'
                    }`}>
                      {t.currentPressurePsi} PSI
                    </td>
                    <td className="p-3 text-right text-ivory-100">{t.totalKmRun.toLocaleString('en-IN')} km</td>
                    <td className="p-3 text-right text-emerald-400 font-bold">₹{t.costPerKmInr}</td>
                    <td className="p-3 text-center">
                      <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-charcoal-800 text-charcoal-300">
                        {t.retreadStage.split('_')[0]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 3: Register / Mount New Tyre Form */}
      {activeTab === 'register_tyre' && (
        <form onSubmit={handleRegisterTyre} className="space-y-4">
          {regSuccess && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>TYRE ASSET REGISTERED: {regSuccess.serialNumber}</span>
              </div>
              <p>
                Successfully logged new {regSuccess.brand} radial tyre. Positioned at <strong>{regSuccess.currentWheelPosition}</strong> on {regSuccess.mountedBusNumber}. Initial usable life: <strong>{TyreManagementService.calculateRemainingKm(regSuccess.currentTreadDepthMm).toLocaleString('en-IN')} km</strong>.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Tyre Manufacturer & Serial Identification
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Tyre Serial Number (Side Wall Embossed)</label>
                <input
                  type="text"
                  value={serialNum}
                  onChange={(e) => setSerialNum(e.target.value)}
                  required
                  placeholder="e.g. MICH-XMULTI-99210"
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono uppercase focus:outline-none focus:border-gold-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Manufacturer Brand</label>
                  <select
                    value={brand}
                    onChange={(e) => setBrand(e.target.value as any)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  >
                    <option value="Michelin">Michelin India</option>
                    <option value="Bridgestone">Bridgestone</option>
                    <option value="Apollo">Apollo Tyres</option>
                    <option value="MRF">MRF Ltd</option>
                    <option value="JK Tyre">JK Tyre & Industries</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Tread Pattern Model</label>
                  <input
                    type="text"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Purchase Invoice Cost (INR)</label>
                <input
                  type="number"
                  value={costInr}
                  onChange={(e) => setCostInr(Number(e.target.value))}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono font-bold"
                />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Chassis Wheel Hub Assignment & Inspection
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Mount On Wheel Hub Position</label>
                <select
                  value={mountPos}
                  onChange={(e) => setMountPos(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="FRONT_LEFT_STEER">Front Left Steer (FL)</option>
                  <option value="FRONT_RIGHT_STEER">Front Right Steer (FR)</option>
                  <option value="REAR_LEFT_OUTER_DRIVE">Rear Left Outer Drive (RLO)</option>
                  <option value="REAR_LEFT_INNER_DRIVE">Rear Left Inner Drive (RLI)</option>
                  <option value="REAR_RIGHT_INNER_DRIVE">Rear Right Inner Drive (RRI)</option>
                  <option value="REAR_RIGHT_OUTER_DRIVE">Rear Right Outer Drive (RRO)</option>
                  <option value="TAG_LEFT_AXLE">Tag Axle Left (TL)</option>
                  <option value="TAG_RIGHT_AXLE">Tag Axle Right (TR)</option>
                  <option value="SPARE_STEPNEY">Carrier Spare (Stepney)</option>
                  <option value="DEPOT_YARD_UNASSIGNED">Depot Yard Inventory</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">New Tread Depth (mm)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={treadMm}
                    onChange={(e) => setTreadMm(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Cold Pressure (PSI)</label>
                  <input
                    type="number"
                    defaultValue={120}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-charcoal-900 text-[11px] font-mono text-charcoal-300">
                Assigned to Coach: <strong className="text-gold-400">{selectedBusNumber}</strong> &bull; Size: 295/80 R22.5 Tubeless Radial
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-2"
            >
              <Disc className="w-4 h-4 text-gold-400" />
              <span>Register Tyre & Authorize Depot Wheel Mounting</span>
            </button>
          </div>
        </form>
      )}

    </div>
  );
};
