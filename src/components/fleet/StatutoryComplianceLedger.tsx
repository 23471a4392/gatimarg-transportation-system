import React from 'react';
import { useStore } from '../../hooks/useStore';
import { StatutoryComplianceEngine } from '../../services/complianceEngine';
import { 
  FileCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Calendar, 
  ShieldAlert, 
  FileText,
  Clock
} from 'lucide-react';

export const StatutoryComplianceLedger: React.FC = () => {
  const { buses, preTripInspections } = useStore();

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-5 text-ivory-100">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-charcoal-800 pb-4">
        <div>
          <h2 className="text-base font-bold text-ivory-100 flex items-center space-x-2">
            <FileCheck className="w-5 h-5 text-gold-400" />
            <span>Motor Vehicles Act Statutory Compliance & Permit Ledger</span>
          </h2>
          <p className="text-xs text-charcoal-400 font-mono">
            RTO Fitness (FC), Commercial Comprehensive Insurance, PUC & All-India Tourist Permits
          </p>
        </div>

        <div className="px-3 py-1 rounded-xl bg-charcoal-950 border border-charcoal-700 text-xs font-mono text-charcoal-300">
          Compliance Auditor: <strong className="text-emerald-400">Motor Transport Rules 1961</strong>
        </div>
      </div>

      {/* Grid of Bus Compliance Audits */}
      <div className="space-y-4">
        {buses.map((bus) => {
          // Generate realistic certificates list from bus maintenance fields
          const certs = [
            {
              certificateType: 'insurance' as const,
              certificateNumber: `INS-HDFC-COMM-${bus.busNumber.replace(/\s+/g, '')}`,
              issuingAuthority: 'HDFC ERGO General Insurance',
              issueDate: '2026-01-20',
              expiryDate: bus.maintenance.insuranceExpiry,
              isValid: true,
              daysRemaining: 180,
              renewalStatus: 'current' as const,
            },
            {
              certificateType: 'fitness' as const,
              certificateNumber: `FC-TS-RTO-${bus.busNumber.replace(/\s+/g, '')}`,
              issuingAuthority: 'Telangana Motor Vehicle Dept (RTO West)',
              issueDate: '2025-09-10',
              expiryDate: bus.maintenance.fitnessCertExpiry,
              isValid: true,
              daysRemaining: 160,
              renewalStatus: 'current' as const,
            },
            {
              certificateType: 'puc' as const,
              certificateNumber: `PUC-ONLINE-IND-${bus.busNumber.replace(/\s+/g, '').slice(-4)}`,
              issuingAuthority: 'MoRTH National PUC Portal',
              issueDate: '2026-06-15',
              expiryDate: bus.maintenance.pucExpiry,
              isValid: true,
              daysRemaining: 75,
              renewalStatus: 'current' as const,
            },
            {
              certificateType: 'national_permit' as const,
              certificateNumber: `AITP-AUTH-2026-${bus.busNumber.replace(/\s+/g, '')}`,
              issuingAuthority: 'All India Tourist Permit Authorization',
              issueDate: '2026-04-01',
              expiryDate: '2027-03-31',
              isValid: true,
              daysRemaining: 210,
              renewalStatus: 'current' as const,
            },
          ];

          const latestInsp = preTripInspections.find((i) => i.busId === bus.id);
          const audit = StatutoryComplianceEngine.auditVehicleCompliance(bus.id, bus.busNumber, certs, latestInsp);

          return (
            <div
              key={bus.id}
              className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-charcoal-850 pb-2.5">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-bold text-gold-400 font-mono">{bus.busNumber}</span>
                  <span className="text-xs text-charcoal-300 font-semibold">{bus.busType}</span>
                  <span className="text-[10px] text-charcoal-500 font-mono">({bus.operatorName})</span>
                </div>

                <div className="flex items-center space-x-2">
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase flex items-center space-x-1 ${
                    audit.isCompliantForDispatch
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : 'bg-red-950 text-red-400 border border-red-800'
                  }`}>
                    {audit.isCompliantForDispatch ? (
                      <>
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>Dispatch Authorized</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-3 h-3 text-red-400" />
                        <span>Dispatch Blocked</span>
                      </>
                    )}
                  </span>
                </div>
              </div>

              {/* Certificates Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 text-xs font-mono">
                {audit.certificatesAudited.map((c, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-charcoal-900 border border-charcoal-800 space-y-1">
                    <div className="text-[10px] uppercase text-charcoal-400 flex items-center justify-between">
                      <span>{c.type.replace('_', ' ')}</span>
                      <span className={`font-bold ${c.daysRemaining > 30 ? 'text-emerald-400' : 'text-amber-400'}`}>
                        {c.daysRemaining}d left
                      </span>
                    </div>
                    <div className="text-[11px] font-bold text-ivory-100 truncate" title={c.certificateNumber}>
                      {c.certificateNumber}
                    </div>
                    <div className="text-[10px] text-charcoal-400">Expires: {c.expiryDate}</div>
                  </div>
                ))}
              </div>

              {/* Pre-trip inspection banner */}
              <div className="flex items-center justify-between text-[11px] text-charcoal-400 pt-1 border-t border-charcoal-850">
                <div className="flex items-center space-x-2">
                  <span>Pre-Trip Physical Inspection:</span>
                  <span className={`font-bold font-mono ${
                    audit.preTripInspectionStatus === 'passed' ? 'text-emerald-400' : 'text-amber-400'
                  }`}>
                    {audit.preTripInspectionStatus === 'passed' ? '✓ Passed (Gate Pass Issued)' : 'Pending Inspection'}
                  </span>
                </div>

                <div className="font-mono text-charcoal-400">
                  Next Workshop Service: <strong className="text-gold-400">{bus.maintenance.nextServiceDue}</strong>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
