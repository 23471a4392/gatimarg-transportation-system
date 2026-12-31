export interface ComplianceChecklistRule {
  ruleId: string;
  authority: 'MoRTH' | 'CIRT' | 'CPCB' | 'PESO' | 'GSTN' | 'NPCI';
  title: string;
  frequency: 'PRE_TRIP' | 'DAILY' | 'MONTHLY' | 'ANNUAL';
  mandatory: boolean;
}

export const STATUTORY_COMPLIANCE_RULES: ComplianceChecklistRule[] = [
  { ruleId: 'MORTH-AIS140', authority: 'MoRTH', title: 'AIS-140 GPS & Panic Button Telemetry Heartbeat', frequency: 'PRE_TRIP', mandatory: true },
  { ruleId: 'MORTH-BAC00', authority: 'MoRTH', title: 'Zero-Tolerance Pre-Trip Breathalyzer BAC 0.00%', frequency: 'PRE_TRIP', mandatory: true },
  { ruleId: 'MORTH-PUC-BS6', authority: 'MoRTH', title: 'Valid BS-VI Pollution Under Control Certificate', frequency: 'MONTHLY', mandatory: true },
  { ruleId: 'CIRT-SIM-6DOF', authority: 'CIRT', title: 'Annual 6-DOF Night Simulator Recertification', frequency: 'ANNUAL', mandatory: true },
  { ruleId: 'CPCB-ETP-FORM10', authority: 'CPCB', title: 'ETP Sludge TCLP Assay & TSDF Form-10 Manifest', frequency: 'MONTHLY', mandatory: true },
  { ruleId: 'PESO-CNG-HYDRO', authority: 'PESO', title: 'CNG Cascade Cylinder Hydro-Test Verification', frequency: 'ANNUAL', mandatory: true },
  { ruleId: 'GSTN-SAC9964', authority: 'GSTN', title: '5% GST SAC 9964 E-Invoice Reconciliation', frequency: 'MONTHLY', mandatory: true },
  { ruleId: 'NPCI-NETC-AUDIT', authority: 'NPCI', title: 'FASTag Double-Debit & Wrong-Class Dispute Audit', frequency: 'DAILY', mandatory: false },
];

export function getMandatoryComplianceRules(): ComplianceChecklistRule[] {
  return STATUTORY_COMPLIANCE_RULES.filter((r) => r.mandatory);
}
