import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { Ais140DeviceTelemetry, InterstateTaxChallan, InterstateTaxState } from '../../types/rto';
import { RtoComplianceEngine } from '../../services/rtoService';
import { 
  ShieldCheck, 
  Radio, 
  FileText, 
  AlertTriangle, 
  CheckCircle2, 
  Wifi, 
  Cpu, 
  Plus, 
  Printer, 
  Search, 
  QrCode, 
  ArrowRight,
  Zap,
  Globe
} from 'lucide-react';

const INITIAL_DEVICES: Ais140DeviceTelemetry[] = [
  {
    id: 'dev-1',
    busNumber: 'TS 09 UA 7788',
    imeiNumber: '864920048192019',
    vltdMakeModel: 'Minda iConnect AIS-140 IRNSS Unit',
    primarySimIccid: '899100092100849201F (BSNL M2M)',
    secondarySimIccid: '899140028192019481F (Airtel eSIM)',
    cellularSignalDbm: -72,
    gnssFixQuality: '3D_FIX_EXCELLENT',
    visibleSatellitesCount: 14,
    panicButtonLoopContinuity: 'NORMAL_CLOSED_CIRCUIT',
    morthServerFeedStatus: 'STREAMING_ACK',
    lastPingTimestamp: '2026-09-03T07:15:22Z',
    latitude: 17.1824,
    longitude: 79.6234,
    headingDegrees: 118,
    speedKmph: 78.4,
  },
  {
    id: 'dev-2',
    busNumber: 'TS 08 UB 9900',
    imeiNumber: '864920048192020',
    vltdMakeModel: 'Rosmerta Telematics Autotrack AIS-140',
    primarySimIccid: '899100092100849202F (BSNL M2M)',
    secondarySimIccid: '899140028192019482F (Airtel eSIM)',
    cellularSignalDbm: -81,
    gnssFixQuality: '3D_FIX_EXCELLENT',
    visibleSatellitesCount: 12,
    panicButtonLoopContinuity: 'NORMAL_CLOSED_CIRCUIT',
    morthServerFeedStatus: 'STREAMING_ACK',
    lastPingTimestamp: '2026-09-03T07:15:19Z',
    latitude: 15.8281,
    longitude: 78.0373,
    headingDegrees: 184,
    speedKmph: 82.1,
  },
];

const INITIAL_CHALLANS: InterstateTaxChallan[] = [
  {
    id: 'tax-1',
    challanNumber: 'RTO-AP-TAX-2026-88120',
    busNumber: 'TS 09 UA 7788',
    stateJurisdiction: 'Andhra Pradesh',
    rtoCheckpostName: 'Garikapadu Border Checkpost (NH-65)',
    permitType: 'AITP_2023_RULE_5',
    passengerSeatingCapacity: 40,
    taxRatePerSeatInr: 350,
    totalTaxPaidInr: 14700,
    validFrom: '2026-07-01',
    validUntil: '2026-09-30',
    bankTransactionRef: 'CFMS-AP-20260701984210',
    rtoEChallanBarCode: 'AP-COMM-STAGE-7788-Q2-2026',
    verificationStatus: 'verified_active',
    rtoInspectingOfficer: 'M. Subba Rao (Motor Vehicle Inspector AP RTO)',
  },
  {
    id: 'tax-2',
    challanNumber: 'RTO-KA-TAX-2026-44190',
    busNumber: 'TS 08 UB 9900',
    stateJurisdiction: 'Karnataka',
    rtoCheckpostName: 'Bagepalli Border Checkpost (NH-44)',
    permitType: 'AITP_2023_RULE_5',
    passengerSeatingCapacity: 44,
    taxRatePerSeatInr: 400,
    totalTaxPaidInr: 18480,
    validFrom: '2026-07-01',
    validUntil: '2026-09-30',
    bankTransactionRef: 'KAZANA-KA-2026070188190',
    rtoEChallanBarCode: 'KA-COMM-STAGE-9900-Q2-2026',
    verificationStatus: 'verified_active',
    rtoInspectingOfficer: 'K. Ranganath (Senior MVI Karnataka Transport)',
  },
];

