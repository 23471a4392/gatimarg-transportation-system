import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { InsuranceClaimRecord, ClaimType, ClaimStatus } from '../../types/claims';
import { MASTER_INSURANCE_POLICY, NH65_TRAUMA_HOSPITALS, ClaimsManagementService } from '../../services/claimsService';
import { 
  ShieldAlert, 
  FileText, 
  Hospital, 
  Phone, 
  CheckCircle2, 
  AlertTriangle, 
  Search, 
  Plus, 
  Clock, 
  DollarSign, 
  HeartHandshake,
  Receipt,
  Download
} from 'lucide-react';

const INITIAL_CLAIMS: InsuranceClaimRecord[] = [
  {
    id: 'clm-1',
    claimNumber: 'CLM-IRDA-2026-88192',
    bookingPnr: 'PNR-772102',
    passengerName: 'K. Rajendra Prasad',
    nomineeName: 'K. Lakshmi Devi',
    nomineeRelation: 'Spouse',
    nomineePhone: '+91 94401 22334',
    incidentDate: '2026-08-18',
    claimType: 'medical_hospitalization',
    claimedAmountInr: 45000,
    approvedSettlementAmountInr: 42500,
    hospitalName: 'Government General Hospital Suryapet',
    dischargeDate: '2026-08-20',
    tpaSurveyorName: 'MediAssist TPA Pvt Ltd (Surveyor #8821)',
    status: 'disbursed_to_nominee',
    disbursedDate: '2026-08-28',
    bankUtrNumber: 'SBIN20260828994821',
  },
  {
    id: 'clm-2',
    claimNumber: 'CLM-IRDA-2026-88193',
    bookingPnr: 'PNR-651920',
    passengerName: 'Anil Kumar Varma',
    nomineeName: 'Anil Kumar Varma',
    nomineeRelation: 'Self',
    nomineePhone: '+91 98492 77881',
    incidentDate: '2026-08-25',
    claimType: 'baggage_loss_damage',
    claimedAmountInr: 12000,
    approvedSettlementAmountInr: 10000,
    tpaSurveyorName: 'MediAssist TPA Pvt Ltd',
    status: 'approved_for_settlement',
  },
];

