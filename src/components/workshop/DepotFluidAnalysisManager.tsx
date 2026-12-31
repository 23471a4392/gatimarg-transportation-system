import React, { useState } from 'react';
import {
  DepotFluidAnalysisReport,
  OilSampleSeverity,
  WearMetalsSpectrometryPpm,
  OilContaminantsAndPhysicals,
  LubricantFluidType,
} from '../../types/fluidAnalysis';
import {
  INITIAL_FLUID_REPORTS,
  FluidAnalysisService,
} from '../../services/fluidAnalysisService';
import {
  FlaskConical,
  TestTube2,
  AlertTriangle,
  CheckCircle2,
  Plus,
  Search,
  Wrench,
  Gauge,
  Calendar,
  Layers,
  Activity,
} from 'lucide-react';

export const DepotFluidAnalysisManager: React.FC = () => {
  const [reports, setReports] = useState<DepotFluidAnalysisReport[]>(INITIAL_FLUID_REPORTS);
  const [activeTab, setActiveTab] = useState<'reports' | 'new_sample'>('reports');
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [busVehicle, setBusVehicle] = useState('AP 16 TE 5503');
  const [engineModel, setEngineModel] = useState('Olectra-BYD Integrated Electric Powertrain');
  const [fluidType, setFluidType] = useState<LubricantFluidType>('REAR_DIFFERENTIAL_HYPOID_85W140');
  const [kmRun, setKmRun] = useState(42000);
  const [iron, setIron] = useState(42);
  const [copper, setCopper] = useState(14);
  const [lead, setLead] = useState(5);
  const [silicon, setSilicon] = useState(12);
  const [tbn, setTbn] = useState(6.5);
  const [glycol, setGlycol] = useState(false);
  const [technician, setTechnician] = useState('S. Koteswara Rao (Senior Tribologist)');
  const [diagnosis, setDiagnosis] = useState('Differential hypoid gear tooth wear minimal. Extreme pressure sulfur-phosphorus additives active.');
  const [createdReport, setCreatedReport] = useState<DepotFluidAnalysisReport | null>(null);

  const severity = FluidAnalysisService.evaluateSample(
    Number(iron),
    Number(lead),
    Number(silicon),
    glycol,
    Number(tbn)
  );

  const handleCreateReport = (e: React.FormEvent) => {
    e.preventDefault();
    const reportId = `OIL-LAB-2026-08${Math.floor(20 + Math.random() * 80)}`;

    const newReport: DepotFluidAnalysisReport = {
      sampleReportId: reportId,
      busVehicleNumber: busVehicle,
      engineMakeModel: engineModel,
      fluidType,
      oilHoursOrKmRun: Number(kmRun),
      sampleDate: new Date().toISOString().substring(0, 10),
      wearMetals: {
        ironFePpm: Number(iron),
        copperCuPpm: Number(copper),
        leadPbPpm: Number(lead),
        aluminumAlPpm: 12,
        chromiumCrPpm: 2,
      },
      contaminants: {
        siliconSiPpm: Number(silicon),
        fuelDilutionPercent: 0,
        sootPercentage: 0.1,
        coolantGlycolDetected: glycol,
        viscosityAt100CCst: 15.0,
        totalBaseNumberTbn: Number(tbn),
      },
      severity,
      chiefTribologistDiagnosis: diagnosis,
      actionRequired: severity === 'NORMAL_SUITABLE_FOR_SERVICE' ? 'CONTINUE_IN_SERVICE' : 'SCHEDULE_OIL_AND_FILTER_CHANGE',
      labTechnicianName: technician,
    };

    setReports([newReport, ...reports]);
    setCreatedReport(newReport);
  };

  const filteredReports = reports.filter((r) => {
    const q = searchQuery.toLowerCase();
    return (
      r.sampleReportId.toLowerCase().includes(q) ||
      r.busVehicleNumber.toLowerCase().includes(q) ||
      r.engineMakeModel.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <FlaskConical className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Depot Lubricant Fluid Spectrometry & Engine Wear Metal Analysis Laboratory
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            ASTM D5185 ICP atomic emission spectrometry (Fe, Cu, Pb, Al, Cr), Total Base Number (TBN) & preventive overhaul forecasting
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('reports'); setCreatedReport(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'reports'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Spectrometry Reports ({reports.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_sample'); setCreatedReport(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_sample'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Log Oil Spectrometry Sample</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Reports Registry */}
      {activeTab === 'reports' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Report ID, Coach Number, Engine Model..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            {filteredReports.map((rep) => (
              <div
                key={rep.sampleReportId}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{rep.sampleReportId}</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">{rep.busVehicleNumber}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      Engine: <strong className="text-ivory-200">{rep.engineMakeModel}</strong> &bull; {rep.oilHoursOrKmRun.toLocaleString()} KM on oil
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    rep.severity === 'NORMAL_SUITABLE_FOR_SERVICE'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : rep.severity === 'CAUTION_MONITOR_WEAR'
                      ? 'bg-amber-950 text-amber-400 border border-amber-800 animate-pulse'
                      : 'bg-red-950 text-red-400 border border-red-800'
                  }`}>
                    {rep.severity.replace(/_/g, ' ')}
                  </span>
                </div>

                {/* Wear Metals Grid */}
                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-2">
                  <span className="text-[10px] text-charcoal-400 uppercase font-bold block">ICP Wear Metals Spectrometry (PPM)</span>
                  <div className="grid grid-cols-5 gap-1.5 text-center text-[10px]">
                    <div className="p-1 rounded bg-charcoal-950 border border-charcoal-850">
                      <span className="text-charcoal-400 block text-[9px]">Iron (Fe)</span>
                      <strong className={rep.wearMetals.ironFePpm > 75 ? 'text-amber-400 font-bold' : 'text-ivory-100'}>
                        {rep.wearMetals.ironFePpm}
                      </strong>
                    </div>
                    <div className="p-1 rounded bg-charcoal-950 border border-charcoal-850">
                      <span className="text-charcoal-400 block text-[9px]">Copper (Cu)</span>
                      <strong className="text-ivory-100">{rep.wearMetals.copperCuPpm}</strong>
                    </div>
                    <div className="p-1 rounded bg-charcoal-950 border border-charcoal-850">
                      <span className="text-charcoal-400 block text-[9px]">Lead (Pb)</span>
                      <strong className={rep.wearMetals.leadPbPpm > 15 ? 'text-amber-400 font-bold' : 'text-ivory-100'}>
                        {rep.wearMetals.leadPbPpm}
                      </strong>
                    </div>
                    <div className="p-1 rounded bg-charcoal-950 border border-charcoal-850">
                      <span className="text-charcoal-400 block text-[9px]">Aluminum</span>
                      <strong className="text-ivory-100">{rep.wearMetals.aluminumAlPpm}</strong>
                    </div>
                    <div className="p-1 rounded bg-charcoal-950 border border-charcoal-850">
                      <span className="text-charcoal-400 block text-[9px]">Silicon (Si)</span>
                      <strong className={rep.contaminants.siliconSiPpm > 25 ? 'text-amber-400 font-bold' : 'text-ivory-100'}>
                        {rep.contaminants.siliconSiPpm}
                      </strong>
                    </div>
                  </div>

                  <div className="flex justify-between text-[11px] text-charcoal-400 pt-1 border-t border-charcoal-850">
                    <span>TBN Reserve (mg KOH/g):</span>
                    <strong className={rep.contaminants.totalBaseNumberTbn < 5.0 ? 'text-amber-400' : 'text-emerald-400'}>
                      {rep.contaminants.totalBaseNumberTbn}
                    </strong>
                  </div>
                  <div className="flex justify-between text-[11px] text-charcoal-400">
                    <span>Viscosity @ 100°C:</span>
                    <span className="text-ivory-200">{rep.contaminants.viscosityAt100CCst} cSt</span>
                  </div>
                </div>

                <p className="text-[11px] text-charcoal-300 font-sans bg-charcoal-900 p-2.5 rounded-xl border border-charcoal-850">
                  <strong className="text-ivory-100">Tribologist Note: </strong>{rep.chiefTribologistDiagnosis}
                </p>

                <div className="text-[10px] text-charcoal-500 pt-1 flex justify-between">
                  <span>Assayed by {rep.labTechnicianName}</span>
                  <span>{rep.sampleDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Log Sample Form */}
      {activeTab === 'new_sample' && (
        <form onSubmit={handleCreateReport} className="space-y-6">
          {createdReport && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>SPECTROMETRY REPORT LOGGED: {createdReport.sampleReportId}</span>
              </div>
              <p>
                Oil analysis logged for coach {createdReport.busVehicleNumber}. Severity: {createdReport.severity}. Action Mandate: {createdReport.actionRequired}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Engine & Lubricant Sample Origin
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Coach Number</label>
                  <input
                    type="text"
                    value={busVehicle}
                    onChange={(e) => setBusVehicle(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Engine / Drivetrain</label>
                  <input
                    type="text"
                    value={engineModel}
                    onChange={(e) => setEngineModel(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Lubricant Fluid Class</label>
                  <select
                    value={fluidType}
                    onChange={(e) => setFluidType(e.target.value as any)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  >
                    <option value="ENGINE_CRANKCASE_15W40_CK4">Engine Crankcase 15W-40 CK-4</option>
                    <option value="I_SHIFT_AUTOMATED_TRANSMISSION_FLUID">I-Shift Transmission Fluid</option>
                    <option value="REAR_DIFFERENTIAL_HYPOID_85W140">Rear Differential 85W-140</option>
                    <option value="COOLANT_OAT_EXTENDED_LIFE">Coolant OAT Extended Life</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">KM on Fluid</label>
                  <input
                    type="number"
                    value={kmRun}
                    onChange={(e) => setKmRun(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Senior Tribologist Diagnosis</label>
                <textarea
                  rows={3}
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 font-sans"
                />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Spectrometer PPM Lab Measurements
              </h3>

              <div className="grid grid-cols-4 gap-2">
                <div>
                  <label className="block text-[10px] text-charcoal-400 mb-1">Iron (Fe)</label>
                  <input
                    type="number"
                    value={iron}
                    onChange={(e) => setIron(Number(e.target.value))}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded p-1.5 text-xs text-ivory-100"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-charcoal-400 mb-1">Copper (Cu)</label>
                  <input
                    type="number"
                    value={copper}
                    onChange={(e) => setCopper(Number(e.target.value))}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded p-1.5 text-xs text-ivory-100"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-charcoal-400 mb-1">Lead (Pb)</label>
                  <input
                    type="number"
                    value={lead}
                    onChange={(e) => setLead(Number(e.target.value))}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded p-1.5 text-xs text-ivory-100"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-charcoal-400 mb-1">Silicon (Si)</label>
                  <input
                    type="number"
                    value={silicon}
                    onChange={(e) => setSilicon(Number(e.target.value))}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded p-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Total Base Number (TBN mg KOH/g)</label>
                <input
                  type="number"
                  step={0.1}
                  value={tbn}
                  onChange={(e) => setTbn(Number(e.target.value))}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-emerald-400 font-bold"
                />
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 flex justify-between items-center">
                <span className="text-charcoal-400">Computed Severity:</span>
                <strong className={severity === 'NORMAL_SUITABLE_FOR_SERVICE' ? 'text-emerald-400' : 'text-amber-400'}>
                  {severity.replace(/_/g, ' ')}
                </strong>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
              >
                <TestTube2 className="w-4 h-4 text-gold-400" />
                <span>Log Official ASTM Fluid Spectrometry Analysis</span>
              </button>
            </div>
          </div>
        </form>
      )}

    </div>
  );
};
