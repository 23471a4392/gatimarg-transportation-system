import React, { useState } from 'react';
import type { LabourMusterEntry, StaffCategory } from '../../types/labourCompliance';
import {
  INITIAL_LABOUR_MUSTER,
  LabourComplianceService,
} from '../../services/labourComplianceService';
import { AlertTriangle, CheckCircle2, FileSpreadsheet, Plus, ShieldCheck } from 'lucide-react';

export const LabourComplianceRegister: React.FC = () => {
  const [entries, setEntries] = useState<LabourMusterEntry[]>(INITIAL_LABOUR_MUSTER);
  const [activeTab, setActiveTab] = useState<'register' | 'add'>('register');

  const [empName, setEmpName] = useState('M. Srinivasulu');
  const [category, setCategory] = useState<StaffCategory>('HEAVY_DRIVER');
  const [depot, setDepot] = useState('HYD-MGBS-01');
  const [daysWorked, setDaysWorked] = useState(25);
  const [overtime, setOvertime] = useState(8);
  const [basicDa, setBasicDa] = useState(28000);
  const [years, setYears] = useState(7);

  const previewStatutory = LabourComplianceService.computeStatutoryDeductions(basicDa);
  const previewGratuity = LabourComplianceService.computeGratuity(basicDa, years);
  const previewCompliant = LabourComplianceService.isFormTCompliant(daysWorked, overtime);

  const totalGratuityLiability = entries.reduce((sum, e) => sum + e.gratuityAccruedInr, 0);
  const violations = entries.filter((e) => !e.formTCompliant).length;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const record: LabourMusterEntry = {
      employeeId: `EMP-${category.slice(0, 3)}-${Math.floor(400 + Math.random() * 599)}`,
      employeeName: empName,
      category,
      depotCode: depot,
      daysWorked: Number(daysWorked),
      overtimeHours: Number(overtime),
      monthlyBasicDaInr: Number(basicDa),
      yearsOfService: Number(years),
      pfContributionEmployeeInr: previewStatutory.pfEmployee,
      pfContributionEmployerInr: previewStatutory.pfEmployer,
      esiDeductionInr: previewStatutory.esiEmployee,
      gratuityAccruedInr: previewGratuity,
      formTCompliant: previewCompliant,
      lastWeeklyRestDate: new Date().toISOString().substring(0, 10),
    };
    setEntries([record, ...entries]);
    setActiveTab('register');
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <FileSpreadsheet className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Statutory Labour Compliance, Form T Muster Roll &amp; Gratuity Act 1972
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Motor Transport Workers Act 1961 rest caps, EPF 12%, ESI 0.75% (≤₹21k) &amp; accrued gratuity liability ledger
          </p>
        </div>

        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button type="button" onClick={() => setActiveTab('register')} className={`px-3 py-1.5 font-bold rounded-lg ${activeTab === 'register' ? 'bg-burgundy-800 text-ivory-100' : 'text-charcoal-400'}`}>
            Muster Roll ({entries.length})
          </button>
          <button type="button" onClick={() => setActiveTab('add')} className={`px-3 py-1.5 font-bold rounded-lg flex items-center gap-1 ${activeTab === 'add' ? 'bg-burgundy-800 text-ivory-100' : 'text-charcoal-400'}`}>
            <Plus className="w-3.5 h-3.5" /> Add Entry
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 font-mono text-xs">
        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800">
          <span className="text-[10px] text-charcoal-400 uppercase block">Total Staff Audited</span>
          <strong className="text-lg text-ivory-100">{entries.length}</strong>
        </div>
        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800">
          <span className="text-[10px] text-charcoal-400 uppercase block">Accrued Gratuity Liability</span>
          <strong className="text-lg text-gold-400">₹{totalGratuityLiability.toLocaleString()}</strong>
        </div>
        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800">
          <span className="text-[10px] text-charcoal-400 uppercase block">Form T Violations</span>
          <strong className={`text-lg ${violations > 0 ? 'text-red-400' : 'text-emerald-400'}`}>{violations}</strong>
        </div>
      </div>

      {activeTab === 'register' ? (
        <div className="overflow-x-auto">
          <table className="w-full text-xs font-mono text-left border-collapse">
            <thead>
              <tr className="text-[10px] uppercase text-charcoal-400 border-b border-charcoal-800">
                <th className="py-2 pr-3">Employee</th>
                <th className="py-2 pr-3">Role / Depot</th>
                <th className="py-2 pr-3">Days / OT</th>
                <th className="py-2 pr-3">Basic+DA</th>
                <th className="py-2 pr-3">PF / ESI</th>
                <th className="py-2 pr-3">Gratuity</th>
                <th className="py-2">Form T</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal-800/70">
              {entries.map((row) => (
                <tr key={row.employeeId}>
                  <td className="py-2.5 pr-3">
                    <div className="font-bold text-ivory-100">{row.employeeName}</div>
                    <div className="text-[10px] text-gold-400">{row.employeeId}</div>
                  </td>
                  <td className="py-2.5 pr-3 text-charcoal-300">
                    {row.category.replace(/_/g, ' ')}<div className="text-[10px] text-charcoal-500">{row.depotCode}</div>
                  </td>
                  <td className="py-2.5 pr-3">{row.daysWorked}d / {row.overtimeHours}h</td>
                  <td className="py-2.5 pr-3">₹{row.monthlyBasicDaInr.toLocaleString()}</td>
                  <td className="py-2.5 pr-3">₹{row.pfContributionEmployeeInr} / ₹{row.esiDeductionInr}</td>
                  <td className="py-2.5 pr-3 text-emerald-400 font-bold">₹{row.gratuityAccruedInr.toLocaleString()}</td>
                  <td className="py-2.5">
                    {row.formTCompliant ? (
                      <span className="inline-flex items-center gap-1 text-emerald-400"><CheckCircle2 className="w-3.5 h-3.5" /> Compliant</span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-red-400"><AlertTriangle className="w-3.5 h-3.5" /> Rest Due</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <form onSubmit={handleAdd} className="grid grid-cols-1 lg:grid-cols-2 gap-6 font-mono text-xs">
          <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
            <input value={empName} onChange={(e) => setEmpName(e.target.value)} required placeholder="Employee Name" className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-2 text-ivory-100" />
            <div className="grid grid-cols-2 gap-3">
              <select value={category} onChange={(e) => setCategory(e.target.value as StaffCategory)} className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-2 text-ivory-100">
                <option value="HEAVY_DRIVER">Heavy Driver</option>
                <option value="CONDUCTOR">Conductor</option>
                <option value="WORKSHOP_MECHANIC">Workshop Mechanic</option>
                <option value="DEPOT_SUPERVISOR">Depot Supervisor</option>
              </select>
              <input value={depot} onChange={(e) => setDepot(e.target.value)} required className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-2 text-ivory-100" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="text-[10px] text-charcoal-400">Days Worked</label><input type="number" value={daysWorked} onChange={(e) => setDaysWorked(Number(e.target.value))} className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-2 text-ivory-100" /></div>
              <div><label className="text-[10px] text-charcoal-400">OT Hours</label><input type="number" value={overtime} onChange={(e) => setOvertime(Number(e.target.value))} className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-2 text-ivory-100" /></div>
              <div><label className="text-[10px] text-charcoal-400">Basic + DA (INR)</label><input type="number" value={basicDa} onChange={(e) => setBasicDa(Number(e.target.value))} className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-2 text-gold-400" /></div>
              <div><label className="text-[10px] text-charcoal-400">Service Years</label><input type="number" value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-2 text-ivory-100" /></div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
            <div className="flex justify-between"><span className="text-charcoal-400">Employee PF (12%):</span><span>₹{previewStatutory.pfEmployee.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-charcoal-400">ESI (0.75% if ≤₹21k):</span><span>₹{previewStatutory.esiEmployee.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-charcoal-400">Gratuity Accrued:</span><strong className="text-emerald-400">₹{previewGratuity.toLocaleString()}</strong></div>
            <div className="flex justify-between"><span className="text-charcoal-400">Form T Compliance:</span><strong className={previewCompliant ? 'text-emerald-400' : 'text-red-400'}>{previewCompliant ? 'COMPLIANT' : 'EXCEEDS LIMIT'}</strong></div>
            <button type="submit" className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-gold-400" /> Record Statutory Muster Entry
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
