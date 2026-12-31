import React, { useState } from 'react';
import {
  SludgeToxicityAssayReport,
  SludgeToxicityClassification,
} from '../../types/sludgeToxicity';
import {
  INITIAL_SLUDGE_REPORTS,
  SludgeToxicityService,
} from '../../services/sludgeToxicityService';
import {
  FlaskConical,
  AlertTriangle,
  CheckCircle2,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  FileText,
} from 'lucide-react';

export const DepotSludgeToxicityConsole: React.FC = () => {
  const [reports, setReports] = useState<SludgeToxicityAssayReport[]>(INITIAL_SLUDGE_REPORTS);
  const [activeTab, setActiveTab] = useState<'ledger' | 'new_assay'>('ledger');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterClass, setFilterClass] = useState<'ALL' | SludgeToxicityClassification>('ALL');

  const [depotLocation, setDepotLocation] = useState('Hyderabad Central Maintenance Depot & Automated Wash Plant');
  const [batchNumber, setBatchNumber] = useState('BATCH-FILTERPRESS-2026-40');
  const [moisturePct, setMoisturePct] = useState(23.5);
  const [tphMgKg, setTphMgKg] = useState(580);
  const [leadPb, setLeadPb] = useState(16.4);
  const [cadmiumCd, setCadmiumCd] = useState(1.1);
  const [chromiumCr, setChromiumCr] = useState(20.5);
  const [nickelNi, setNickelNi] = useState(12.2);
  const [zincZn, setZincZn] = useState(98.0);
  const [tonnage, setTonnage] = useState(4.1);
  const [chemist, setChemist] = useState('Dr. T. Sudhakar (CPCB Accredited Lab)');
  const [createdReport, setCreatedReport] = useState<SludgeToxicityAssayReport | null>(null);

  const liveClassification = SludgeToxicityService.evaluateSludge(
    Number(tphMgKg),
    Number(leadPb),
    Number(cadmiumCd)
  );

  const totalTonnage = reports.reduce((sum, r) => sum + r.disposalConsignmentTonnage, 0);
  const criticalCount = reports.filter((r) => r.classification === 'CRITICAL_HIGH_LEACHATE_CONTAINMENT').length;
  const nonHazardCount = reports.filter((r) => r.classification === 'NON_HAZARDOUS_COMPLIANT_LANDFILL').length;

  const handleSubmitAssay = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `SLG-TOX-2026-08${Math.floor(20 + Math.random() * 80)}`;
    const form10 = `TGPCB-HW-FORM10-${Math.floor(10000 + Math.random() * 90000)}`;
    const leachateOk = Number(leadPb) <= 50 && Number(cadmiumCd) <= 5 && Number(chromiumCr) <= 50;

    const entry: SludgeToxicityAssayReport = {
      assayReportId: id,
      depotFacilityLocation: depotLocation,
      sludgeBatchNumber: batchNumber,
      samplingDate: new Date().toISOString().substring(0, 10),
      moistureContentPercent: Number(moisturePct),
      totalPetroleumHydrocarbonsTphMgKg: Number(tphMgKg),
      heavyMetals: {
        leadPbMgKg: Number(leadPb),
        cadmiumCdMgKg: Number(cadmiumCd),
        chromiumCrMgKg: Number(chromiumCr),
        nickelNiMgKg: Number(nickelNi),
        zincZnMgKg: Number(zincZn),
      },
      leachateToxicityCharacteristicTclpStatus: leachateOk ? 'PASSED_WITHIN_CPCB_LIMITS' : 'EXCEEDED_LEACHATE_LIMIT',
      classification: liveClassification,
      certifiedEnvironmentalChemist: chemist,
      tsdfDisposalManifestForm10Number: form10,
      disposalConsignmentTonnage: Number(tonnage),
    };

    setReports([entry, ...reports]);
    setCreatedReport(entry);
  };

  const filteredReports = reports.filter((r) => {
    const matchesClass = filterClass === 'ALL' || r.classification === filterClass;
    const q = searchQuery.toLowerCase();
    const matchesText =
      r.assayReportId.toLowerCase().includes(q) ||
      r.sludgeBatchNumber.toLowerCase().includes(q) ||
      r.depotFacilityLocation.toLowerCase().includes(q) ||
      (r.tsdfDisposalManifestForm10Number || '').toLowerCase().includes(q);
    return matchesClass && matchesText;
  });

  const badgeForClass = (cls: SludgeToxicityClassification) => {
    if (cls === 'NON_HAZARDOUS_COMPLIANT_LANDFILL') {
      return 'bg-emerald-950 text-emerald-400 border border-emerald-800';
    }
    if (cls === 'CRITICAL_HIGH_LEACHATE_CONTAINMENT') {
      return 'bg-red-950 text-red-400 border border-red-800 animate-pulse';
    }
    return 'bg-amber-950 text-amber-400 border border-amber-800';
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <FlaskConical className="w-5 h-5 text-emerald-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Depot ETP Sludge Toxicity Assay &amp; TSDF Form-10 Disposal Ledger
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            CPCB Hazardous Waste Rules 2016 TCLP heavy-metal assay, TPH monitoring &amp; secure landfill manifest control
          </p>
        </div>

        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('ledger'); setCreatedReport(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'ledger' ? 'bg-burgundy-800 text-ivory-100 shadow-sm' : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Assay Reports ({reports.length})
          </button>
          <button
            type="button"
            onClick={() => { setActiveTab('new_assay'); setCreatedReport(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_assay' ? 'bg-burgundy-800 text-ivory-100 shadow-sm' : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Log Sludge Assay</span>
          </button>
        </div>
      </div>

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono text-xs">
        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800">
          <span className="text-[10px] text-charcoal-400 uppercase block">Total Consignments</span>
          <strong className="text-lg text-ivory-100">{reports.length}</strong>
        </div>
        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800">
          <span className="text-[10px] text-charcoal-400 uppercase block">Sludge Volume (Tons)</span>
          <strong className="text-lg text-gold-400">{totalTonnage.toFixed(1)} T</strong>
        </div>
        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800">
          <span className="text-[10px] text-charcoal-400 uppercase block">Non-Hazardous Batches</span>
          <strong className="text-lg text-emerald-400">{nonHazardCount}</strong>
        </div>
        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800">
          <span className="text-[10px] text-charcoal-400 uppercase block">Critical Containment</span>
          <strong className="text-lg text-red-400">{criticalCount}</strong>
        </div>
      </div>

      {activeTab === 'ledger' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Assay ID, Batch #, Depot, Form-10..."
                className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
              />
            </div>
            <select
              value={filterClass}
              onChange={(e) => setFilterClass(e.target.value as 'ALL' | SludgeToxicityClassification)}
              className="bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-2 text-xs text-ivory-100"
            >
              <option value="ALL">All Classifications</option>
              <option value="NON_HAZARDOUS_COMPLIANT_LANDFILL">Non-Hazardous Compliant</option>
              <option value="HAZARDOUS_TSDF_SECURE_LANDFILL_MANDATORY">Hazardous TSDF Required</option>
              <option value="CRITICAL_HIGH_LEACHATE_CONTAINMENT">Critical High Leachate</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            {filteredReports.map((rep) => (
              <div key={rep.assayReportId} className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
                <div className="flex items-start justify-between border-b border-charcoal-800 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{rep.assayReportId}</span>
                    <h4 className="text-sm font-bold text-ivory-100 mt-0.5">{rep.sludgeBatchNumber}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">{rep.depotFacilityLocation}</div>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${badgeForClass(rep.classification)}`}>
                    {rep.classification.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-1.5 text-center text-[10px]">
                  {[
                    { label: 'Pb', val: rep.heavyMetals.leadPbMgKg, lim: 50 },
                    { label: 'Cd', val: rep.heavyMetals.cadmiumCdMgKg, lim: 5 },
                    { label: 'Cr', val: rep.heavyMetals.chromiumCrMgKg, lim: 50 },
                    { label: 'Ni', val: rep.heavyMetals.nickelNiMgKg, lim: 50 },
                    { label: 'Zn', val: rep.heavyMetals.zincZnMgKg, lim: 200 },
                  ].map((m) => (
                    <div key={m.label} className="p-1.5 rounded bg-charcoal-900 border border-charcoal-800">
                      <span className="text-charcoal-400 block text-[9px]">{m.label}</span>
                      <strong className={m.val > m.lim ? 'text-red-400' : 'text-emerald-400'}>{m.val}</strong>
                    </div>
                  ))}
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-[11px] space-y-1">
                  <div className="flex justify-between">
                    <span className="text-charcoal-400">TPH (mg/kg):</span>
                    <strong className={rep.totalPetroleumHydrocarbonsTphMgKg > 1000 ? 'text-red-400' : 'text-ivory-100'}>
                      {rep.totalPetroleumHydrocarbonsTphMgKg} mg/kg
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal-400">Moisture / Tonnage:</span>
                    <span className="text-ivory-200">{rep.moistureContentPercent}% &bull; {rep.disposalConsignmentTonnage} T</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal-400">TCLP Status:</span>
                    <strong className={rep.leachateToxicityCharacteristicTclpStatus === 'PASSED_WITHIN_CPCB_LIMITS' ? 'text-emerald-400' : 'text-red-400'}>
                      {rep.leachateToxicityCharacteristicTclpStatus.replace(/_/g, ' ')}
                    </strong>
                  </div>
                  <div className="flex justify-between text-[10px] pt-1 border-t border-charcoal-800">
                    <span className="text-charcoal-400 flex items-center gap-1"><FileText className="w-3 h-3" /> Form-10:</span>
                    <span className="text-gold-400">{rep.tsdfDisposalManifestForm10Number}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center text-[10px] text-charcoal-500">
                  <span>{rep.certifiedEnvironmentalChemist}</span>
                  <span>{rep.samplingDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'new_assay' && (
        <form onSubmit={handleSubmitAssay} className="space-y-5 font-mono text-xs">
          {createdReport && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>
                Assay <strong>{createdReport.assayReportId}</strong> recorded ({createdReport.classification.replace(/_/g, ' ')}). Manifest: {createdReport.tsdfDisposalManifestForm10Number}.
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider">Sample Batch Metadata</h3>
              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Depot Facility</label>
                <input
                  type="text"
                  value={depotLocation}
                  onChange={(e) => setDepotLocation(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Batch Number</label>
                  <input
                    type="text"
                    value={batchNumber}
                    onChange={(e) => setBatchNumber(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Consignment (Tons)</label>
                  <input
                    type="number"
                    step={0.1}
                    value={tonnage}
                    onChange={(e) => setTonnage(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Moisture (%)</label>
                  <input
                    type="number"
                    step={0.1}
                    value={moisturePct}
                    onChange={(e) => setMoisturePct(Number(e.target.value))}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">TPH (mg/kg)</label>
                  <input
                    type="number"
                    value={tphMgKg}
                    onChange={(e) => setTphMgKg(Number(e.target.value))}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-bold"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Certified Chemist</label>
                <input
                  type="text"
                  value={chemist}
                  onChange={(e) => setChemist(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider">Heavy Metals Assay (mg/kg)</h3>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[10px] text-charcoal-400 mb-1">Lead (Pb &le;50)</label>
                  <input type="number" step={0.1} value={leadPb} onChange={(e) => setLeadPb(Number(e.target.value))} className="w-full bg-charcoal-900 border border-charcoal-700 rounded p-1.5 text-ivory-100" />
                </div>
                <div>
                  <label className="block text-[10px] text-charcoal-400 mb-1">Cadmium (Cd &le;5)</label>
                  <input type="number" step={0.1} value={cadmiumCd} onChange={(e) => setCadmiumCd(Number(e.target.value))} className="w-full bg-charcoal-900 border border-charcoal-700 rounded p-1.5 text-ivory-100" />
                </div>
                <div>
                  <label className="block text-[10px] text-charcoal-400 mb-1">Chromium (Cr &le;50)</label>
                  <input type="number" step={0.1} value={chromiumCr} onChange={(e) => setChromiumCr(Number(e.target.value))} className="w-full bg-charcoal-900 border border-charcoal-700 rounded p-1.5 text-ivory-100" />
                </div>
                <div>
                  <label className="block text-[10px] text-charcoal-400 mb-1">Nickel (Ni &le;50)</label>
                  <input type="number" step={0.1} value={nickelNi} onChange={(e) => setNickelNi(Number(e.target.value))} className="w-full bg-charcoal-900 border border-charcoal-700 rounded p-1.5 text-ivory-100" />
                </div>
                <div>
                  <label className="block text-[10px] text-charcoal-400 mb-1">Zinc (Zn &le;200)</label>
                  <input type="number" step={0.1} value={zincZn} onChange={(e) => setZincZn(Number(e.target.value))} className="w-full bg-charcoal-900 border border-charcoal-700 rounded p-1.5 text-ivory-100" />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 flex items-center justify-between">
                <span className="text-charcoal-400">Live CPCB Classification:</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${badgeForClass(liveClassification)}`}>
                  {liveClassification.replace(/_/g, ' ')}
                </span>
              </div>

              {liveClassification === 'CRITICAL_HIGH_LEACHATE_CONTAINMENT' && (
                <div className="p-3 rounded-xl bg-red-950/60 border border-red-800 text-red-300 text-[11px] flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>Double-lined drum containment required before TSDF transport.</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs flex items-center justify-center gap-2 transition"
              >
                <ShieldCheck className="w-4 h-4 text-gold-400" />
                <span>Certify Assay &amp; Generate Form-10 Manifest</span>
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};
