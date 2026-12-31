import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { WashBayTask, LinenLaundryExchange, WashCategory, WashTaskStatus } from '../../types/wash';
import { DepotWashService } from '../../services/washService';
import { 
  Sparkles, 
  Droplet, 
  CheckCircle2, 
  AlertTriangle, 
  Search, 
  Plus, 
  Star, 
  ShieldCheck, 
  Wind, 
  RefreshCw, 
  Clock, 
  Truck, 
  Gauge, 
  Layers,
  Award,
  Zap
} from 'lucide-react';

const INITIAL_TASKS: WashBayTask[] = [
  {
    id: 'wash-1',
    jobCardNumber: 'WSH-2026-0811',
    busVehicleNumber: 'TS 09 UA 7788',
    bayNumber: 'BAY_1_AUTOMATED_GANTRY',
    washCategory: 'FULL_EXTERIOR_GANTRY_WASH',
    supervisorName: 'P. Balakrishna (Bay Head)',
    cleaningOperator: 'Anji & Team (Unit A)',
    recycledWaterLitres: 420,
    freshWaterLitres: 65,
    activeFoamConcentrateLitres: 4.5,
    ozoneDisinfectionDone: true,
    pestInspectionDone: true,
    qualityRatingStars: 5,
    status: 'QUALITY_INSPECTION_PASSED',
    startedAt: '2026-09-03 15:10 IST',
    completedAt: '2026-09-03 15:35 IST',
    remarks: 'Exterior mirror glass polished, bug splatter removed from front windshield. Passed 5-star gate audit.',
  },
  {
    id: 'wash-2',
    jobCardNumber: 'WSH-2026-0812',
    busVehicleNumber: 'TS 08 UB 9900',
    bayNumber: 'BAY_2_UNDERBODY_PRESSURE_JET',
    washCategory: 'UNDERBODY_CHASSIS_DEGREASING',
    supervisorName: 'P. Balakrishna (Bay Head)',
    cleaningOperator: 'Mahesh Kumar',
    recycledWaterLitres: 550,
    freshWaterLitres: 80,
    activeFoamConcentrateLitres: 6.0,
    ozoneDisinfectionDone: false,
    pestInspectionDone: true,
    qualityRatingStars: 4,
    status: 'IN_PROGRESS_ACTIVE_CYCLE',
    startedAt: '2026-09-03 15:25 IST',
    remarks: 'Post-monsoon highway mud cake removal from suspension air bellows and differential casing.',
  },
  {
    id: 'wash-3',
    jobCardNumber: 'WSH-2026-0813',
    busVehicleNumber: 'TS 07 UB 1122',
    bayNumber: 'BAY_3_INTERIOR_OZONE_DETAILING',
    washCategory: 'SLEEPER_LINEN_CHANGE_STEAM_DETAIL',
    supervisorName: 'Pooja Reddy (Hygiene Auditor)',
    cleaningOperator: 'Laxmi Housekeeping',
    recycledWaterLitres: 120,
    freshWaterLitres: 40,
    activeFoamConcentrateLitres: 2.0,
    ozoneDisinfectionDone: true,
    pestInspectionDone: true,
    qualityRatingStars: 5,
    status: 'QUALITY_INSPECTION_PASSED',
    startedAt: '2026-09-03 14:00 IST',
    completedAt: '2026-09-03 14:50 IST',
    remarks: 'Full 30-berth linen replaced with sealed steam-sanitized sets. Ozone generator run for 20 mins.',
  },
];