export const AccidentClaimsManager: React.FC = () => {
  const { bookings } = useStore();
  const [claims, setClaims] = useState<InsuranceClaimRecord[]>(INITIAL_CLAIMS);
  const [activeTab, setActiveTab] = useState<'claims_list' | 'intimate' | 'hospitals'>('claims_list');
  const [searchQuery, setSearchQuery] = useState('');

  // Intimate Form State
  const [pnr, setPnr] = useState('');
  const [passengerName, setPassengerName] = useState('');
  const [nomineeName, setNomineeName] = useState('');
  const [nomineeRelation, setNomineeRelation] = useState('Spouse');
  const [nomineePhone, setNomineePhone] = useState('');
  const [claimType, setClaimType] = useState<ClaimType>('medical_hospitalization');
  const [amount, setAmount] = useState(25000);
  const [hospitalName, setHospitalName] = useState('KIMS Hospitals Trauma Center');
  const [claimSuccess, setClaimSuccess] = useState<InsuranceClaimRecord | null>(null);

  const eligibility = ClaimsManagementService.evaluateClaimEligibility(claimType, Number(amount));

  const handleIntimateClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passengerName || !nomineeName || !nomineePhone) return;

    const newClaimNumber = `CLM-IRDA-2026-${Math.floor(10000 + Math.random() * 90000)}`;

    const newClaim: InsuranceClaimRecord = {
      id: `clm-${Date.now()}`,
      claimNumber: newClaimNumber,
      bookingPnr: pnr.trim() || 'PNR-849201',
      passengerName,
      nomineeName,
      nomineeRelation,
      nomineePhone,
      incidentDate: new Date().toISOString().split('T')[0],
      claimType,
      claimedAmountInr: Number(amount),
      approvedSettlementAmountInr: eligibility.maxEligibleAmountInr,
      hospitalName: claimType === 'medical_hospitalization' ? hospitalName : undefined,
      tpaSurveyorName: 'MediAssist IRDA TPA Desk',
      status: 'fir_and_medical_docs_received',
    };

    setClaims([newClaim, ...claims]);
    setClaimSuccess(newClaim);
  };

  const filtered = claims.filter((c) => {
    const q = searchQuery.toLowerCase();
    return (
      c.claimNumber.toLowerCase().includes(q) ||
      c.bookingPnr.toLowerCase().includes(q) ||
      c.passengerName.toLowerCase().includes(q) ||
      c.nomineeName.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <HeartHandshake className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Passenger Group Personal Accident Insurance & Highway Trauma Network
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            IRDAI statutory passenger policy, cashless trauma hospitalization & prompt insurance claim settlement
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('claims_list'); setClaimSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'claims_list'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Claims Register ({claims.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('intimate'); setClaimSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'intimate'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Intimate Claim</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('hospitals'); setClaimSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'hospitals'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Hospital className="w-3.5 h-3.5 text-gold-400" />
            <span>Trauma Hospitals (NH-65)</span>
          </button>
        </div>
      </div>

      {/* Statutory Insurance Policy Banner */}
      <div className="p-4 rounded-xl bg-gradient-to-br from-charcoal-950 to-charcoal-900 border border-charcoal-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
        <div>
          <span className="text-charcoal-400 text-[10px] uppercase block">Underwriter</span>
          <span className="font-bold text-ivory-100">{MASTER_INSURANCE_POLICY.underwriterName}</span>
          <div className="text-[10px] text-charcoal-500 mt-0.5">{MASTER_INSURANCE_POLICY.irdaRegistrationNumber}</div>
        </div>

        <div>
          <span className="text-charcoal-400 text-[10px] uppercase block">Accidental Demise Cover</span>
          <span className="font-black text-gold-400 text-sm">₹{(MASTER_INSURANCE_POLICY.sumInsuredAccidentalDeathInr / 100000).toFixed(1)} Lakhs</span>
          <div className="text-[10px] text-emerald-400">100% Nominee Payout</div>
        </div>

        <div>
          <span className="text-charcoal-400 text-[10px] uppercase block">Hospitalization Cover</span>
          <span className="font-black text-emerald-400 text-sm">₹{(MASTER_INSURANCE_POLICY.sumInsuredHospitalizationInr / 100000).toFixed(1)} Lakhs</span>
          <div className="text-[10px] text-charcoal-400">Cashless along NH-65</div>
        </div>

        <div>
          <span className="text-charcoal-400 text-[10px] uppercase block">TPA 24x7 Helpline</span>
          <span className="font-bold text-ivory-100">{MASTER_INSURANCE_POLICY.tpaHelpdeskNumber}</span>
          <div className="text-[10px] text-gold-400">Toll-Free Emergency</div>
        </div>
      </div>

      {/* TAB 1: Claims Register */}
      {activeTab === 'claims_list' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Claim #, PNR, Passenger Name, Nominee..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="space-y-3">
            {filtered.map((clm) => (
              <div
                key={clm.id}
                className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-charcoal-850 pb-2.5">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-bold text-gold-400 font-mono">{clm.claimNumber}</span>
                    <span className="text-xs text-charcoal-300 font-mono">PNR: {clm.bookingPnr}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                      clm.status === 'disbursed_to_nominee'
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                        : clm.status === 'approved_for_settlement'
                        ? 'bg-gold-950 text-gold-400 border border-gold-800'
                        : 'bg-charcoal-900 text-charcoal-300'
                    }`}>
                      {clm.status.replace(/_/g, ' ')}
                    </span>
                  </div>

                  <div className="text-right font-mono text-xs">
                    <span className="text-charcoal-400">Claimed: ₹{clm.claimedAmountInr.toLocaleString('en-IN')}</span> &bull;{' '}
                    <span className="text-emerald-400 font-bold">Approved: ₹{clm.approvedSettlementAmountInr.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <span className="text-[10px] text-charcoal-500 font-mono uppercase block">Beneficiary Passenger:</span>
                    <div className="font-bold text-ivory-100">{clm.passengerName}</div>
                    <div className="text-[11px] text-charcoal-400 font-mono">Incident Date: {clm.incidentDate}</div>
                  </div>

                  <div>
                    <span className="text-[10px] text-charcoal-500 font-mono uppercase block">Registered Nominee:</span>
                    <div className="font-bold text-ivory-100">{clm.nomineeName} ({clm.nomineeRelation})</div>
                    <div className="text-[11px] text-charcoal-400 font-mono">{clm.nomineePhone}</div>
                  </div>

                  <div>
                    <span className="text-[10px] text-charcoal-500 font-mono uppercase block">Hospital / TPA Surveyor:</span>
                    <div className="text-ivory-100">{clm.hospitalName || 'Property Loss Survey'}</div>
                    <div className="text-[10px] text-charcoal-400 font-mono">{clm.tpaSurveyorName}</div>
                  </div>
                </div>

                {clm.bankUtrNumber && (
                  <div className="p-2 rounded bg-emerald-950/40 border border-emerald-800/60 text-[11px] font-mono text-emerald-300 flex justify-between">
                    <span>Disbursed via Direct Bank Transfer (NEFT/RTGS)</span>
                    <span>Bank UTR: <strong>{clm.bankUtrNumber}</strong></span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: Intimate New Claim Form */}
      {activeTab === 'intimate' && (
        <form onSubmit={handleIntimateClaim} className="space-y-4">
          {claimSuccess && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>CLAIM INTIMATED & REGISTERED: {claimSuccess.claimNumber}</span>
              </div>
              <p>
                TPA Surveyor assigned. Eligible cashless cover of up to <strong>₹{claimSuccess.approvedSettlementAmountInr.toLocaleString('en-IN')}</strong> earmarked under Policy {MASTER_INSURANCE_POLICY.policyNumber}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Passenger & Booking Details
              </h3>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Booking PNR Reference</label>
                  <input
                    type="text"
                    value={pnr}
                    onChange={(e) => setPnr(e.target.value)}
                    required
                    placeholder="e.g. PNR-772102"
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono uppercase focus:outline-none focus:border-gold-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Passenger Name as per Ticket</label>
                  <input
                    type="text"
                    value={passengerName}
                    onChange={(e) => setPassengerName(e.target.value)}
                    required
                    placeholder="e.g. K. Rajendra Prasad"
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Claim Category</label>
                <select
                  value={claimType}
                  onChange={(e) => setClaimType(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                >
                  <option value="medical_hospitalization">Accidental Medical Hospitalization (Up to ₹5 Lakhs)</option>
                  <option value="death_compensation">Accidental Demise Statutory Compensation (Up to ₹10 Lakhs)</option>
                  <option value="baggage_loss_damage">Checked Luggage Lost / Fire Damage (Up to ₹15,000)</option>
                  <option value="emergency_flight_ambulance">Emergency Critical Evacuation (Up to ₹25,000)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Claimed Amount (INR)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  min={1000}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono font-bold focus:outline-none focus:border-gold-500"
                />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Nominee & Hospital Settlement Details
              </h3>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Nominee Full Name</label>
                  <input
                    type="text"
                    value={nomineeName}
                    onChange={(e) => setNomineeName(e.target.value)}
                    required
                    placeholder="e.g. K. Lakshmi Devi"
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Relationship</label>
                  <select
                    value={nomineeRelation}
                    onChange={(e) => setNomineeRelation(e.target.value)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  >
                    <option value="Spouse">Spouse</option>
                    <option value="Parent">Parent</option>
                    <option value="Child">Child</option>
                    <option value="Self">Self (Injured)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Nominee Contact Number (+91)</label>
                <input
                  type="text"
                  value={nomineePhone}
                  onChange={(e) => setNomineePhone(e.target.value)}
                  required
                  placeholder="94401 22334"
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono focus:outline-none focus:border-gold-500"
                />
              </div>

              {claimType === 'medical_hospitalization' && (
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Admitted Hospital</label>
                  <select
                    value={hospitalName}
                    onChange={(e) => setHospitalName(e.target.value)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  >
                    {NH65_TRAUMA_HOSPITALS.map((h) => (
                      <option key={h.id} value={h.hospitalName}>
                        {h.hospitalName} ({h.nearestCity})
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>

          {/* Required Documents Checklist */}
          <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-2 text-xs font-mono">
            <span className="text-[10px] uppercase text-gold-400 font-bold block">
              Required Documents for Expedited IRDAI TPA Settlement:
            </span>
            <ul className="list-disc pl-5 space-y-1 text-charcoal-300">
              {eligibility.documentsRequired.map((doc, idx) => (
                <li key={idx}>{doc}</li>
              ))}
            </ul>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-2"
            >
              <HeartHandshake className="w-4 h-4 text-gold-400" />
              <span>Register Claim Dossier & Generate TPA Docket</span>
            </button>
          </div>
        </form>
      )}

      {/* TAB 3: Highway Trauma Center Directory */}
      {activeTab === 'hospitals' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {NH65_TRAUMA_HOSPITALS.map((hosp) => (
            <div
              key={hosp.id}
              className="p-5 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-sm font-bold text-ivory-100">{hosp.hospitalName}</h4>
                  <div className="text-[11px] text-charcoal-400 font-mono mt-0.5">
                    {hosp.corridorCode} &bull; {hosp.locationHighwayKm} &bull; {hosp.nearestCity}
                  </div>
                </div>

                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-emerald-950 text-emerald-400 border border-emerald-800">
                  CASHLESS TIE-UP
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 p-2.5 rounded-lg bg-charcoal-900 border border-charcoal-800 text-xs font-mono">
                <div>
                  <span className="text-[10px] text-charcoal-500 block">24x7 Trauma</span>
                  <span className="font-bold text-emerald-400">{hosp.has24x7TraumaCenter ? 'AVAILABLE' : 'NO'}</span>
                </div>
                <div>
                  <span className="text-[10px] text-charcoal-500 block">Blood Bank</span>
                  <span className="font-bold text-ivory-100">{hosp.hasBloodBank ? 'IN-HOUSE' : 'ON-CALL'}</span>
                </div>
                <div>
                  <span className="text-[10px] text-charcoal-500 block">ICU Beds</span>
                  <span className="font-bold text-ivory-100">{hosp.icuBedsCount} Beds</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-charcoal-850 text-xs font-mono">
                <span className="text-charcoal-400">Ambulance: <strong className="text-ivory-100">{hosp.ambulanceContact}</strong></span>
                <a
                  href={`tel:${hosp.emergencyHelpline}`}
                  className="px-3 py-1 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 text-gold-300 font-bold flex items-center space-x-1"
                >
                  <Phone className="w-3 h-3 text-gold-400" />
                  <span>Call Emergency: {hosp.emergencyHelpline}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
