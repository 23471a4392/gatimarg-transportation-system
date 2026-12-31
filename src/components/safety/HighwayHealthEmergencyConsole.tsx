import React, { useState } from 'react';
import {
  HighwayMedicalEmergencyDocket,
  PassengerVitalsTelemetry,
  MedicalEmergencyType,
  MedicalIncidentUrgency,
} from '../../types/healthEmergency';
import {
  INITIAL_MEDICAL_INCIDENTS,
  HealthEmergencyService,
} from '../../services/healthEmergencyService';
import {
  HeartPulse,
  Activity,
  PhoneCall,
  AlertTriangle,
  CheckCircle2,
  Ambulance,
  Plus,
  Search,
  Zap,
  ShieldCheck,
  Stethoscope,
  Clock,
} from 'lucide-react';

export const HighwayHealthEmergencyConsole: React.FC = () => {
  const [incidents, setIncidents] = useState<HighwayMedicalEmergencyDocket[]>(INITIAL_MEDICAL_INCIDENTS);
  const [activeTab, setActiveTab] = useState<'incidents' | 'new_incident' | 'equipment'>('incidents');
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [tripCode, setTripCode] = useState('HYD-VJA-EXP-01');
  const [busVehicle, setBusVehicle] = useState('TS 09 UA 7788');
  const [seatBerth, setSeatBerth] = useState('U-04');
  const [name, setName] = useState('B. Govinda Rao');
  const [age, setAge] = useState(58);
  const [gender, setGender] = useState<'MALE' | 'FEMALE' | 'OTHER'>('MALE');
  const [emergencyType, setEmergencyType] = useState<MedicalEmergencyType>('RESPIRATORY_DISTRESS_ASTHMA');
  const [symptoms, setSymptoms] = useState('Severe wheezing, breathlessness, SpO2 dipping to 91%');
  const [pulse, setPulse] = useState(108);
  const [spo2, setSpo2] = useState(91);
  const [systolic, setSystolic] = useState(140);
  const [diastolic, setDiastolic] = useState(90);
  const [doctor, setDoctor] = useState('Dr. Anita Deshmukh (Emergency Specialist)');
  const [hospital, setHospital] = useState('Apollo 24x7 Emergency Tele-Trauma Care');
  const [prescribed, setPrescribed] = useState('Administered Salbutamol inhaler with spacer. Started oxygen at 2 L/min.');
  const [kit, setKit] = useState<'AED_DEFIBRILLATOR' | 'PORTABLE_O2_CYLINDER' | 'TRAUMA_KIT' | 'ORAL_GLUCOSE_PACK'>('PORTABLE_O2_CYLINDER');
  const [ambulanceLocation, setAmbulanceLocation] = useState('NH-65 Kodad Bypass Junction');
  const [createdDocket, setCreatedDocket] = useState<HighwayMedicalEmergencyDocket | null>(null);

  const urgency = HealthEmergencyService.evaluateVitals(Number(spo2), Number(pulse), Number(systolic));

  const handleCreateDocket = (e: React.FormEvent) => {
    e.preventDefault();
    const docketId = `MED-EMG-2026-08${Math.floor(20 + Math.random() * 80)}`;

    const newDocket: HighwayMedicalEmergencyDocket = {
      docketId,
      tripCode,
      busVehicleNumber: busVehicle,
      passengerSeatBerth: seatBerth,
      passengerName: name,
      passengerAge: Number(age),
      passengerGender: gender,
      emergencyType,
      reportedSymptoms: symptoms,
      vitals: {
        pulseRateBpm: Number(pulse),
        bloodOxygenSpo2Percent: Number(spo2),
        systolicBp: Number(systolic),
        diastolicBp: Number(diastolic),
        aedShockAdvised: false,
      },
      teleConsultingDoctorName: doctor,
      teleConsultingHospital: hospital,
      doctorPrescribedFirstAid: prescribed,
      onboardKitDeployed: kit,
      ambulance108RendezvousLocation: ambulanceLocation,
      ambulanceContactNumber: '108 (EMRI Emergency)',
      urgencyLevel: urgency,
      incidentTimestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
      status: 'TELE_CONSULT_ACTIVE',
    };

    setIncidents([newDocket, ...incidents]);
    setCreatedDocket(newDocket);
  };

  const handleResolveMedical = (docketId: string) => {
    setIncidents(
      incidents.map((i) =>
        i.docketId === docketId
          ? { ...i, status: 'STABILIZED_JOURNEY_CONTINUED' }
          : i
      )
    );
  };

  const filteredIncidents = incidents.filter((i) => {
    const q = searchQuery.toLowerCase();
    return (
      i.docketId.toLowerCase().includes(q) ||
      i.passengerName.toLowerCase().includes(q) ||
      i.busVehicleNumber.toLowerCase().includes(q) ||
      i.tripCode.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <HeartPulse className="w-5 h-5 text-red-400 animate-pulse" />
            <h2 className="text-base font-bold text-ivory-100">
              Highway Passenger Medical Emergency, Onboard AED & Trauma Tele-Consult
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Automated External Defibrillator (AED), medical O2 cylinders, 24x7 Apollo tele-emergency & 108 ambulance intercept
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('incidents'); setCreatedDocket(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'incidents'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Medical Emergencies ({incidents.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_incident'); setCreatedDocket(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_incident'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Initiate Tele-Emergency Call</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('equipment'); setCreatedDocket(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'equipment'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Onboard Medical Gear
          </button>
        </div>
      </div>

      {/* VIEW 1: Incidents Registry */}
      {activeTab === 'incidents' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Medical Docket #, Passenger Name, Bus..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            {filteredIncidents.map((inc) => (
              <div
                key={inc.docketId}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-red-400">{inc.docketId}</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">
                      {inc.passengerName} ({inc.passengerAge}y / {inc.passengerGender})
                    </h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      Coach: <strong className="text-ivory-200">{inc.busVehicleNumber}</strong> &bull; Berth {inc.passengerSeatBerth} &bull; {inc.tripCode}
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    inc.urgencyLevel === 'CRITICAL_AMBULANCE_INTERCEPT'
                      ? 'bg-red-950 text-red-400 border border-red-800 animate-pulse'
                      : inc.urgencyLevel === 'STABILIZED_ONBOARD_OXYGEN'
                      ? 'bg-amber-950 text-amber-400 border border-amber-800'
                      : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                  }`}>
                    {inc.urgencyLevel.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1.5 text-[11px]">
                  <div className="flex justify-between text-charcoal-400">
                    <span>Emergency Category:</span>
                    <strong className="text-gold-400">{inc.emergencyType.replace(/_/g, ' ')}</strong>
                  </div>
                  <p className="text-charcoal-300 font-sans bg-charcoal-950 p-2 rounded border border-charcoal-850">
                    {inc.reportedSymptoms}
                  </p>
                  <div className="grid grid-cols-3 gap-2 text-center p-2 rounded bg-charcoal-950 border border-charcoal-850">
                    <div>
                      <span className="text-charcoal-400 text-[10px] block">SpO2</span>
                      <strong className={inc.vitals.bloodOxygenSpo2Percent < 94 ? 'text-red-400 font-bold' : 'text-emerald-400'}>
                        {inc.vitals.bloodOxygenSpo2Percent}%
                      </strong>
                    </div>
                    <div>
                      <span className="text-charcoal-400 text-[10px] block">Heart Rate</span>
                      <strong className="text-ivory-100">{inc.vitals.pulseRateBpm} BPM</strong>
                    </div>
                    <div>
                      <span className="text-charcoal-400 text-[10px] block">Blood Pressure</span>
                      <strong className="text-ivory-100">{inc.vitals.systolicBp}/{inc.vitals.diastolicBp}</strong>
                    </div>
                  </div>
                  <div className="text-charcoal-400 pt-1">
                    <span>Tele-Doctor ({inc.teleConsultingHospital}):</span>
                    <div className="text-emerald-400 font-bold">{inc.teleConsultingDoctorName}</div>
                  </div>
                  <p className="text-[10px] text-charcoal-300 font-sans">
                    <strong>Prescription: </strong>{inc.doctorPrescribedFirstAid}
                  </p>
                  {inc.ambulance108RendezvousLocation && (
                    <div className="flex items-center space-x-1.5 text-red-400 pt-1 border-t border-charcoal-850 font-bold">
                      <Ambulance className="w-3.5 h-3.5" />
                      <span>108 Intercept: {inc.ambulance108RendezvousLocation}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-1 text-[10px]">
                  <span className="text-charcoal-500">{inc.incidentTimestamp}</span>
                  {inc.status === 'TELE_CONSULT_ACTIVE' && (
                    <button
                      type="button"
                      onClick={() => handleResolveMedical(inc.docketId)}
                      className="px-3 py-1 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-ivory-100 font-bold transition flex items-center space-x-1"
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Passenger Stabilized</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Log Emergency Form */}
      {activeTab === 'new_incident' && (
        <form onSubmit={handleCreateDocket} className="space-y-6">
          {createdDocket && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>TELE-CONSULT DOCKET REGISTERED: {createdDocket.docketId}</span>
              </div>
              <p>
                Tele-emergency connected for {createdDocket.passengerName}. Urgency: {createdDocket.urgencyLevel}. Prescribed First Aid dispatched to onboard conductor.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Passenger Demographics & Symptoms
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Coach Number</label>
                  <input
                    type="text"
                    value={busVehicle}
                    onChange={(e) => setBusVehicle(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Seat / Berth</label>
                  <input
                    type="text"
                    value={seatBerth}
                    onChange={(e) => setSeatBerth(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Passenger Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Age</label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as any)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  >
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Emergency Nature</label>
                <select
                  value={emergencyType}
                  onChange={(e) => setEmergencyType(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-bold"
                >
                  <option value="CARDIAC_CHEST_PAIN_AED_ALERT">Cardiac Chest Pain (AED Defibrillator Alert)</option>
                  <option value="RESPIRATORY_DISTRESS_ASTHMA">Respiratory Distress / Severe Asthma</option>
                  <option value="DIABETIC_HYPOGLYCEMIA_SHOCK">Diabetic Hypoglycemic Shock</option>
                  <option value="HEAT_STROKE_DEHYDRATION">Heat Stroke & Dehydration</option>
                  <option value="SEVERE_TRAUMA_INJURY">Severe Trauma & Bleeding Injury</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Observed Symptoms</label>
                <textarea
                  rows={2}
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 font-sans"
                />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Conductor Vitals Measurement & Tele-Doctor Order
              </h3>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[10px] text-charcoal-400 mb-1">SpO2 (%)</label>
                  <input
                    type="number"
                    value={spo2}
                    onChange={(e) => setSpo2(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded p-1.5 text-xs text-emerald-400 font-bold font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-charcoal-400 mb-1">Pulse (BPM)</label>
                  <input
                    type="number"
                    value={pulse}
                    onChange={(e) => setPulse(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded p-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-charcoal-400 mb-1">Systolic BP</label>
                  <input
                    type="number"
                    value={systolic}
                    onChange={(e) => setSystolic(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded p-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Deploy Onboard Medical Kit</label>
                <select
                  value={kit}
                  onChange={(e) => setKit(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="PORTABLE_O2_CYLINDER">Portable 2000 PSI Oxygen Cylinder (Mask/Cannula)</option>
                  <option value="AED_DEFIBRILLATOR">Automated External Defibrillator (AED)</option>
                  <option value="ORAL_GLUCOSE_PACK">Oral Glucose 20g Energy Gel Pack</option>
                  <option value="TRAUMA_KIT">Trauma Bandages & Tourniquet Pack</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Doctor Prescribed Action</label>
                <textarea
                  rows={2}
                  value={prescribed}
                  onChange={(e) => setPrescribed(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 font-sans"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">108 Highway Ambulance Rendezvous Location</label>
                <input
                  type="text"
                  value={ambulanceLocation}
                  onChange={(e) => setAmbulanceLocation(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-red-400 font-bold"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
              >
                <PhoneCall className="w-4 h-4 text-gold-400" />
                <span>Connect 24x7 Tele-Trauma Video Link & Dispatch 108 Ambulance</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* VIEW 3: Onboard Medical Equipment */}
      {activeTab === 'equipment' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
          <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-2">
            <div className="flex items-center space-x-2 text-red-400 font-bold text-sm">
              <Zap className="w-4 h-4" />
              <span>Philips HeartStart AED</span>
            </div>
            <p className="text-[11px] text-charcoal-300 font-sans">
              Biphasic automated defibrillator with voice prompts in English & Telugu. Self-test passed. Battery valid until 2028.
            </p>
            <div className="text-[10px] text-emerald-400 pt-1 font-bold">STATUS: OPERATIONAL & CHARGED</div>
          </div>

          <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-2">
            <div className="flex items-center space-x-2 text-blue-400 font-bold text-sm">
              <Activity className="w-4 h-4" />
              <span>Medical O2 Portable Cylinder</span>
            </div>
            <p className="text-[11px] text-charcoal-300 font-sans">
              Aluminum 680-litre medical oxygen cylinder with bullnose regulator and disposable pediatric & adult masks.
            </p>
            <div className="text-[10px] text-emerald-400 pt-1 font-bold">STATUS: 1850 PSI PRESSURE (FULL)</div>
          </div>

          <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-2">
            <div className="flex items-center space-x-2 text-gold-400 font-bold text-sm">
              <ShieldCheck className="w-4 h-4" />
              <span>Trauma Kit & First-Aid Bag</span>
            </div>
            <p className="text-[11px] text-charcoal-300 font-sans">
              Hemostatic gauze, burn gel, glucose tubes, digital pulse oximeter, and sphygmomanometer.
            </p>
            <div className="text-[10px] text-emerald-400 pt-1 font-bold">STATUS: INSPECTED & SEALED</div>
          </div>
        </div>
      )}

    </div>
  );
};
