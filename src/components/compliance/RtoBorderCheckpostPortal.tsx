import React, { useState } from 'react';
import {
  StatutoryBusPermit,
  InterstateRoadTaxReceipt,
  ParivahanEChallan,
  CheckpostLocation,
  PermitCategory,
} from '../../types/rtoPermits';
import {
  INITIAL_STATUTORY_PERMITS,
  INITIAL_ROAD_TAX_RECEIPTS,
  INITIAL_ECHALLANS,
  RtoPermitsService,
} from '../../services/rtoPermitsService';
import {
  ShieldCheck,
  FileCheck,
  AlertTriangle,
  FileText,
  Search,
  Plus,
  CheckCircle2,
  DollarSign,
  Truck,
  Building,
  Award,
  CreditCard,
  Camera,
  ExternalLink,
} from 'lucide-react';

export const RtoBorderCheckpostPortal: React.FC = () => {
  const [permits, setPermits] = useState<StatutoryBusPermit[]>(INITIAL_STATUTORY_PERMITS);
  const [taxReceipts, setTaxReceipts] = useState<InterstateRoadTaxReceipt[]>(INITIAL_ROAD_TAX_RECEIPTS);
  const [challans, setChallans] = useState<ParivahanEChallan[]>(INITIAL_ECHALLANS);
  const [activeTab, setActiveTab] = useState<'permits' | 'border_tax' | 'echallans' | 'new_tax'>('permits');
  const [searchQuery, setSearchQuery] = useState('');

  // New Border Tax Form State
  const [selectedBus, setSelectedBus] = useState('TS 09 UA 7788');
  const [originState, setOriginState] = useState<'TELANGANA' | 'ANDHRA_PRADESH'>('TELANGANA');
  const [destState, setDestState] = useState<'ANDHRA_PRADESH' | 'TELANGANA'>('ANDHRA_PRADESH');
  const [checkpost, setCheckpost] = useState<CheckpostLocation>('KODAD_BORDER_NH65_TG_AP');
  const [busType, setBusType] = useState<'seater' | 'sleeper'>('sleeper');
  const [passengerSeats, setPassengerSeats] = useState(36);
  const [validityDays, setValidityDays] = useState(7);
  const [paymentMode, setPaymentMode] = useState<'FASTAG_WALLET_DEBIT' | 'PARIVAHAN_NETBANKING'>('FASTAG_WALLET_DEBIT');
  const [generatedReceipt, setGeneratedReceipt] = useState<InterstateRoadTaxReceipt | null>(null);

  const calculatedTax = RtoPermitsService.calculateBorderTax(busType, passengerSeats, validityDays);

  const handlePayBorderTax = (e: React.FormEvent) => {
    e.preventDefault();
    const receiptNum = `${destState.substring(0, 2)}-RTO-TAX-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const newReceipt: InterstateRoadTaxReceipt = {
      receiptNumber: receiptNum,
      busVehicleNumber: selectedBus,
      originState,
      destinationState: destState,
      checkpost,
      taxAmountInr: calculatedTax,
      validityFrom: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
      validityUntil: new Date(Date.now() + validityDays * 24 * 60 * 60 * 1000).toISOString().replace('T', ' ').substring(0, 16) + ' IST',
      paymentMode,
      rtoSealDigitalSignature: `SHA256:${destState}-MVD-CHKPST-${receiptNum}-SEAL`,
    };

    setTaxReceipts([newReceipt, ...taxReceipts]);
    setGeneratedReceipt(newReceipt);
  };

  const handlePayChallan = (challanNumber: string) => {
    setChallans(
      challans.map((ch) =>
        ch.challanNumber === challanNumber
          ? {
              ...ch,
              status: 'PAID_DISCHARGED',
              paymentReceiptNumber: `PARI-RCPT-2026-${Math.floor(10000 + Math.random() * 90000)}`,
            }
          : ch
      )
    );
  };

  const filteredPermits = permits.filter((p) => {
    const q = searchQuery.toLowerCase();
    return (
      p.busVehicleNumber.toLowerCase().includes(q) ||
      p.permitNumber.toLowerCase().includes(q) ||
      p.issuingRtoAuthority.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Building className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Interstate RTO Border Checkpost, Statutory Permits & e-Challan Portal
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            MoRTH All India Tourist Permit (AITP 2023), Kodad/Garikapadu Border Road Tax & Parivahan Sarathi Challans
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('permits'); setGeneratedReceipt(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'permits'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Statutory Permits ({permits.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('border_tax'); setGeneratedReceipt(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'border_tax'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Border Road Tax Receipts ({taxReceipts.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('echallans'); setGeneratedReceipt(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'echallans'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <span>Parivahan e-Challans</span>
            {challans.some((c) => c.status === 'PENDING_PAYMENT') && (
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            )}
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_tax'); setGeneratedReceipt(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_tax'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Pay Border Entry Tax</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Statutory Permits Registry */}
      {activeTab === 'permits' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Vehicle, Permit #, RTO Authority..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
            {filteredPermits.map((permit) => {
              const statusEval = RtoPermitsService.evaluatePermitStatus(permit.expiryDate);
              return (
                <div
                  key={permit.permitNumber}
                  className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
                >
                  <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                    <div>
                      <span className="text-xs font-bold text-gold-400">{permit.permitNumber}</span>
                      <h4 className="text-base font-bold text-ivory-100 mt-0.5">{permit.busVehicleNumber}</h4>
                    </div>

                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${statusEval.badgeColor}`}>
                      {statusEval.daysRemaining > 0 ? `${statusEval.daysRemaining} Days Left` : 'EXPIRED'}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-[11px] space-y-1.5">
                    <div className="flex justify-between text-charcoal-400">
                      <span>Category:</span>
                      <strong className="text-ivory-100">{permit.permitType.replace(/_/g, ' ')}</strong>
                    </div>
                    <div className="flex justify-between text-charcoal-400">
                      <span>Issuing RTO:</span>
                      <span className="text-ivory-200">{permit.issuingRtoAuthority}</span>
                    </div>
                    <div className="flex justify-between text-charcoal-400">
                      <span>Annual Fee:</span>
                      <span className="text-emerald-400 font-bold">₹{permit.annualFeePaidInr.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-charcoal-400">
                      <span>Validity:</span>
                      <span className="text-ivory-200">{permit.issueDate} to {permit.expiryDate}</span>
                    </div>
                    <div className="pt-1.5 border-t border-charcoal-800 text-charcoal-400">
                      <span>Authorized States:</span>
                      <div className="text-gold-400 text-[10px] font-sans mt-0.5">{permit.authorizedStates.join(', ')}</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-charcoal-500 pt-1">
                    <span>Capacity: {permit.maxPassengerCapacity} Berths</span>
                    <span className="text-emerald-400">NOC Clearance: Verified</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 2: Border Road Tax Clearance Receipts */}
      {activeTab === 'border_tax' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          {taxReceipts.map((rcpt) => (
            <div
              key={rcpt.receiptNumber}
              className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
            >
              <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                <div>
                  <span className="text-xs font-bold text-gold-400">{rcpt.receiptNumber}</span>
                  <h4 className="text-base font-bold text-ivory-100 mt-0.5">{rcpt.busVehicleNumber}</h4>
                  <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                    {rcpt.originState} $\rightarrow$ {rcpt.destinationState}
                  </div>
                </div>

                <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-emerald-950 text-emerald-400 border border-emerald-800">
                  BORDER CLEARED
                </span>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-[11px] space-y-1">
                <div className="flex justify-between text-charcoal-400">
                  <span>Border Checkpost:</span>
                  <strong className="text-ivory-100">{rcpt.checkpost.replace(/_/g, ' ')}</strong>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Entry Tax Paid:</span>
                  <strong className="text-emerald-400">₹{rcpt.taxAmountInr.toLocaleString()}</strong>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Payment Mode:</span>
                  <span className="text-ivory-200">{rcpt.paymentMode}</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Valid Until:</span>
                  <span className="text-ivory-100 font-bold">{rcpt.validityUntil}</span>
                </div>
              </div>

              <div className="text-[9px] text-charcoal-500 font-mono truncate pt-1 border-t border-charcoal-850">
                Digital Signature: {rcpt.rtoSealDigitalSignature}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* VIEW 3: Parivahan e-Challan Desk */}
      {activeTab === 'echallans' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {challans.map((ch) => (
              <div
                key={ch.challanNumber}
                className={`p-5 rounded-2xl border space-y-3 ${
                  ch.status === 'PENDING_PAYMENT'
                    ? 'bg-charcoal-950 border-red-800/80'
                    : 'bg-charcoal-950 border-charcoal-800'
                }`}
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-red-400">{ch.challanNumber}</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">{ch.busVehicleNumber}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      Driver: {ch.driverName} ({ch.driverLicenseNumber})
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    ch.status === 'PENDING_PAYMENT'
                      ? 'bg-red-950 text-red-400 border border-red-800 animate-pulse'
                      : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                  }`}>
                    {ch.status.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-[11px] space-y-1">
                  <div className="flex justify-between text-charcoal-400">
                    <span>Violation Offense:</span>
                    <strong className="text-gold-400">{ch.offenseType.replace(/_/g, ' ')}</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Location:</span>
                    <span className="text-ivory-200">{ch.offenseLocation}</span>
                  </div>
                  {ch.speedDetectedKmph && (
                    <div className="flex justify-between text-red-400 font-bold">
                      <span>Radar Speed Recorded:</span>
                      <span>{ch.speedDetectedKmph} km/h (Limit: {ch.speedLimitKmph} km/h)</span>
                    </div>
                  )}
                  <div className="flex justify-between text-charcoal-400">
                    <span>Challan Date:</span>
                    <span className="text-ivory-200">{ch.challanTimestamp}</span>
                  </div>
                  <div className="pt-1.5 border-t border-charcoal-800 flex justify-between text-xs font-bold text-ivory-100">
                    <span>Statutory Penalty:</span>
                    <span className="text-red-400">₹{ch.penaltyAmountInr.toLocaleString()}</span>
                  </div>
                </div>

                {ch.status === 'PENDING_PAYMENT' && (
                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handlePayChallan(ch.challanNumber)}
                      className="px-4 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-1"
                    >
                      <CreditCard className="w-3.5 h-3.5" />
                      <span>Discharge Challan on Parivahan Portal</span>
                    </button>
                  </div>
                )}

                {ch.paymentReceiptNumber && (
                  <div className="text-[10px] text-emerald-400 pt-1">
                    Settled & Discharged &bull; Receipt: {ch.paymentReceiptNumber}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 4: Pay Border Tax Form */}
      {activeTab === 'new_tax' && (
        <form onSubmit={handlePayBorderTax} className="space-y-6">
          {generatedReceipt && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>INTERSTATE ROAD TAX CLEARED: {generatedReceipt.receiptNumber}</span>
              </div>
              <p>
                Coach {generatedReceipt.busVehicleNumber} cleared for border crossing at {generatedReceipt.checkpost}. Valid until {generatedReceipt.validityUntil}. Tax Paid: ₹{generatedReceipt.taxAmountInr.toLocaleString()}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Coach & Border Crossing Route
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Select Coach</label>
                <select
                  value={selectedBus}
                  onChange={(e) => setSelectedBus(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                >
                  <option value="TS 09 UA 7788">TS 09 UA 7788 &bull; Volvo 9600 Multi-Axle Sleeper</option>
                  <option value="AP 16 TE 5503">AP 16 TE 5503 &bull; BharatBenz Luxury AC</option>
                  <option value="TS 08 UB 9900">TS 08 UB 9900 &bull; Scania Metrolink HD</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Origin State</label>
                  <select
                    value={originState}
                    onChange={(e) => setOriginState(e.target.value as any)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  >
                    <option value="TELANGANA">Telangana</option>
                    <option value="ANDHRA_PRADESH">Andhra Pradesh</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Destination State</label>
                  <select
                    value={destState}
                    onChange={(e) => setDestState(e.target.value as any)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  >
                    <option value="ANDHRA_PRADESH">Andhra Pradesh</option>
                    <option value="TELANGANA">Telangana</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Checkpost Location</label>
                <select
                  value={checkpost}
                  onChange={(e) => setCheckpost(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="KODAD_BORDER_NH65_TG_AP">Kodad Border (NH-65 TG $\leftrightarrow$ AP)</option>
                  <option value="GARIKAPADU_CHECKPOST_AP">Garikapadu RTO Checkpost (Andhra Pradesh)</option>
                  <option value="ZAHIRABAD_BORDER_TG_KA">Zahirabad Border (NH-65 TG $\leftrightarrow$ Karnataka)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Vehicle Seating Class</label>
                  <select
                    value={busType}
                    onChange={(e) => setBusType(e.target.value as any)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  >
                    <option value="sleeper">AC Sleeper Berth (₹5/berth/day)</option>
                    <option value="seater">Luxury Seater (₹4/seat/day)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Permit Validity</label>
                  <select
                    value={validityDays}
                    onChange={(e) => setValidityDays(Number(e.target.value))}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  >
                    <option value={7}>7 Days Border Permit</option>
                    <option value={14}>14 Days Fortnightly Permit</option>
                    <option value={30}>30 Days Monthly Pass</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Tax Assessment & Instant Electronic Payment
              </h3>

              <div className="p-4 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-2">
                <div className="flex justify-between text-charcoal-400">
                  <span>Passenger Capacity:</span>
                  <strong className="text-ivory-100">{passengerSeats} Berths</strong>
                </div>

                <div className="flex justify-between text-charcoal-400">
                  <span>Statutory Rate:</span>
                  <span className="text-ivory-200">₹{busType === 'sleeper' ? '5' : '4'} / seat / day</span>
                </div>

                <div className="flex justify-between text-charcoal-400">
                  <span>Validity Period:</span>
                  <strong className="text-gold-400">{validityDays} Days</strong>
                </div>

                <div className="pt-2 border-t border-charcoal-800 flex justify-between text-emerald-400 font-bold">
                  <span>Total Interstate Road Tax:</span>
                  <span className="text-base">₹{calculatedTax.toLocaleString()}</span>
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Payment Gateway Mode</label>
                <select
                  value={paymentMode}
                  onChange={(e) => setPaymentMode(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-sans"
                >
                  <option value="FASTAG_WALLET_DEBIT">Automatic Debit from Coach NHAI FASTag Wallet</option>
                  <option value="PARIVAHAN_NETBANKING">Parivahan Sarathi / Vahan Government Portal</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
              >
                <DollarSign className="w-4 h-4 text-gold-400" />
                <span>Pay Border Entry Tax & Issue QR Clearance Slip</span>
              </button>
            </div>
          </div>
        </form>
      )}

    </div>
  );
};
