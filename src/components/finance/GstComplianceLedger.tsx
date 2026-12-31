import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { EWayBillRecord, Gstr1SummaryPeriod } from '../../types/gst';
import { GstComplianceService, GATIMARG_GSTIN } from '../../services/gstService';
import { 
  FileText, 
  Receipt, 
  CheckCircle2, 
  AlertTriangle, 
  QrCode, 
  Plus, 
  Printer, 
  Search, 
  Building2, 
  ArrowRight,
  ShieldCheck,
  Percent,
  Download
} from 'lucide-react';

const INITIAL_EWAY_BILLS: EWayBillRecord[] = [
  {
    id: 'ewb-1',
    ewayBillNumber: '241088492019',
    generatedAt: '2026-09-02T16:45:00Z',
    validUntil: '2026-09-04 23:59:59',
    consignorGstin: '36AAACK1234F1Z8',
    consignorTradeName: 'Sri Krishna Pharma Distributors',
    consigneeGstin: '37AABCA8841B1Z2',
    consigneeTradeName: 'Apollo Pharmacy Central Store',
    placeOfDeliveryState: 'Andhra Pradesh (37)',
    placeOfDeliveryPincode: '520002',
    consignmentValueInr: 65000,
    hsnCode: '3004',
    itemDescription: 'Medical formulations & diagnostic test reagents',
    transporterGstin: GATIMARG_GSTIN,
    transporterName: 'GatiMarg Transways Logistics Division',
    busVehicleNumber: 'TS 09 UA 7788',
    transportMode: 'ROAD_BUS_CARGO_HOLD',
    distanceKm: 275,
    partAStatus: 'VALID_ACTIVE',
    partBStatus: 'VEHICLE_UPDATED',
    qrCodeDigest: 'EWB:241088492019|GSTIN:36AAACK1234F1Z8|BUS:TS09UA7788|VAL:65000',
  },
  {
    id: 'ewb-2',
    ewayBillNumber: '241088492020',
    generatedAt: '2026-09-03T08:15:00Z',
    validUntil: '2026-09-05 23:59:59',
    consignorGstin: '36AABCP9910C1Z4',
    consignorTradeName: 'Telangana Precision Tools Ltd',
    consigneeGstin: '29AAACC4412K1Z9',
    consigneeTradeName: 'Bengaluru CNC Machine Works',
    placeOfDeliveryState: 'Karnataka (29)',
    placeOfDeliveryPincode: '560058',
    consignmentValueInr: 88000,
    hsnCode: '8207',
    itemDescription: 'Carbide cutting inserts and industrial milling tools',
    transporterGstin: GATIMARG_GSTIN,
    transporterName: 'GatiMarg Transways Logistics Division',
    busVehicleNumber: 'TS 08 UB 9900',
    transportMode: 'ROAD_BUS_CARGO_HOLD',
    distanceKm: 570,
    partAStatus: 'VALID_ACTIVE',
    partBStatus: 'VEHICLE_UPDATED',
    qrCodeDigest: 'EWB:241088492020|GSTIN:36AABCP9910C1Z4|BUS:TS08UB9900|VAL:88000',
  },
];

const GSTR1_CURRENT_PERIOD: Gstr1SummaryPeriod = {
  filingPeriodMonthYear: 'AUGUST 2026',
  returnFilingStatus: 'FILED_ARN_ISSUED',
  arnNumber: 'AA3608260198421',
  b2bInvoiceCount: 38,
  b2bTaxableValueInr: 485000,
  b2cInterstateTaxableValueInr: 1245000,
  b2cIntrastateTaxableValueInr: 890000,
  totalCgstCollectedInr: 44500,
  totalSgstCollectedInr: 44500,
  totalIgstCollectedInr: 86500,
  totalGrossGstPayableInr: 175500,
  inputTaxCreditOffsetInr: 52000,
  netCashGstRemittedInr: 123500,
};

