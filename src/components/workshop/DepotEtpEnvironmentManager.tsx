import React, { useState } from 'react';
import {
  DepotEtpWaterQualityTelemetry,
  HazardousSludgeMovementManifest,
  EffluentComplianceStatus,
  WasteSludgeCategory,
} from '../../types/depotEtpEnvironment';
import {
  INITIAL_ETP_READINGS,
  INITIAL_SLUDGE_MANIFESTS,
  DepotEtpEnvironmentService,
} from '../../services/depotEtpEnvironmentService';
import {
  Droplets,
  ShieldCheck,
  AlertTriangle,
  FlaskConical,
  Truck,
  Plus,
  Search,
  CheckCircle2,
  RefreshCw,
  Award,
} from 'lucide-react';

export const DepotEtpEnvironmentManager: React.FC = () => {
  const [readings, setReadings] = useState<DepotEtpWaterQualityTelemetry[]>(INITIAL_ETP_READINGS);
  const [manifests, setManifests] = useState<HazardousSludgeMovementManifest[]>(INITIAL_SLUDGE_MANIFESTS);
  const [activeTab, setActiveTab] = useState<'water_quality' | 'new_sample' | 'sludge_manifests'>('water_quality');

  // Form State
  const [depot, setDepot] = useState<'HYDERABAD_CENTRAL_DEPOT' | 'VIJAYAWADA_DEPOT_2'>('HYDERABAD_CENTRAL_DEPOT');
  const [samplePoint, setSamplePoint] = useState<'BUS_WASH_GANTRY_DRAIN' | 'OIL_WATER_SEPARATOR_OUTLET' | 'FINAL_TREATED_RECYCLE_TANK'>('FINAL_TREATED_RECYCLE_TANK');
  const [ph, setPh] = useState(7.2);
  const [tss, setTss] = useState(45);
  const [bod, setBod] = useState(15);
  const [cod, setCod] = useState(110);
  const [og, setOg] = useState(3.5);
  const [recycledLitres, setRecycledLitres] = useState(32000);
  const [technician, setTechnician] = useState('K. Somasekhar (Env Chemist)');
  const [createdSample, setCreatedSample] = useState<DepotEtpWaterQualityTelemetry | null>(null);

  const status = DepotEtpEnvironmentService.evaluateSample(
    Number(ph),
    Number(tss),
    Number(bod),
    Number(cod),
    Number(og)
  );

  const handleLogSample = (e: React.FormEvent) => {
    e.preventDefault();
    const newReading: DepotEtpWaterQualityTelemetry = {
      readingId: `etp-rd-0${Math.floor(10 + Math.random() * 90)}`,
      depotLocation: depot,
      effluentSamplePoint: samplePoint,
      phLevel: Number(ph),
      totalSuspendedSolidsTssMgL: Number(tss),
      biochemicalOxygenDemandBodMgL: Number(bod),
      chemicalOxygenDemandCodMgL: Number(cod),
      oilAndGreaseMgL: Number(og),
      turbidityNtu: 7.8,
      dailyWaterRecycledLitres: Number(recycledLitres),
      status,
      testedByTechnician: technician,
      testedTimestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
    };

    setReadings([newReading, ...readings]);
    setCreatedSample(newReading);
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Droplets className="w-5 h-5 text-blue-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Depot Oil-Water Interceptor, Effluent Treatment Plant (ETP) & Hazardous Sludge
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            CPCB discharge standards (BOD &le; 30, COD &le; 250, TSS &le; 100), automated bus-wash recycling & Form-10 manifests
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('water_quality'); setCreatedSample(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'water_quality'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Water Quality Telemetry ({readings.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_sample'); setCreatedSample(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_sample'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Log Water Assay</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('sludge_manifests'); setCreatedSample(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'sludge_manifests'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Truck className="w-3.5 h-3.5" />
            <span>Form 10 Hazardous Sludge ({manifests.length})</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Water Quality Telemetry */}
      {activeTab === 'water_quality' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {readings.map((r) => (
              <div
                key={r.readingId}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-blue-400">{r.readingId}</span>
                    <h4 className="text-sm font-bold text-ivory-100 mt-0.5">{r.effluentSamplePoint.replace(/_/g, ' ')}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      {r.depotLocation.replace(/_/g, ' ')}
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    r.status === 'WITHIN_CPCB_NORMS'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : r.status === 'CAUTION_BORDERLINE'
                      ? 'bg-amber-950 text-amber-400 border border-amber-800'
                      : 'bg-red-950 text-red-400 border border-red-800'
                  }`}>
                    {r.status.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1.5 text-[11px]">
                  <div className="flex justify-between text-charcoal-400">
                    <span>pH Value (6.5 - 8.5):</span>
                    <strong className="text-ivory-100">{r.phLevel}</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>TSS (&le; 100 mg/L):</span>
                    <strong className={r.totalSuspendedSolidsTssMgL > 80 ? 'text-amber-400' : 'text-emerald-400'}>
                      {r.totalSuspendedSolidsTssMgL} mg/L
                    </strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>BOD (&le; 30 mg/L):</span>
                    <strong className={r.biochemicalOxygenDemandBodMgL > 25 ? 'text-amber-400' : 'text-emerald-400'}>
                      {r.biochemicalOxygenDemandBodMgL} mg/L
                    </strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>COD (&le; 250 mg/L):</span>
                    <strong className={r.chemicalOxygenDemandCodMgL > 200 ? 'text-amber-400' : 'text-emerald-400'}>
                      {r.chemicalOxygenDemandCodMgL} mg/L
                    </strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Oil & Grease (&le; 10 mg/L):</span>
                    <strong className={r.oilAndGreaseMgL > 8 ? 'text-amber-400' : 'text-emerald-400'}>
                      {r.oilAndGreaseMgL} mg/L
                    </strong>
                  </div>
                  {r.dailyWaterRecycledLitres > 0 && (
                    <div className="pt-1.5 border-t border-charcoal-800 flex justify-between text-blue-400 font-bold">
                      <span>Recycled for Bus Washing:</span>
                      <span>{r.dailyWaterRecycledLitres.toLocaleString()} Litres</span>
                    </div>
                  )}
                </div>

                <div className="text-[10px] text-charcoal-500 pt-1">
                  Tested by {r.testedByTechnician} ({r.testedTimestamp})
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Log Sample Form */}
      {activeTab === 'new_sample' && (
        <form onSubmit={handleLogSample} className="space-y-6">
          {createdSample && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>WATER QUALITY SAMPLE RECORDED: {createdSample.readingId}</span>
              </div>
              <p>
                Sample taken at {createdSample.effluentSamplePoint}. Status: {createdSample.status}. Total Suspended Solids: {createdSample.totalSuspendedSolidsTssMgL} mg/L.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Sample Origin & Depot
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Depot Facility</label>
                <select
                  value={depot}
                  onChange={(e) => setDepot(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="HYDERABAD_CENTRAL_DEPOT">Hyderabad Central Heavy Maintenance Depot</option>
                  <option value="VIJAYAWADA_DEPOT_2">Vijayawada Regional Depot 2 (Autonagar)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Effluent Sampling Chamber Point</label>
                <select
                  value={samplePoint}
                  onChange={(e) => setSamplePoint(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="FINAL_TREATED_RECYCLE_TANK">Final Treated Clarifier & Recycle Storage Tank</option>
                  <option value="OIL_WATER_SEPARATOR_OUTLET">Oil-Water Separator (OWS) Secondary Chamber</option>
                  <option value="BUS_WASH_GANTRY_DRAIN">Raw Bus Wash Gantry Sludge Pit</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Assay Laboratory Chemist</label>
                <input
                  type="text"
                  value={technician}
                  onChange={(e) => setTechnician(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Daily Treated Water Recycled (Litres)</label>
                <input
                  type="number"
                  value={recycledLitres}
                  onChange={(e) => setRecycledLitres(Number(e.target.value))}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-blue-400 font-bold"
                />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Laboratory Assayed Pollution Metrics
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">pH Level (6.5 - 8.5)</label>
                  <input
                    type="number"
                    step={0.05}
                    value={ph}
                    onChange={(e) => setPh(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">TSS (mg/L, max 100)</label>
                  <input
                    type="number"
                    value={tss}
                    onChange={(e) => setTss(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">BOD (&le; 30)</label>
                  <input
                    type="number"
                    value={bod}
                    onChange={(e) => setBod(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">COD (&le; 250)</label>
                  <input
                    type="number"
                    value={cod}
                    onChange={(e) => setCod(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">O&G (&le; 10)</label>
                  <input
                    type="number"
                    step={0.1}
                    value={og}
                    onChange={(e) => setOg(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 flex justify-between items-center">
                <span className="text-charcoal-400">Compliance Status:</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                  status === 'WITHIN_CPCB_NORMS'
                    ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                    : 'bg-amber-950 text-amber-400 border border-amber-800'
                }`}>
                  {status.replace(/_/g, ' ')}
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
              >
                <FlaskConical className="w-4 h-4 text-gold-400" />
                <span>Log Official ETP Laboratory Reading</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* VIEW 3: Form 10 Hazardous Sludge Manifests */}
      {activeTab === 'sludge_manifests' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          {manifests.map((m) => (
            <div
              key={m.manifestForm10Number}
              className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
            >
              <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                <div>
                  <span className="text-xs font-bold text-gold-400">{m.manifestForm10Number}</span>
                  <h4 className="text-base font-bold text-ivory-100 mt-0.5">{m.wasteCategory.replace(/_/g, ' ')}</h4>
                  <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">{m.depotLocation}</div>
                </div>

                <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-emerald-950 text-emerald-400 border border-emerald-800">
                  {m.dispatchStatus.replace(/_/g, ' ')}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-[11px] space-y-1">
                <div className="flex justify-between text-charcoal-400">
                  <span>Gross Sludge Quantity:</span>
                  <strong className="text-ivory-100">{m.quantityMetricTonnes} Metric Tonnes</strong>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>GPS Tracked Carrier:</span>
                  <span className="text-ivory-200">{m.hazardousWasteCarrierVehicle}</span>
                </div>
                <div className="text-charcoal-400">
                  <span>Authorized TSDF Destination:</span>
                  <div className="text-emerald-400 font-sans mt-0.5">{m.authorizedTreatmentTsdfFacility}</div>
                </div>
                <div className="flex justify-between text-charcoal-400 pt-1">
                  <span>State PCB Form 10 Consent:</span>
                  <span className="text-gold-400">{m.tsdfClearanceApprovalNumber}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