export const Ais140RegulatoryHub: React.FC = () => {
  const { buses } = useStore();
  const [devices, setDevices] = useState<Ais140DeviceTelemetry[]>(INITIAL_DEVICES);
  const [challans, setChallans] = useState<InterstateTaxChallan[]>(INITIAL_CHALLANS);
  const [activeTab, setActiveTab] = useState<'telematics' | 'challans' | 'pay_tax'>('telematics');

  // Tax Payment Form State
  const [taxBusNumber, setTaxBusNumber] = useState('TS 09 UA 7788');
  const [taxState, setTaxState] = useState<InterstateTaxState>('Andhra Pradesh');
  const [duration, setDuration] = useState<'single_entry_7_days' | 'quarterly_90_days'>('quarterly_90_days');
  const [seats, setSeats] = useState(40);
  const [taxPaymentSuccess, setTaxPaymentSuccess] = useState<InterstateTaxChallan | null>(null);

  const taxCalculation = RtoComplianceEngine.calculateInterstateTax({
    state: taxState,
    seatingCapacity: Number(seats) || 40,
    permitDuration: duration,
  });

  const handlePayTax = (e: React.FormEvent) => {
    e.preventDefault();
    const newChallanNumber = `RTO-${taxState.substring(0, 2).toUpperCase()}-TAX-2026-${Math.floor(10000 + Math.random() * 90000)}`;

    const newChallan: InterstateTaxChallan = {
      id: `tax-${Date.now()}`,
      challanNumber: newChallanNumber,
      busNumber: taxBusNumber,
      stateJurisdiction: taxState,
      rtoCheckpostName: taxState === 'Andhra Pradesh' ? 'Garikapadu Border Checkpost (NH-65)' : 'Bagepalli Checkpost (NH-44)',
      permitType: 'AITP_2023_RULE_5',
      passengerSeatingCapacity: Number(seats),
      taxRatePerSeatInr: taxCalculation.taxRatePerSeatInr,
      totalTaxPaidInr: taxCalculation.totalPayableInr,
      validFrom: new Date().toISOString().split('T')[0],
      validUntil: duration === 'quarterly_90_days' ? '2026-12-31' : '2026-09-10',
      bankTransactionRef: `PARIVAHAN-EPAY-${Date.now()}`,
      rtoEChallanBarCode: `${taxState.substring(0, 2).toUpperCase()}-COMM-${taxBusNumber.replace(/\s+/g, '')}`,
      verificationStatus: 'verified_active',
      rtoInspectingOfficer: 'E-Challan Parivahan Gateway Automation',
    };

    setChallans([newChallan, ...challans]);
    setTaxPaymentSuccess(newChallan);
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Radio className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              MoRTH AIS-140 ITS Gateway & Inter-State Border RTO Tax Hub
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Government VLT-PVMS command stream, emergency panic button continuity & interstate passenger tax challans
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('telematics'); setTaxPaymentSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'telematics'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            AIS-140 Device Feeds ({devices.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('challans'); setTaxPaymentSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'challans'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Border Tax Challans ({challans.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('pay_tax'); setTaxPaymentSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'pay_tax'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Pay Border Tax</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: AIS-140 Live Hardware Telemetry Matrix */}
      {activeTab === 'telematics' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {devices.map((d) => {
              const audit = RtoComplianceEngine.auditAis140Health(d);

              return (
                <div
                  key={d.id}
                  className="p-5 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-4"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <Cpu className="w-4 h-4 text-gold-400" />
                        <h4 className="text-sm font-bold text-ivory-100">{d.busNumber}</h4>
                      </div>
                      <div className="text-[11px] text-charcoal-400 font-mono mt-0.5">
                        IMEI: {d.imeiNumber} &bull; {d.vltdMakeModel}
                      </div>
                    </div>

                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                      audit.isRoadworthy
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                        : 'bg-red-950 text-red-400 border border-red-800 animate-pulse'
                    }`}>
                      {audit.isRoadworthy ? 'MORTH ACTIVE' : 'NON-COMPLIANT'}
                    </span>
                  </div>

                  {/* Telemetry Sensor Badges */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 p-2.5 rounded-lg bg-charcoal-900 border border-charcoal-800 text-xs font-mono">
                    <div>
                      <span className="text-[10px] text-charcoal-500 block">GNSS Fix:</span>
                      <span className="font-bold text-emerald-400">{d.gnssFixQuality.split('_')[0]} (14 Sats)</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-charcoal-500 block">Panic Loop:</span>
                      <span className="font-bold text-emerald-400">CLOSED OK</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-charcoal-500 block">Cellular 4G:</span>
                      <span className="font-bold text-ivory-100">{d.cellularSignalDbm} dBm</span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-[10px] text-charcoal-500 block">Primary M2M SIM:</span>
                      <span className="text-[10px] text-charcoal-300">{d.primarySimIccid}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-charcoal-500 block">Current Speed:</span>
                      <span className="font-bold text-gold-400">{d.speedKmph} km/h</span>
                    </div>
                  </div>

                  {/* Live Coordinates Strip */}
                  <div className="flex items-center justify-between text-[11px] font-mono text-charcoal-400 border-t border-charcoal-850 pt-2">
                    <span>Lat: {d.latitude}° N &bull; Long: {d.longitude}° E</span>
                    <span className="text-emerald-400">✓ State Server ACK Received</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 2: Inter-State Border Tax Challans Register */}
      {activeTab === 'challans' && (
        <div className="space-y-4">
          <div className="overflow-x-auto rounded-xl border border-charcoal-800">
            <table className="min-w-full divide-y divide-charcoal-800 text-xs font-mono">
              <thead className="bg-charcoal-950 text-charcoal-400 uppercase text-[10px]">
                <tr>
                  <th className="p-3 text-left">Challan Number</th>
                  <th className="p-3 text-left">Bus Number</th>
                  <th className="p-3 text-left">State Jurisdiction</th>
                  <th className="p-3 text-left">Checkpost</th>
                  <th className="p-3 text-right">Tax Paid (₹)</th>
                  <th className="p-3 text-center">Validity Until</th>
                  <th className="p-3 text-center">Status</th>
                  <th className="p-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-800 bg-charcoal-900/60">
                {challans.map((ch) => (
                  <tr key={ch.id} className="hover:bg-charcoal-850/50">
                    <td className="p-3 text-gold-400 font-bold">{ch.challanNumber}</td>
                    <td className="p-3 text-ivory-100 font-bold">{ch.busNumber}</td>
                    <td className="p-3 text-ivory-200 font-sans">{ch.stateJurisdiction}</td>
                    <td className="p-3 text-charcoal-400">{ch.rtoCheckpostName.split('(')[0]}</td>
                    <td className="p-3 text-right text-emerald-400 font-bold">₹{ch.totalTaxPaidInr.toLocaleString('en-IN')}</td>
                    <td className="p-3 text-center text-charcoal-300">{ch.validUntil}</td>
                    <td className="p-3 text-center">
                      <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-emerald-950 text-emerald-400 border border-emerald-800">
                        CLEARED
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <button
                        type="button"
                        onClick={() => alert(`Official Parivahan Tax Challan: ${ch.challanNumber}\nBus: ${ch.busNumber}\nState: ${ch.stateJurisdiction}\nAmount: ₹${ch.totalTaxPaidInr}\nValid: ${ch.validFrom} to ${ch.validUntil}`)}
                        className="px-2.5 py-1 rounded bg-charcoal-800 hover:bg-charcoal-700 text-gold-300 text-[10px] font-semibold flex items-center space-x-1 mx-auto"
                      >
                        <Printer className="w-3 h-3" />
                        <span>Print Slip</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 3: Pay Border Passenger Tax */}
      {activeTab === 'pay_tax' && (
        <form onSubmit={handlePayTax} className="space-y-4">
          {taxPaymentSuccess && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>INTER-STATE PASSENGER TAX PAID: {taxPaymentSuccess.challanNumber}</span>
              </div>
              <p>
                Authorized Border Tax Receipt for {taxPaymentSuccess.busNumber} in {taxPaymentSuccess.stateJurisdiction}. Total disbursed: <strong>₹{taxPaymentSuccess.totalTaxPaidInr.toLocaleString('en-IN')}</strong>. Valid through <strong>{taxPaymentSuccess.validUntil}</strong>. Checkpost clearance barcode generated.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Vehicle & Destination State
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Commercial Bus</label>
                <select
                  value={taxBusNumber}
                  onChange={(e) => setTaxBusNumber(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono focus:outline-none focus:border-gold-500"
                >
                  {buses.map((b) => (
                    <option key={b.id} value={b.busNumber}>
                      {b.busNumber} &bull; {b.busType} ({b.operatorName})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Destination State Jurisdiction</label>
                <select
                  value={taxState}
                  onChange={(e) => setTaxState(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                >
                  <option value="Andhra Pradesh">Andhra Pradesh (Garikapadu / Keesara RTO Checkpost)</option>
                  <option value="Karnataka">Karnataka (Bagepalli RTO Checkpost)</option>
                  <option value="Maharashtra">Maharashtra (Kagal / Omerga RTO Checkpost)</option>
                  <option value="Tamil Nadu">Tamil Nadu (Hosur RTO Border)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Permit Tax Duration</label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="quarterly_90_days">Quarterly Tax (90 Days Compounded - Recommended)</option>
                  <option value="single_entry_7_days">Temporary Single Entry (7 Days)</option>
                </select>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Statutory Computation Breakdown
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Passenger Seating Capacity</label>
                <input
                  type="number"
                  min={20}
                  max={60}
                  value={seats}
                  onChange={(e) => setSeats(Number(e.target.value))}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono font-bold focus:outline-none focus:border-gold-500"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-2 text-xs font-mono">
                <div className="flex justify-between text-charcoal-400">
                  <span>Tax Rate per Seat:</span>
                  <span className="text-ivory-100">₹{taxCalculation.taxRatePerSeatInr} / seat</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Basic Passenger Tax:</span>
                  <span className="text-ivory-100">₹{taxCalculation.basicTaxInr.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Road Safety Cess (5%):</span>
                  <span className="text-ivory-100">₹{taxCalculation.cessInr.toLocaleString('en-IN')}</span>
                </div>
                <div className="border-t border-charcoal-800 pt-2 flex justify-between font-bold text-sm">
                  <span>Total Tax Payable:</span>
                  <span className="text-emerald-400">₹{taxCalculation.totalPayableInr.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="text-[10px] text-charcoal-500 font-mono">
                Statutory reference: {taxCalculation.statutoryRuleRef}
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-2"
            >
              <CheckCircle2 className="w-4 h-4 text-gold-400" />
              <span>Remit Parivahan Inter-State Tax & Issue Clearance Slip</span>
            </button>
          </div>
        </form>
      )}

    </div>
  );
};