const INITIAL_LINEN: LinenLaundryExchange[] = [
  {
    id: 'linen-1',
    batchReference: 'LND-2026-0814',
    busVehicleNumber: 'TS 09 UA 7788',
    laundryVendor: 'Apex Commercial Steam Laundry Ltd',
    exchangeDate: '2026-09-03',
    blanketsIssuedFresh: 30,
    blanketsReturnedSoiled: 30,
    bedsheetsIssuedFresh: 30,
    bedsheetsReturnedSoiled: 30,
    pillowCoversIssuedFresh: 30,
    pillowCoversReturnedSoiled: 30,
    disposableHeadrestsReplaced: 30,
    damagedRejectedCount: 1,
    vendorCostInr: 1850,
    hygieneInspector: 'Pooja Reddy (Hygiene Auditor)',
  },
  {
    id: 'linen-2',
    batchReference: 'LND-2026-0815',
    busVehicleNumber: 'TS 08 UB 9900',
    laundryVendor: 'Apex Commercial Steam Laundry Ltd',
    exchangeDate: '2026-09-03',
    blanketsIssuedFresh: 36,
    blanketsReturnedSoiled: 36,
    bedsheetsIssuedFresh: 36,
    bedsheetsReturnedSoiled: 36,
    pillowCoversIssuedFresh: 36,
    pillowCoversReturnedSoiled: 36,
    disposableHeadrestsReplaced: 36,
    damagedRejectedCount: 0,
    vendorCostInr: 2200,
    hygieneInspector: 'Pooja Reddy (Hygiene Auditor)',
  },
];