export const GstComplianceLedger: React.FC = () => {
  const { bookings } = useStore();
  const [ewayBills, setEwayBills] = useState<EWayBillRecord[]>(INITIAL_EWAY_BILLS);
  const [activeTab, setActiveTab] = useState<'gstr1' | 'eway_bills' | 'generate_ewb'>('gstr1');
  const [searchQuery, setSearchQuery] = useState('');

  // Generate E-Way Bill Form State
  const [consignorGstin, setConsignorGstin] = useState('36AAACK1234F1Z8');
  const [consignorName, setConsignorName] = useState('Sri Krishna Pharma Distributors');
  const [consigneeGstin, setConsigneeGstin] = useState('37AABCA8841B1Z2');
  const [consigneeName, setConsigneeName] = useState('Apollo Pharmacy Central Store');
  const [destState, setDestState] = useState('Andhra Pradesh (37)');
  const [destPincode, setDestPincode] = useState('520002');
  const [itemVal, setItemVal] = useState(65000);
  const [hsn, setHsn] = useState('3004');
  const [desc, setDesc] = useState('Diagnostic medical testing reagents');
  const [busNumber, setBusNumber] = useState('TS 09 UA 7788');
  const [distKm, setDistKm] = useState(275);
  const [ewbSuccess, setEwbSuccess] = useState<EWayBillRecord | null>(null);

  const handleGenerateEwb = (e: React.FormEvent) => {
    e.preventDefault();
    if (Number(itemVal) < 50000) {
      alert('Statutory Rule 138 Notice: E-Way Bill is only mandatory for cargo valued at ₹50,000 or more.');
    }

    const generated = GstComplianceService.generateEWayBill({
      consignorGstin,
      consignorName,
      consigneeGstin,
      consigneeName,
      destinationState: destState,
      destinationPincode: destPincode,
      consignmentValueInr: Number(itemVal),
      hsnCode: hsn,
      itemDescription: desc,
      busVehicleNumber: busNumber,
      distanceKm: Number(distKm),
    });

    setEwayBills([generated, ...ewayBills]);
    setEwbSuccess(generated);
  };

  const filteredBills = ewayBills.filter((b) => {
    const q = searchQuery.toLowerCase();
    return (
      b.ewayBillNumber.toLowerCase().includes(q) ||
      b.consignorTradeName.toLowerCase().includes(q) ||
      b.consigneeTradeName.toLowerCase().includes(q) ||
      b.busVehicleNumber.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Percent className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Goods and Services Tax (GST) & National E-Way Bill (EWB) Gateway
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            GSTIN: <strong className="text-gold-400">{GATIMARG_GSTIN}</strong> &bull; SAC 9964 (Passenger 5%) &bull; SAC 9965 (Cargo 18%) &bull; CGST Rule 138 E-Way Bills
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('gstr1'); setEwbSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'gstr1'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            GSTR-1 Return Filing
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('eway_bills'); setEwbSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'eway_bills'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            E-Way Bills ({ewayBills.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('generate_ewb'); setEwbSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'generate_ewb'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Generate E-Way Bill</span>
          </button>
        </div>
      </div>

      {/* TAB 1: GSTR-1 Return Summary */}
      {activeTab === 'gstr1' && (
        <div className="space-y-5">
          {/* Statutory Filing Status Strip */}
          <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <div>
              <span className="text-charcoal-400 block text-[10px] uppercase">Filing Period:</span>
              <strong className="text-ivory-100 text-sm">{GSTR1_CURRENT_PERIOD.filingPeriodMonthYear}</strong>
            </div>

            <div>
              <span className="text-charcoal-400 block text-[10px] uppercase">Return Status:</span>
              <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-950 text-emerald-400 border border-emerald-800">
                {GSTR1_CURRENT_PERIOD.returnFilingStatus.replace(/_/g, ' ')}
              </span>
            </div>

            <div>
              <span className="text-charcoal-400 block text-[10px] uppercase">GSTN ARN Reference:</span>
              <span className="text-gold-400 font-bold">{GSTR1_CURRENT_PERIOD.arnNumber}</span>
            </div>

            <button
              type="button"
              onClick={() => alert(`Exporting GSTR-1 JSON Payload for Period ${GSTR1_CURRENT_PERIOD.filingPeriodMonthYear}\nARN: ${GSTR1_CURRENT_PERIOD.arnNumber}\nGross Tax: ₹${GSTR1_CURRENT_PERIOD.totalGrossGstPayableInr}`)}
              className="px-3.5 py-1.5 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 text-ivory-100 font-bold text-xs flex items-center space-x-1.5 transition"
            >
              <Download className="w-3.5 h-3.5 text-gold-400" />
              <span>Export GSTN JSON</span>
            </button>
          </div>

          {/* Table Breakdown Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-2 text-xs font-mono">
              <span className="text-[10px] uppercase text-gold-400 font-bold block">
                Table 4A: B2B Corporate Invoices
              </span>
              <div className="text-2xl font-black text-ivory-100">
                ₹{GSTR1_CURRENT_PERIOD.b2bTaxableValueInr.toLocaleString('en-IN')}
              </div>
              <div className="text-charcoal-400 text-[11px]">
                {GSTR1_CURRENT_PERIOD.b2bInvoiceCount} Verified Invoices with Client GSTIN
              </div>
            </div>

            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-2 text-xs font-mono">
              <span className="text-[10px] uppercase text-emerald-400 font-bold block">
                Table 5: B2C Interstate Tickets (IGST)
              </span>
              <div className="text-2xl font-black text-ivory-100">
                ₹{GSTR1_CURRENT_PERIOD.b2cInterstateTaxableValueInr.toLocaleString('en-IN')}
              </div>
              <div className="text-charcoal-400 text-[11px]">
                Telangana → AP / KA / MH Corridors
              </div>
            </div>

            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-2 text-xs font-mono">
              <span className="text-[10px] uppercase text-teal-400 font-bold block">
                Table 7: B2C Intrastate Tickets (CGST + SGST)
              </span>
              <div className="text-2xl font-black text-ivory-100">
                ₹{GSTR1_CURRENT_PERIOD.b2cIntrastateTaxableValueInr.toLocaleString('en-IN')}
              </div>
              <div className="text-charcoal-400 text-[11px]">
                Intra-State Telangana Routes
              </div>
            </div>
          </div>

          {/* Tax Collections & Cash Remittance Summary */}
          <div className="p-5 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
            <h4 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
              Tax Liability & ITC Adjustment Ledger (Form GSTR-3B Reconciliation)
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
              <div className="p-3 rounded-lg bg-charcoal-900">
                <span className="text-charcoal-500 text-[10px] block">CGST Collected (2.5%):</span>
                <strong className="text-ivory-100 text-sm">₹{GSTR1_CURRENT_PERIOD.totalCgstCollectedInr.toLocaleString('en-IN')}</strong>
              </div>

              <div className="p-3 rounded-lg bg-charcoal-900">
                <span className="text-charcoal-500 text-[10px] block">SGST Collected (2.5%):</span>
                <strong className="text-ivory-100 text-sm">₹{GSTR1_CURRENT_PERIOD.totalSgstCollectedInr.toLocaleString('en-IN')}</strong>
              </div>

              <div className="p-3 rounded-lg bg-charcoal-900">
                <span className="text-charcoal-500 text-[10px] block">IGST Collected (5%):</span>
                <strong className="text-ivory-100 text-sm">₹{GSTR1_CURRENT_PERIOD.totalIgstCollectedInr.toLocaleString('en-IN')}</strong>
              </div>

              <div className="p-3 rounded-lg bg-charcoal-900">
                <span className="text-charcoal-500 text-[10px] block">Net Cash Disbursed:</span>
                <strong className="text-emerald-400 text-sm">₹{GSTR1_CURRENT_PERIOD.netCashGstRemittedInr.toLocaleString('en-IN')}</strong>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: E-Way Bills Register */}
      {activeTab === 'eway_bills' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 12-digit E-Way Bill #, Consignor, Consignee, Bus Number..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="space-y-3">
            {filteredBills.map((ewb) => (
              <div
                key={ewb.id}
                className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-charcoal-850 pb-2.5">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-bold text-gold-400 font-mono tracking-wide">{ewb.ewayBillNumber}</span>
                    <span className="text-xs text-charcoal-300 font-sans font-semibold">
                      Bus: {ewb.busVehicleNumber}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-emerald-950 text-emerald-400 border border-emerald-800">
                      PART-A & PART-B VALID
                    </span>
                  </div>

                  <div className="text-right font-mono text-xs">
                    <span className="text-charcoal-400">Goods Value: </span>
                    <strong className="text-emerald-400 font-bold">₹{ewb.consignmentValueInr.toLocaleString('en-IN')}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <span className="text-[10px] text-charcoal-500 font-mono uppercase block">Consignor (From):</span>
                    <div className="font-bold text-ivory-100">{ewb.consignorTradeName}</div>
                    <div className="text-[11px] text-charcoal-400 font-mono">{ewb.consignorGstin}</div>
                  </div>

                  <div>
                    <span className="text-[10px] text-charcoal-500 font-mono uppercase block">Consignee (To):</span>
                    <div className="font-bold text-ivory-100">{ewb.consigneeTradeName}</div>
                    <div className="text-[11px] text-charcoal-400 font-mono">{ewb.consigneeGstin}</div>
                  </div>

                  <div>
                    <span className="text-[10px] text-charcoal-500 font-mono uppercase block">Cargo & Validity:</span>
                    <div className="text-ivory-100">{ewb.itemDescription} (HSN: {ewb.hsnCode})</div>
                    <div className="text-[10px] text-charcoal-400 font-mono">Valid through: {ewb.validUntil}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-charcoal-850 text-xs font-mono">
                  <span className="text-charcoal-400 text-[11px]">
                    Distance: <strong>{ewb.distanceKm} km</strong> &bull; Delivery: {ewb.placeOfDeliveryState} (PIN: {ewb.placeOfDeliveryPincode})
                  </span>

                  <button
                    type="button"
                    onClick={() => alert(`Official National E-Way Bill: ${ewb.ewayBillNumber}\nConsignor: ${ewb.consignorTradeName} (${ewb.consignorGstin})\nConsignee: ${ewb.consigneeTradeName}\nVehicle: ${ewb.busVehicleNumber}\nValue: ₹${ewb.consignmentValueInr}\nValidity: ${ewb.validUntil}`)}
                    className="px-3 py-1 rounded bg-charcoal-800 hover:bg-charcoal-700 text-gold-300 font-semibold border border-charcoal-700 flex items-center space-x-1"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print Checkpost Slip</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: Generate New E-Way Bill */}
      {activeTab === 'generate_ewb' && (
        <form onSubmit={handleGenerateEwb} className="space-y-4">
          {ewbSuccess && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>E-WAY BILL GENERATED UNDER RULE 138: {ewbSuccess.ewayBillNumber}</span>
              </div>
              <p>
                NIC Portal Barcode generated for vehicle <strong>{ewbSuccess.busVehicleNumber}</strong>. Valid through <strong>{ewbSuccess.validUntil}</strong> for interstate highway transit.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Consignor */}
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Consignor (Supplier) Details
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Consignor GSTIN</label>
                <input
                  type="text"
                  value={consignorGstin}
                  onChange={(e) => setConsignorGstin(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono uppercase focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Consignor Legal Trade Name</label>
                <input
                  type="text"
                  value={consignorName}
                  onChange={(e) => setConsignorName(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Transporter Details</label>
                <div className="p-2.5 rounded-lg bg-charcoal-900 text-[11px] font-mono text-charcoal-300">
                  Transporter ID: <strong className="text-ivory-100">{GATIMARG_GSTIN}</strong> (GatiMarg Transways)
                </div>
              </div>
            </div>

            {/* Consignee */}
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Consignee (Recipient) Details
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Consignee GSTIN</label>
                <input
                  type="text"
                  value={consigneeGstin}
                  onChange={(e) => setConsigneeGstin(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono uppercase focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Consignee Trade Name</label>
                <input
                  type="text"
                  value={consigneeName}
                  onChange={(e) => setConsigneeName(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Destination State</label>
                  <select
                    value={destState}
                    onChange={(e) => setDestState(e.target.value)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  >
                    <option value="Andhra Pradesh (37)">Andhra Pradesh (37)</option>
                    <option value="Karnataka (29)">Karnataka (29)</option>
                    <option value="Maharashtra (27)">Maharashtra (27)</option>
                    <option value="Tamil Nadu (33)">Tamil Nadu (33)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Delivery PIN Code</label>
                  <input
                    type="text"
                    value={destPincode}
                    onChange={(e) => setDestPincode(e.target.value)}
                    required
                    maxLength={6}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* Consignment & Vehicle Item Details */}
          <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
            <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
              Consignment Valuation & Hold Assignment
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div>
                <label className="block text-[10px] text-charcoal-400 mb-1">Invoice Value (₹)</label>
                <input
                  type="number"
                  value={itemVal}
                  onChange={(e) => setItemVal(Number(e.target.value))}
                  min={1000}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono font-bold"
                />
              </div>

              <div>
                <label className="block text-[10px] text-charcoal-400 mb-1">HSN Code</label>
                <input
                  type="text"
                  value={hsn}
                  onChange={(e) => setHsn(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] text-charcoal-400 mb-1">Bus Number (Part-B)</label>
                <input
                  type="text"
                  value={busNumber}
                  onChange={(e) => setBusNumber(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] text-charcoal-400 mb-1">Transit Distance (km)</label>
                <input
                  type="number"
                  value={distKm}
                  onChange={(e) => setDistKm(Number(e.target.value))}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                />
              </div>

              <div className="sm:col-span-1">
                <label className="block text-[10px] text-charcoal-400 mb-1">Rule 138 Status</label>
                <div className={`px-2 py-1.5 rounded-lg text-[10px] font-mono font-bold text-center ${
                  Number(itemVal) >= 50000 ? 'bg-amber-950 text-amber-400 border border-amber-800' : 'bg-charcoal-900 text-charcoal-400'
                }`}>
                  {Number(itemVal) >= 50000 ? 'MANDATORY (> ₹50k)' : 'OPTIONAL (< ₹50k)'}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[11px] text-charcoal-400 mb-1">Commodity / Item Description</label>
              <input
                type="text"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                required
                className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-2"
            >
              <Receipt className="w-4 h-4 text-gold-400" />
              <span>Generate 12-Digit E-Way Bill & Issue Part-B Slip</span>
            </button>
          </div>
        </form>
      )}

    </div>
  );
};
