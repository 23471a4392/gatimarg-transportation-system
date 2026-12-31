import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { RouteStage, EtmIssuedTicket, PassengerConcessionType, EtmPaymentMode } from '../../types/etm';
import { NH65_ROUTE_STAGES, INITIAL_ETM_TICKETS, EtmService } from '../../services/etmService';
import { 
  CreditCard, 
  Printer, 
  CheckCircle2, 
  AlertTriangle, 
  Search, 
  Plus, 
  Clock, 
  QrCode, 
  DollarSign, 
  FileText, 
  Receipt, 
  ShieldCheck, 
  UserCheck, 
  Layers, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const ConductorEtmSimulator: React.FC = () => {
  const { trips, buses, currentUser } = useStore();
  const [tickets, setTickets] = useState<EtmIssuedTicket[]>(INITIAL_ETM_TICKETS);
  const [activeTab, setActiveTab] = useState<'issue_ticket' | 'shift_ledger'>('issue_ticket');

  // ETM Form States
  const [fromIndex, setFromIndex] = useState(0); // Hyderabad
  const [toIndex, setToIndex] = useState(8); // Vijayawada
  const [adultCount, setAdultCount] = useState(1);
  const [childCount, setChildCount] = useState(0);
  const [concession, setConcession] = useState<PassengerConcessionType>('GENERAL_ADULT');
  const [excessLuggageKg, setExcessLuggageKg] = useState(0);
  const [paymentMode, setPaymentMode] = useState<EtmPaymentMode>('UPI_QR');
  const [showUpiModal, setShowUpiModal] = useState(false);
  const [latestTicket, setLatestTicket] = useState<EtmIssuedTicket | null>(INITIAL_ETM_TICKETS[0]);

  const fareCalc = EtmService.calculateStageFare(
    fromIndex,
    toIndex,
    adultCount,
    childCount,
    concession,
    excessLuggageKg
  );

  const handleIssueTicket = () => {
    const tNum = `ETM-2026-08${Math.floor(100 + Math.random() * 900)}`;

    const newTicket: EtmIssuedTicket = {
      id: `etm-${Date.now()}`,
      ticketNumber: tNum,
      machineSerial: 'VERIFONE-ETM-7701',
      tripCode: 'GM-HYD-VJA-01',
      busVehicleNumber: 'TS 09 UA 7788',
      conductorId: currentUser?.id || 'usr-cnd-1',
      conductorName: currentUser?.name || 'V. Krishna Murthy',
      fromStage: NH65_ROUTE_STAGES[fromIndex].stageName,
      toStage: NH65_ROUTE_STAGES[toIndex].stageName,
      distanceKm: fareCalc.distanceKm,
      adultCount,
      childCount,
      concessionType: concession,
      luggageKg: excessLuggageKg,
      luggageFareInr: fareCalc.luggageFareInr,
      ticketFareInr: fareCalc.paxSubtotalInr,
      gst5Inr: fareCalc.gst5Inr,
      totalFareInr: fareCalc.totalPayableInr,
      paymentMode,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
    };

    setTickets([newTicket, ...tickets]);
    setLatestTicket(newTicket);
    setShowUpiModal(false);
  };

  // Shift Totals
  const totalCash = tickets
    .filter((t) => t.paymentMode === 'CASH')
    .reduce((acc, t) => acc + t.totalFareInr, 0);

  const totalUpi = tickets
    .filter((t) => t.paymentMode === 'UPI_QR')
    .reduce((acc, t) => acc + t.totalFareInr, 0);

  const grossCollection = totalCash + totalUpi;

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Receipt className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Electronic Ticket Issuance Machine (ETM) Simulator & Stage Fare Matrix
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Handheld bus ticketing emulator, NH-65 corridor fare stages, senior/student concessions, UPI Soundbox & thermal receipt printer
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('issue_ticket')}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'issue_ticket'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Issue Stage Ticket
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('shift_ledger')}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'shift_ledger'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Machine Shift Ledger ({tickets.length})
          </button>
        </div>
      </div>

      {/* VIEW 1: ETM Keypad & Thermal Receipt Layout */}
      {activeTab === 'issue_ticket' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Handheld ETM Keypad Console (7 Cols) */}
          <div className="lg:col-span-7 p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4">
            <div className="flex items-center justify-between border-b border-charcoal-850 pb-2">
              <span className="text-xs font-mono text-gold-400 font-bold uppercase">
                HANDHELD ETM CONSOLE &bull; VERIFONE-ETM-7701
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 font-bold">
                ONLINE &bull; 4G TELCO CONNECTED
              </span>
            </div>

            {/* Stages Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Boarding Stage (From)</label>
                <select
                  value={fromIndex}
                  onChange={(e) => setFromIndex(Number(e.target.value))}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                >
                  {NH65_ROUTE_STAGES.map((s) => (
                    <option key={s.stageIndex} value={s.stageIndex}>
                      [{s.stageIndex}] {s.stageName} ({s.distanceKm} km)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Alighting Stage (To)</label>
                <select
                  value={toIndex}
                  onChange={(e) => setToIndex(Number(e.target.value))}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                >
                  {NH65_ROUTE_STAGES.map((s) => (
                    <option key={s.stageIndex} value={s.stageIndex} disabled={s.stageIndex <= fromIndex}>
                      [{s.stageIndex}] {s.stageName} ({s.distanceKm} km)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Passenger Count & Concessions */}
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Adults (Full)</label>
                <input
                  type="number"
                  min={0}
                  max={10}
                  value={adultCount}
                  onChange={(e) => setAdultCount(Number(e.target.value))}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-bold font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Children (Half)</label>
                <input
                  type="number"
                  min={0}
                  max={10}
                  value={childCount}
                  onChange={(e) => setChildCount(Number(e.target.value))}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-bold font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Excess Luggage (Kg)</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={excessLuggageKg}
                  onChange={(e) => setExcessLuggageKg(Number(e.target.value))}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-bold font-mono"
                />
              </div>
            </div>

            {/* Concession Category */}
            <div>
              <label className="block text-[11px] text-charcoal-400 mb-1">Passenger Concession Category</label>
              <select
                value={concession}
                onChange={(e) => setConcession(e.target.value as any)}
                className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
              >
                <option value="GENERAL_ADULT">General Adult Passenger (No Discount)</option>
                <option value="CHILD_HALF_TICKET">Child / Minor (50% Standard Discount)</option>
                <option value="SENIOR_CITIZEN">Senior Citizen (20% Aadhaar Concession)</option>
                <option value="STUDENT_PASS">Student Bus Pass (50% Institutional Pass)</option>
                <option value="DIFFERENTLY_ABLED">Differently-Abled (PRM 50% Concession)</option>
              </select>
            </div>

            {/* Payment Mode Selection */}
            <div>
              <label className="block text-[11px] text-charcoal-400 mb-1.5">ETM Payment Settlement Mode</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMode('UPI_QR')}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition flex items-center justify-center space-x-2 ${
                    paymentMode === 'UPI_QR'
                      ? 'bg-blue-950/80 border-blue-600 text-blue-300 shadow-md'
                      : 'bg-charcoal-900 border-charcoal-750 text-charcoal-400 hover:text-ivory-100'
                  }`}
                >
                  <QrCode className="w-4 h-4 text-blue-400" />
                  <span>UPI Dynamic QR / Soundbox</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMode('CASH')}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition flex items-center justify-center space-x-2 ${
                    paymentMode === 'CASH'
                      ? 'bg-emerald-950/80 border-emerald-600 text-emerald-300 shadow-md'
                      : 'bg-charcoal-900 border-charcoal-750 text-charcoal-400 hover:text-ivory-100'
                  }`}
                >
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                  <span>Physical Cash Collection</span>
                </button>
              </div>
            </div>

            {/* Fare Summary Strip */}
            <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 font-mono text-xs space-y-1">
              <div className="flex justify-between text-charcoal-400">
                <span>Distance: {fareCalc.distanceKm} KM</span>
                <span>Base Fare: ₹{fareCalc.baseAdultTicketInr}/pax</span>
              </div>
              {fareCalc.concessionDiscountPercent > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Concession Applied:</span>
                  <span>-{fareCalc.concessionDiscountPercent}%</span>
                </div>
              )}
              {excessLuggageKg > 0 && (
                <div className="flex justify-between text-gold-400">
                  <span>Luggage ({excessLuggageKg}kg @ ₹3/kg):</span>
                  <span>+₹{fareCalc.luggageFareInr}</span>
                </div>
              )}
              <div className="pt-2 border-t border-charcoal-800 flex justify-between text-sm font-bold text-ivory-100">
                <span>Total Fare (incl 5% GST):</span>
                <span className="text-gold-400 text-base">₹{fareCalc.totalPayableInr}</span>
              </div>
            </div>

            {/* Print Button */}
            <button
              type="button"
              onClick={() => {
                if (paymentMode === 'UPI_QR') {
                  setShowUpiModal(true);
                } else {
                  handleIssueTicket();
                }
              }}
              className="w-full py-3 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-lg transition flex items-center justify-center space-x-2"
            >
              <Printer className="w-4 h-4 text-gold-400" />
              <span>Print Thermal Ticket & Issue to Passenger</span>
            </button>
          </div>

          {/* Right Thermal Paper Receipt Roll (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <span className="text-[10px] font-mono text-charcoal-400 uppercase tracking-wider mb-2">
              LIVE THERMAL PRINTER ROLL SIMULATION
            </span>

            {latestTicket && (
              <div className="w-full max-w-sm bg-stone-100 text-charcoal-950 p-5 rounded-sm shadow-2xl font-mono text-xs space-y-2 border-t-8 border-b-8 border-stone-300 border-dashed animate-in fade-in zoom-in-95">
                <div className="text-center border-b border-charcoal-400/40 pb-2">
                  <h3 className="text-sm font-black tracking-wider uppercase">GATIMARG TRANSWAYS</h3>
                  <p className="text-[10px] text-charcoal-700">Interstate Commercial Transport</p>
                  <p className="text-[10px] font-bold">GSTIN: 36AAACG1122K1ZT</p>
                </div>

                <div className="text-[11px] space-y-1">
                  <div className="flex justify-between">
                    <span>Ticket #:</span>
                    <strong>{latestTicket.ticketNumber}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Machine:</span>
                    <span>{latestTicket.machineSerial}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Coach #:</span>
                    <span>{latestTicket.busVehicleNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Trip Code:</span>
                    <span>{latestTicket.tripCode}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Conductor:</span>
                    <span>{latestTicket.conductorName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Date/Time:</span>
                    <span>{latestTicket.timestamp}</span>
                  </div>
                </div>

                <div className="border-t border-b border-charcoal-400/40 py-2 text-[11px] space-y-1">
                  <div className="font-bold text-center">
                    {latestTicket.fromStage} &rarr; {latestTicket.toStage}
                  </div>
                  <div className="flex justify-between text-[10px]">
                    <span>Distance: {latestTicket.distanceKm} KM</span>
                    <span>Type: {latestTicket.concessionType.replace(/_/g, ' ')}</span>
                  </div>
                  <div className="flex justify-between text-[10px]">
                    <span>Adults: {latestTicket.adultCount} &bull; Child: {latestTicket.childCount}</span>
                    <span>Luggage: {latestTicket.luggageKg} KG</span>
                  </div>
                </div>

                <div className="space-y-1 text-xs pt-1">
                  <div className="flex justify-between">
                    <span>Ticket Fare:</span>
                    <span>₹{latestTicket.ticketFareInr}</span>
                  </div>
                  {latestTicket.luggageFareInr > 0 && (
                    <div className="flex justify-between">
                      <span>Luggage Surcharge:</span>
                      <span>₹{latestTicket.luggageFareInr}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[10px] text-charcoal-700">
                    <span>GST SAC 9964 @ 5%:</span>
                    <span>₹{latestTicket.gst5Inr}</span>
                  </div>
                  <div className="pt-1 border-t border-charcoal-900 flex justify-between font-black text-sm">
                    <span>TOTAL PAID:</span>
                    <span>₹{latestTicket.totalFareInr}</span>
                  </div>
                  <div className="flex justify-between text-[10px] uppercase font-bold text-charcoal-700">
                    <span>Mode:</span>
                    <span>{latestTicket.paymentMode} SUCCESS</span>
                  </div>
                </div>

                <div className="text-center pt-2 border-t border-charcoal-400/40 text-[9px] text-charcoal-700">
                  <p>*** WISH YOU A SAFE JOURNEY ***</p>
                  <p>Toll-Free Helpline: 1800-425-9999</p>
                </div>
              </div>
            )}
          </div>

        </div>
      )}

      {/* VIEW 2: Machine Shift Totalizer Ledger */}
      {activeTab === 'shift_ledger' && (
        <div className="space-y-4">
          
          {/* Shift KPI Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 font-mono">
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800">
              <span className="text-[10px] text-charcoal-400 block uppercase">Total Stage Tickets</span>
              <strong className="text-xl text-ivory-100 mt-1 block">{tickets.length} Issued</strong>
            </div>

            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800">
              <span className="text-[10px] text-charcoal-400 block uppercase">Physical Cash Vault</span>
              <strong className="text-xl text-emerald-400 mt-1 block">₹{totalCash.toLocaleString()}</strong>
            </div>

            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800">
              <span className="text-[10px] text-charcoal-400 block uppercase">UPI Digital Collection</span>
              <strong className="text-xl text-blue-400 mt-1 block">₹{totalUpi.toLocaleString()}</strong>
            </div>

            <div className="p-4 rounded-xl bg-charcoal-950 border border-gold-500/30">
              <span className="text-[10px] text-gold-400 block uppercase font-bold">Gross Machine Revenue</span>
              <strong className="text-xl text-gold-400 mt-1 block">₹{grossCollection.toLocaleString()}</strong>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-charcoal-800">
            <table className="min-w-full divide-y divide-charcoal-800 text-xs font-mono">
              <thead className="bg-charcoal-950 text-charcoal-400 uppercase text-[10px]">
                <tr>
                  <th className="p-3 text-left">Ticket #</th>
                  <th className="p-3 text-left">From Stage</th>
                  <th className="p-3 text-left">To Stage</th>
                  <th className="p-3 text-center">Distance</th>
                  <th className="p-3 text-center">Pax (A/C)</th>
                  <th className="p-3 text-right">Luggage</th>
                  <th className="p-3 text-right">Fare (₹)</th>
                  <th className="p-3 text-center">Payment</th>
                  <th className="p-3 text-center">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-800 bg-charcoal-900/60">
                {tickets.map((t) => (
                  <tr key={t.id} className="hover:bg-charcoal-850/50">
                    <td className="p-3 text-gold-400 font-bold">{t.ticketNumber}</td>
                    <td className="p-3 text-ivory-100">{t.fromStage}</td>
                    <td className="p-3 text-ivory-100">{t.toStage}</td>
                    <td className="p-3 text-center text-charcoal-300">{t.distanceKm} km</td>
                    <td className="p-3 text-center text-charcoal-200">{t.adultCount}A / {t.childCount}C</td>
                    <td className="p-3 text-right text-charcoal-300">{t.luggageKg > 0 ? `${t.luggageKg}kg` : '-'}</td>
                    <td className="p-3 text-right text-emerald-400 font-bold">₹{t.totalFareInr}</td>
                    <td className="p-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                        t.paymentMode === 'UPI_QR'
                          ? 'bg-blue-950 text-blue-400 border border-blue-800'
                          : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      }`}>
                        {t.paymentMode}
                      </span>
                    </td>
                    <td className="p-3 text-center text-charcoal-400 text-[10px]">{t.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      )}

      {/* UPI QR Payment Modal Simulation */}
      {showUpiModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-charcoal-900 border border-blue-600/40 rounded-2xl p-6 shadow-2xl space-y-4 text-ivory-100 text-center font-mono">
            <div className="flex items-center justify-between border-b border-charcoal-800 pb-2">
              <span className="text-xs font-bold text-blue-400 uppercase">BHARAT DYNAMIC UPI QR</span>
              <button
                type="button"
                onClick={() => setShowUpiModal(false)}
                className="text-charcoal-400 hover:text-ivory-100"
              >
                ✕
              </button>
            </div>

            <div className="p-4 bg-white rounded-xl mx-auto w-48 h-48 flex flex-col items-center justify-center space-y-2 border-2 border-blue-500 shadow-inner">
              <QrCode className="w-32 h-32 text-charcoal-950" />
              <span className="text-[10px] text-charcoal-700 font-bold uppercase">GatiMarg ETM Soundbox</span>
            </div>

            <div className="space-y-1">
              <div className="text-2xl font-black text-emerald-400">₹{fareCalc.totalPayableInr}</div>
              <div className="text-xs text-charcoal-300">
                Scan with Google Pay, PhonePe, Paytm, or BHIM
              </div>
            </div>

            <button
              type="button"
              onClick={handleIssueTicket}
              className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-ivory-100 font-bold text-xs transition flex items-center justify-center space-x-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Simulate Payment Received & Print</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