export const DepotWashSanitizationManager: React.FC = () => {
  const { buses } = useStore();
  const [tasks, setTasks] = useState<WashBayTask[]>(INITIAL_TASKS);
  const [linenBatches, setLinenBatches] = useState<LinenLaundryExchange[]>(INITIAL_LINEN);
  const [activeTab, setActiveTab] = useState<'bays' | 'tasks_log' | 'new_task' | 'linen'>('bays');
  const [searchQuery, setSearchQuery] = useState('');

  // New Wash Task State
  const [targetBus, setTargetBus] = useState('TS 09 UA 7788');
  const [bayChoice, setBayChoice] = useState<'BAY_1_AUTOMATED_GANTRY' | 'BAY_2_UNDERBODY_PRESSURE_JET' | 'BAY_3_INTERIOR_OZONE_DETAILING'>('BAY_1_AUTOMATED_GANTRY');
  const [categoryChoice, setCategoryChoice] = useState<WashCategory>('FULL_EXTERIOR_GANTRY_WASH');
  const [supervisor, setSupervisor] = useState('P. Balakrishna');
  const [operator, setOperator] = useState('Anji & Team');
  const [foamAmount, setFoamAmount] = useState(4.5);
  const [taskSuccess, setTaskSuccess] = useState<WashBayTask | null>(null);

  const handleCreateWashTask = (e: React.FormEvent) => {
    e.preventDefault();

    const jobNum = `WSH-2026-08${Math.floor(10 + Math.random() * 90)}`;
    const newTask: WashBayTask = {
      id: `task-${Date.now()}`,
      jobCardNumber: jobNum,
      busVehicleNumber: targetBus,
      bayNumber: bayChoice,
      washCategory: categoryChoice,
      supervisorName: supervisor,
      cleaningOperator: operator,
      recycledWaterLitres: 450,
      freshWaterLitres: 70,
      activeFoamConcentrateLitres: Number(foamAmount),
      ozoneDisinfectionDone: categoryChoice === 'INTERIOR_VACUUM_OZONE_STERILIZATION' || categoryChoice === 'SLEEPER_LINEN_CHANGE_STEAM_DETAIL',
      pestInspectionDone: true,
      qualityRatingStars: 5,
      status: 'IN_PROGRESS_ACTIVE_CYCLE',
      startedAt: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
      remarks: 'Automated high-pressure cycle launched.',
    };

    setTasks([newTask, ...tasks]);
    setTaskSuccess(newTask);
  };

  const handleApproveInspection = (taskId: string) => {
    setTasks(
      tasks.map((t) =>
        t.id === taskId
          ? {
              ...t,
              status: 'QUALITY_INSPECTION_PASSED',
              completedAt: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
              qualityRatingStars: 5,
            }
          : t
      )
    );
    alert('Hygiene & Exterior Quality Audit passed. Gate dispatch token signed.');
  };

  const filteredTasks = tasks.filter((t) => {
    const q = searchQuery.toLowerCase();
    return (
      t.jobCardNumber.toLowerCase().includes(q) ||
      t.busVehicleNumber.toLowerCase().includes(q) ||
      t.bayNumber.toLowerCase().includes(q) ||
      t.supervisorName.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Automated Bus Washing Plant, Deep Sanitization & Interior Detailing Bays
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Roll-over automated gantry, chassis underbody degreasing, ozone sterilization & sleeper fresh linen logistics
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('bays'); setTaskSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'bays'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Live Wash Bays (3)
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('tasks_log'); setTaskSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'tasks_log'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Wash Job Cards ({tasks.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_task'); setTaskSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_task'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Launch Wash Cycle</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('linen'); setTaskSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'linen'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-gold-400" />
            <span>Sleeper Linen ({linenBatches.length})</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Live Wash Bays Radar */}
      {activeTab === 'bays' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Bay 1: Automated Roll-Over Gantry */}
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                  <h3 className="text-xs font-bold text-ivory-100 font-mono uppercase">Bay 1: Roll-Over Gantry</h3>
                </div>
                <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase bg-emerald-950 text-emerald-400 border border-emerald-800">
                  READY / ACTIVE
                </span>
              </div>

              <div className="space-y-2 text-xs font-mono">
                <div className="text-charcoal-400 text-[11px]">Features:</div>
                <div className="space-y-1 text-charcoal-300 text-[11px]">
                  <div>&bull; Multi-Axis Poly-Filament Soft Brushes</div>
                  <div>&bull; Active Foam Rain Curtain (pH Neutral)</div>
                  <div>&bull; Twin 15-HP Contour Drying Blowers</div>
                  <div>&bull; 85% Wastewater Recovery via ETP/OWS</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-[11px] font-mono space-y-1">
                <div className="text-charcoal-500">Current Occupant:</div>
                <strong className="text-gold-400 text-xs">TS 09 UA 7788 &bull; Cycle Completed</strong>
              </div>
            </div>

            {/* Bay 2: High-Pressure Chassis Underbody Wash */}
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
                  <h3 className="text-xs font-bold text-ivory-100 font-mono uppercase">Bay 2: Chassis Jet Degreaser</h3>
                </div>
                <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase bg-amber-950 text-amber-400 border border-amber-800">
                  IN CYCLE (18 min left)
                </span>
              </div>

              <div className="space-y-2 text-xs font-mono">
                <div className="text-charcoal-400 text-[11px]">Features:</div>
                <div className="space-y-1 text-charcoal-300 text-[11px]">
                  <div>&bull; 150-Bar Oscillating Bottom Underbody Nozzles</div>
                  <div>&bull; Hot-Water Brake Drum & Differential Degreaser</div>
                  <div>&bull; Air Bellow Mud Descaling Ramp</div>
                  <div>&bull; Heavy Axle Drive-Over Wash Grid</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-[11px] font-mono space-y-1">
                <div className="text-charcoal-500">Current Occupant:</div>
                <strong className="text-amber-400 text-xs">TS 08 UB 9900 &bull; High-Pressure Underbody Wash</strong>
              </div>
            </div>

            {/* Bay 3: Interior Steam Extraction & Ozone Detailing */}
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-ping" />
                  <h3 className="text-xs font-bold text-ivory-100 font-mono uppercase">Bay 3: Ozone & Interior Detailing</h3>
                </div>
                <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase bg-blue-950 text-blue-400 border border-blue-800">
                  CLEARED 5-STAR
                </span>
              </div>

              <div className="space-y-2 text-xs font-mono">
                <div className="text-charcoal-400 text-[11px]">Features:</div>
                <div className="space-y-1 text-charcoal-300 text-[11px]">
                  <div>&bull; 10,000 mg/hr High-Output Ozone Generator</div>
                  <div>&bull; 140&deg;C High-Temp Sleeper Berth Steam Extractor</div>
                  <div>&bull; Bio-Enzymatic Fabric Sanitization</div>
                  <div>&bull; Odor Neutralizer & UV Cabin Sanitizer</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-[11px] font-mono space-y-1">
                <div className="text-charcoal-500">Current Occupant:</div>
                <strong className="text-emerald-400 text-xs">TS 07 UB 1122 &bull; Passed Gate Inspection</strong>
              </div>
            </div>

          </div>

          {/* Water Sustainability Banner */}
          <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
            <div className="flex items-center space-x-2.5">
              <Droplet className="w-5 h-5 text-blue-400 shrink-0" />
              <div>
                <span className="font-bold text-ivory-100">Depot Effluent Treatment Plant (ETP) & Oil-Water Separator</span>
                <p className="text-[11px] text-charcoal-400">85% of wash water recycled through dual sand-carbon pressure filters.</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right">
                <span className="text-charcoal-500 text-[10px] block">Groundwater Saved Today:</span>
                <strong className="text-emerald-400 text-sm">1,090 Litres</strong>
              </div>
              <div className="text-right">
                <span className="text-charcoal-500 text-[10px] block">Recovery Efficiency:</span>
                <strong className="text-blue-400 text-sm">86.2%</strong>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: Wash Tasks & Quality Audit Log */}
      {activeTab === 'tasks_log' && (
        <div className="space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Job Card #, Bus Number, Bay, Supervisor..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="overflow-x-auto rounded-xl border border-charcoal-800">
            <table className="min-w-full divide-y divide-charcoal-800 text-xs font-mono">
              <thead className="bg-charcoal-950 text-charcoal-400 uppercase text-[10px]">
                <tr>
                  <th className="p-3 text-left">Job Card #</th>
                  <th className="p-3 text-left">Bus Number</th>
                  <th className="p-3 text-left">Bay & Category</th>
                  <th className="p-3 text-right">Water Used (Rec / Fresh)</th>
                  <th className="p-3 text-center">Ozone & Pest</th>
                  <th className="p-3 text-center">Quality Rating</th>
                  <th className="p-3 text-center">Audit Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-800 bg-charcoal-900/60">
                {filteredTasks.map((t) => (
                  <tr key={t.id} className="hover:bg-charcoal-850/50">
                    <td className="p-3 text-gold-400 font-bold">{t.jobCardNumber}</td>
                    <td className="p-3 text-ivory-100 font-bold">{t.busVehicleNumber}</td>
                    <td className="p-3 text-charcoal-300 font-sans">
                      <div className="font-bold text-ivory-100">{DepotWashService.getCategoryLabel(t.washCategory)}</div>
                      <div className="text-[10px] text-charcoal-400 font-mono">{t.bayNumber.replace(/_/g, ' ')} &bull; {t.cleaningOperator}</div>
                    </td>
                    <td className="p-3 text-right text-charcoal-300 font-mono">
                      <span className="text-emerald-400 font-bold">{t.recycledWaterLitres}L</span> / <span className="text-blue-400">{t.freshWaterLitres}L</span>
                    </td>
                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center space-x-1">
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${t.ozoneDisinfectionDone ? 'bg-blue-950 text-blue-300' : 'bg-charcoal-800 text-charcoal-500'}`}>
                          O3
                        </span>
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${t.pestInspectionDone ? 'bg-emerald-950 text-emerald-300' : 'bg-charcoal-800 text-charcoal-500'}`}>
                          PEST
                        </span>
                      </div>
                    </td>
                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center space-x-0.5 text-amber-400">
                        {Array.from({ length: t.qualityRatingStars }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                        ))}
                      </div>
                    </td>
                    <td className="p-3 text-center">
                      {t.status === 'QUALITY_INSPECTION_PASSED' ? (
                        <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-emerald-950 text-emerald-400 border border-emerald-800">
                          PASSED
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleApproveInspection(t.id)}
                          className="px-2.5 py-1 rounded bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-[10px] transition"
                        >
                          Sign Audit
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 3: Launch New Wash Task Form */}
      {activeTab === 'new_task' && (
        <form onSubmit={handleCreateWashTask} className="space-y-4">
          {taskSuccess && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>WASH JOB CARD ISSUED: {taskSuccess.jobCardNumber}</span>
              </div>
              <p>
                Initiated <strong>{DepotWashService.getCategoryLabel(taskSuccess.washCategory)}</strong> for {taskSuccess.busVehicleNumber} at {taskSuccess.bayNumber.replace(/_/g, ' ')}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Coach & Wash Bay Assignment
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Select Bus Registration</label>
                <select
                  value={targetBus}
                  onChange={(e) => setTargetBus(e.target.value)}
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
                <label className="block text-[11px] text-charcoal-400 mb-1">Designated Washing Bay</label>
                <select
                  value={bayChoice}
                  onChange={(e) => setBayChoice(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                >
                  <option value="BAY_1_AUTOMATED_GANTRY">Bay 1 &bull; Automated Roll-Over Gantry Wash</option>
                  <option value="BAY_2_UNDERBODY_PRESSURE_JET">Bay 2 &bull; High-Pressure Underbody Chassis Jet</option>
                  <option value="BAY_3_INTERIOR_OZONE_DETAILING">Bay 3 &bull; Interior Ozone & Steam Sanitization</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Washing & Detailing Category</label>
                <select
                  value={categoryChoice}
                  onChange={(e) => setCategoryChoice(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="FULL_EXTERIOR_GANTRY_WASH">Full Exterior Automated Gantry Wash</option>
                  <option value="UNDERBODY_CHASSIS_DEGREASING">Underbody Chassis Degreasing & Mud Jet</option>
                  <option value="INTERIOR_VACUUM_OZONE_STERILIZATION">Interior Deep Vacuum & Ozone Sterilization</option>
                  <option value="SLEEPER_LINEN_CHANGE_STEAM_DETAIL">Sleeper Berth Linen Change & Steam Detailing</option>
                </select>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Dosing & Quality Supervision
              </h3>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Supervisor Name</label>
                  <input
                    type="text"
                    value={supervisor}
                    onChange={(e) => setSupervisor(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Cleaning Operator / Unit</label>
                  <input
                    type="text"
                    value={operator}
                    onChange={(e) => setOperator(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Foam Shampoo Concentrate Dosing (Litres)</label>
                <input
                  type="number"
                  step={0.5}
                  min={1}
                  max={15}
                  value={foamAmount}
                  onChange={(e) => setFoamAmount(Number(e.target.value))}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono font-bold"
                />
              </div>

              <div className="p-3 rounded-lg bg-charcoal-900 text-[11px] text-charcoal-400 font-mono space-y-1">
                <span className="text-gold-400 font-bold">Standard Operating Procedure (SOP):</span>
                <p>
                  Sleeper luxury coaches must receive Ozone air sanitization for 20 minutes prior to boarding platform placement.
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4 text-gold-400" />
              <span>Launch Automated High-Pressure Wash Cycle</span>
            </button>
          </div>
        </form>
      )}

      {/* VIEW 4: Sleeper Linen & Laundry Exchange Ledger */}
      {activeTab === 'linen' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {linenBatches.map((batch) => (
              <div
                key={batch.id}
                className="p-5 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3 font-mono text-xs"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{batch.batchReference}</span>
                    <h4 className="text-sm font-bold text-ivory-100 mt-0.5">{batch.busVehicleNumber}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">{batch.laundryVendor}</div>
                  </div>

                  <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-emerald-950 text-emerald-400 border border-emerald-800">
                    SEALED & SANITIZED
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2 rounded bg-charcoal-900">
                    <span className="text-[10px] text-charcoal-500 block">Blankets:</span>
                    <strong className="text-ivory-100 font-bold">{batch.blanketsIssuedFresh} Fresh</strong>
                  </div>
                  <div className="p-2 rounded bg-charcoal-900">
                    <span className="text-[10px] text-charcoal-500 block">Bedsheets:</span>
                    <strong className="text-ivory-100 font-bold">{batch.bedsheetsIssuedFresh} Fresh</strong>
                  </div>
                  <div className="p-2 rounded bg-charcoal-900">
                    <span className="text-[10px] text-charcoal-500 block">Pillows:</span>
                    <strong className="text-ivory-100 font-bold">{batch.pillowCoversIssuedFresh} Fresh</strong>
                  </div>
                </div>

                <div className="flex justify-between text-[11px] pt-1 border-t border-charcoal-850">
                  <span className="text-charcoal-400">Laundry Invoice Cost:</span>
                  <strong className="text-gold-400">₹{batch.vendorCostInr.toLocaleString('en-IN')}</strong>
                </div>

                <div className="text-[10px] text-charcoal-400 font-sans">
                  Inspected & approved by: <strong className="text-charcoal-300">{batch.hygieneInspector}</strong> on {batch.exchangeDate}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
