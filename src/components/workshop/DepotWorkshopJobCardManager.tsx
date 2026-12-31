import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { WorkshopBay, WorkshopJobCard, MaintenanceServiceGrade, WorkshopJobStatus } from '../../types/workshop';
import { INITIAL_WORKSHOP_BAYS, INITIAL_JOB_CARDS, WorkshopService } from '../../services/workshopService';
import { 
  Wrench, 
  CheckCircle2, 
  AlertTriangle, 
  Search, 
  Plus, 
  Clock, 
  FileText, 
  ShieldCheck, 
  Layers, 
  Gauge, 
  Award, 
  Truck, 
  DollarSign, 
  Trash2,
  HardHat
} from 'lucide-react';

export const DepotWorkshopJobCardManager: React.FC = () => {
  const { buses } = useStore();
  const [bays, setBays] = useState<WorkshopBay[]>(INITIAL_WORKSHOP_BAYS);
  const [jobCards, setJobCards] = useState<WorkshopJobCard[]>(INITIAL_JOB_CARDS);
  const [activeTab, setActiveTab] = useState<'job_cards' | 'new_job_card' | 'bay_radar'>('job_cards');
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [selectedBus, setSelectedBus] = useState('TS 09 UA 7788');
  const [serviceGrade, setServiceGrade] = useState<MaintenanceServiceGrade>('SERVICE_B_30K_KM');
  const [odometer, setOdometer] = useState(185000);
  const [assignedBay, setAssignedBay] = useState('BAY-01');
  const [complaintText, setComplaintText] = useState('Scheduled 30K km PM service. Replace fuel filters and check brake air lines.');
  const [leadMechanic, setLeadMechanic] = useState('M. Prabhakar (Senior Tech)');
  const [assistantMechanic, setAssistantMechanic] = useState('Ch. Ravi (Apprentice)');
  const [laborHours, setLaborHours] = useState(4.0);

  // Spares items state
  const [spares, setSpares] = useState([
    { partNumber: 'SPR-VLV-FLT-09', partName: 'Volvo Primary Fuel Filter Cartridge', quantity: 2, unitCostInr: 2850 },
  ]);
  const [newPartNumber, setNewPartNumber] = useState('');
  const [newPartName, setNewPartName] = useState('');
  const [newPartQty, setNewPartQty] = useState(1);
  const [newPartCost, setNewPartCost] = useState(1500);

  const [createdJobCard, setCreatedJobCard] = useState<WorkshopJobCard | null>(null);

  const costCalc = WorkshopService.calculateJobCost(spares, Number(laborHours));

  const handleAddSpare = () => {
    if (!newPartNumber || !newPartName) return;
    setSpares([
      ...spares,
      {
        partNumber: newPartNumber,
        partName: newPartName,
        quantity: Number(newPartQty),
        unitCostInr: Number(newPartCost),
      },
    ]);
    setNewPartNumber('');
    setNewPartName('');
    setNewPartQty(1);
  };

  const handleRemoveSpare = (index: number) => {
    setSpares(spares.filter((_, i) => i !== index));
  };

  const handleCreateJobCard = (e: React.FormEvent) => {
    e.preventDefault();
    const jcNum = `JC-HYD-2026-08${Math.floor(10 + Math.random() * 90)}`;

    const newJob: WorkshopJobCard = {
      id: `jc-${Date.now()}`,
      jobCardNumber: jcNum,
      busVehicleNumber: selectedBus,
      serviceGrade,
      odometerKm: Number(odometer),
      complaintSummary: complaintText,
      assignedBayNumber: assignedBay,
      leadMechanicName: leadMechanic,
      assistantMechanicName: assistantMechanic,
      sparesList: spares,
      partsCostInr: costCalc.partsCostInr,
      laborHours: Number(laborHours),
      laborCostInr: costCalc.laborCostInr,
      totalJobCostInr: costCalc.totalJobCostInr,
      jobStatus: 'JOB_CARD_OPENED',
      openedTimestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
    };

    setJobCards([newJob, ...jobCards]);
    setCreatedJobCard(newJob);

    // Update bay occupancy
    setBays(
      bays.map((b) =>
        b.bayNumber === assignedBay ? { ...b, isOccupied: true, currentBusVehicle: selectedBus } : b
      )
    );
  };

  const handleUpdateStatus = (jobId: string, nextStatus: WorkshopJobStatus) => {
    setJobCards(
      jobCards.map((j) =>
        j.id === jobId
          ? {
              ...j,
              jobStatus: nextStatus,
              closedTimestamp:
                nextStatus === 'FITNESS_CERTIFIED_CLOSED'
                  ? new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST'
                  : j.closedTimestamp,
            }
          : j
      )
    );
  };

  const filteredJobs = jobCards.filter((j) => {
    const q = searchQuery.toLowerCase();
    return (
      j.busVehicleNumber.toLowerCase().includes(q) ||
      j.jobCardNumber.toLowerCase().includes(q) ||
      j.leadMechanicName.toLowerCase().includes(q) ||
      j.assignedBayNumber.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Wrench className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Central Depot Workshop Job Cards & Preventative Maintenance (PM) Bays
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Heavy 30-Ton hydraulic lift dispatch, 10K/30K/100K periodic servicing, store spares consumption & road test QC
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('job_cards'); setCreatedJobCard(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'job_cards'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Job Cards Ledger ({jobCards.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_job_card'); setCreatedJobCard(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_job_card'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Open Job Card</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('bay_radar'); setCreatedJobCard(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'bay_radar'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Repair Bays Radar ({bays.length})
          </button>
        </div>
      </div>

      {/* VIEW 1: Active Job Cards Ledger */}
      {activeTab === 'job_cards' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Vehicle Number, Job Card #, Mechanic, Bay..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredJobs.map((jc) => (
              <div
                key={jc.id}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3 font-mono text-xs"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{jc.jobCardNumber}</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">{jc.busVehicleNumber}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      Service Grade: <strong className="text-ivory-200">{jc.serviceGrade.replace(/_/g, ' ')}</strong> &bull; Odo: {jc.odometerKm.toLocaleString()} KM
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    jc.jobStatus === 'FITNESS_CERTIFIED_CLOSED'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : jc.jobStatus === 'ROAD_TESTING_QC'
                      ? 'bg-blue-950 text-blue-400 border border-blue-800'
                      : 'bg-amber-950 text-amber-400 border border-amber-800'
                  }`}>
                    {jc.jobStatus.replace(/_/g, ' ')}
                  </span>
                </div>

                <p className="text-[11px] text-charcoal-300 font-sans bg-charcoal-900/70 p-2.5 rounded-lg border border-charcoal-850">
                  {jc.complaintSummary}
                </p>

                <div className="p-2.5 rounded-xl bg-charcoal-900 border border-charcoal-800 text-[11px] space-y-1">
                  <div className="flex justify-between text-charcoal-400">
                    <span>Allocated Bay:</span>
                    <strong className="text-gold-400">{jc.assignedBayNumber}</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Lead Mechanic:</span>
                    <span className="text-ivory-200">{jc.leadMechanicName}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Spares Consumed ({jc.sparesList.length} items):</span>
                    <span className="text-ivory-100 font-bold">₹{jc.partsCostInr.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Labor ({jc.laborHours}h @ ₹500/h):</span>
                    <span className="text-ivory-100 font-bold">₹{jc.laborCostInr.toLocaleString()}</span>
                  </div>
                  <div className="pt-1.5 border-t border-charcoal-800 flex justify-between text-xs font-bold text-emerald-400">
                    <span>Total Job Cost:</span>
                    <span>₹{jc.totalJobCostInr.toLocaleString()}</span>
                  </div>
                </div>

                {/* Status Advancement Buttons */}
                <div className="pt-2 border-t border-charcoal-850 flex items-center justify-between">
                  <span className="text-charcoal-500 text-[10px]">{jc.openedTimestamp}</span>
                  
                  {jc.jobStatus === 'JOB_CARD_OPENED' && (
                    <button
                      type="button"
                      onClick={() => handleUpdateStatus(jc.id, 'IN_PROGRESS_ON_LIFT')}
                      className="px-3 py-1 rounded-lg bg-amber-800 hover:bg-amber-700 text-ivory-100 text-xs font-bold transition"
                    >
                      Hoist Coach on Lift
                    </button>
                  )}

                  {jc.jobStatus === 'IN_PROGRESS_ON_LIFT' && (
                    <button
                      type="button"
                      onClick={() => handleUpdateStatus(jc.id, 'ROAD_TESTING_QC')}
                      className="px-3 py-1 rounded-lg bg-blue-800 hover:bg-blue-700 text-ivory-100 text-xs font-bold transition"
                    >
                      Dispatch for Highway Road Test
                    </button>
                  )}

                  {jc.jobStatus === 'ROAD_TESTING_QC' && (
                    <button
                      type="button"
                      onClick={() => handleUpdateStatus(jc.id, 'FITNESS_CERTIFIED_CLOSED')}
                      className="px-3 py-1 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-ivory-100 text-xs font-bold transition flex items-center space-x-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Certify Road Fitness & Close</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Open New Job Card Form */}
      {activeTab === 'new_job_card' && (
        <form onSubmit={handleCreateJobCard} className="space-y-6">
          {createdJobCard && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>WORKSHOP JOB CARD OPENED: {createdJobCard.jobCardNumber}</span>
              </div>
              <p>
                Coach {createdJobCard.busVehicleNumber} assigned to {createdJobCard.assignedBayNumber} under foreman {createdJobCard.leadMechanicName}. Estimated Cost: ₹{createdJobCard.totalJobCostInr.toLocaleString()}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Left Column: Vehicle & Bay Details */}
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Coach & Preventative Maintenance Schedule
              </h3>

              <div className="grid grid-cols-2 gap-3">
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
                  <label className="block text-[11px] text-charcoal-400 mb-1">Odometer (KM)</label>
                  <input
                    type="number"
                    value={odometer}
                    onChange={(e) => setOdometer(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Service Schedule</label>
                  <select
                    value={serviceGrade}
                    onChange={(e) => setServiceGrade(e.target.value as any)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  >
                    <option value="SERVICE_A_10K_KM">Class-A Service (10,000 KM Engine Lube)</option>
                    <option value="SERVICE_B_30K_KM">Class-B Service (30,000 KM Fuel/Air Dry)</option>
                    <option value="SERVICE_C_100K_MAJOR">Class-C Major (100,000 KM Overhaul)</option>
                    <option value="RUNNING_REPAIR_DEFECT">Unscheduled Running Defect</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Assign Workshop Bay</label>
                  <select
                    value={assignedBay}
                    onChange={(e) => setAssignedBay(e.target.value)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-bold font-mono"
                  >
                    {bays.map((b) => (
                      <option key={b.bayId} value={b.bayNumber}>
                        {b.bayNumber} - {b.bayName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Lead Mechanic</label>
                  <input
                    type="text"
                    value={leadMechanic}
                    onChange={(e) => setLeadMechanic(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Assistant Mechanic</label>
                  <input
                    type="text"
                    value={assistantMechanic}
                    onChange={(e) => setAssistantMechanic(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Repair Complaints & Scope</label>
                <textarea
                  rows={2}
                  value={complaintText}
                  onChange={(e) => setComplaintText(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 font-sans"
                />
              </div>
            </div>

            {/* Right Column: Spares Consumption Requisition */}
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Store Spares Indent & Labor Hours
              </h3>

              {/* Add Spares Sub-form */}
              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-2">
                <span className="text-[10px] text-charcoal-400 font-bold block uppercase">Add Replacement Spare Part</span>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Part Number (e.g. SPR-BRK-01)"
                    value={newPartNumber}
                    onChange={(e) => setNewPartNumber(e.target.value)}
                    className="bg-charcoal-950 border border-charcoal-700 rounded px-2 py-1 text-xs text-ivory-100"
                  />
                  <input
                    type="text"
                    placeholder="Part Name"
                    value={newPartName}
                    onChange={(e) => setNewPartName(e.target.value)}
                    className="bg-charcoal-950 border border-charcoal-700 rounded px-2 py-1 text-xs text-ivory-100 font-sans"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="number"
                    min={1}
                    placeholder="Qty"
                    value={newPartQty}
                    onChange={(e) => setNewPartQty(Number(e.target.value))}
                    className="bg-charcoal-950 border border-charcoal-700 rounded px-2 py-1 text-xs text-ivory-100"
                  />
                  <input
                    type="number"
                    step={50}
                    placeholder="Unit ₹"
                    value={newPartCost}
                    onChange={(e) => setNewPartCost(Number(e.target.value))}
                    className="bg-charcoal-950 border border-charcoal-700 rounded px-2 py-1 text-xs text-ivory-100"
                  />
                  <button
                    type="button"
                    onClick={handleAddSpare}
                    className="py-1 rounded bg-charcoal-800 hover:bg-charcoal-700 text-gold-400 font-bold text-xs transition"
                  >
                    + Add Part
                  </button>
                </div>
              </div>

              {/* Spares List */}
              <div className="space-y-1.5 max-h-36 overflow-y-auto">
                {spares.map((sp, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-charcoal-900 text-[11px]">
                    <div>
                      <span className="font-bold text-ivory-100">{sp.partName}</span>
                      <div className="text-[10px] text-charcoal-400">{sp.partNumber} &bull; Qty: {sp.quantity} × ₹{sp.unitCostInr}</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <strong className="text-emerald-400">₹{(sp.quantity * sp.unitCostInr).toLocaleString()}</strong>
                      <button
                        type="button"
                        onClick={() => handleRemoveSpare(idx)}
                        className="text-charcoal-500 hover:text-red-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-charcoal-800 space-y-1">
                <div className="flex justify-between items-center text-charcoal-400">
                  <span>Estimated Labor Hours (₹500/hr):</span>
                  <input
                    type="number"
                    step={0.5}
                    value={laborHours}
                    onChange={(e) => setLaborHours(Number(e.target.value))}
                    className="w-20 bg-charcoal-900 border border-charcoal-700 rounded px-2 py-1 text-xs text-ivory-100 text-right"
                  />
                </div>

                <div className="flex justify-between text-charcoal-300">
                  <span>Parts Subtotal:</span>
                  <span>₹{costCalc.partsCostInr.toLocaleString()}</span>
                </div>

                <div className="flex justify-between text-charcoal-300">
                  <span>Labor Subtotal:</span>
                  <span>₹{costCalc.laborCostInr.toLocaleString()}</span>
                </div>

                <div className="pt-2 border-t border-gold-500/30 flex justify-between text-sm font-bold text-gold-400">
                  <span>Estimated Total Job Cost:</span>
                  <span className="text-base">₹{costCalc.totalJobCostInr.toLocaleString()}</span>
                </div>
              </div>
            </div>

          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-2"
            >
              <Wrench className="w-4 h-4 text-gold-400" />
              <span>Issue Electronic Job Card & Indent Spares</span>
            </button>
          </div>
        </form>
      )}

      {/* VIEW 3: Workshop Repair Bays Radar */}
      {activeTab === 'bay_radar' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bays.map((bay) => (
            <div
              key={bay.bayId}
              className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3 font-mono text-xs"
            >
              <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                <div>
                  <span className="text-xs font-bold text-gold-400">{bay.bayNumber}</span>
                  <h4 className="text-sm font-bold text-ivory-100 mt-0.5">{bay.bayName}</h4>
                </div>

                <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                  bay.isOccupied
                    ? 'bg-amber-950 text-amber-400 border border-amber-800 animate-pulse'
                    : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                }`}>
                  {bay.isOccupied ? 'BAY OCCUPIED' : 'BAY VACANT'}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1.5 text-[11px]">
                <div className="flex justify-between text-charcoal-400">
                  <span>Current Vehicle:</span>
                  <strong className="text-ivory-100">{bay.currentBusVehicle || 'None (Ready for Hoist)'}</strong>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Foreman in Charge:</span>
                  <span className="text-emerald-400 font-bold">{bay.assignedForeman}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
