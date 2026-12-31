import React, { useState } from 'react';
import {
  DriverTrainingEnrollment,
  TrainingCourseCurriculum,
  TrainingModuleCategory,
  CertificationStatus,
} from '../../types/crewAcademy';
import {
  TRAINING_CURRICULUM,
  INITIAL_DRIVER_ENROLLMENTS,
  CrewAcademyService,
} from '../../services/crewAcademyService';
import {
  GraduationCap,
  Award,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Search,
  Plus,
  Zap,
  Gauge,
  UserCheck,
  BookOpen,
} from 'lucide-react';

export const CrewTrainingAcademyManager: React.FC = () => {
  const [enrollments, setEnrollments] = useState<DriverTrainingEnrollment[]>(INITIAL_DRIVER_ENROLLMENTS);
  const [courses] = useState<TrainingCourseCurriculum[]>(TRAINING_CURRICULUM);
  const [activeTab, setActiveTab] = useState<'roster' | 'new_cert' | 'curriculum'>('roster');
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [driverName, setDriverName] = useState('K. Venkataiah');
  const [badge, setBadge] = useState('EMP-CAP-9918');
  const [license, setLicense] = useState('TS09-20180011492');
  const [courseTitle, setCourseTitle] = useState('Full-Motion 6-DOF Night Highway Driving & Retarder Simulator');
  const [category, setCategory] = useState<TrainingModuleCategory>('FULL_MOTION_SIMULATOR_NIGHT_DRIVING');
  const [simScore, setSimScore] = useState(91);
  const [reactionMs, setReactionMs] = useState(410);
  const [instructor, setInstructor] = useState('Capt. M. Satyanarayana (Retd.)');
  const [createdEnrollment, setCreatedEnrollment] = useState<DriverTrainingEnrollment | null>(null);

  const evalResult = CrewAcademyService.evaluateScore(Number(simScore), 85);

  const handleIssueCert = (e: React.FormEvent) => {
    e.preventDefault();
    const certNum = `CERT-CIRT-2026-08${Math.floor(10 + Math.random() * 90)}`;
    const today = new Date().toISOString().substring(0, 10);
    const nextYear = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().substring(0, 10);

    const newEnr: DriverTrainingEnrollment = {
      enrollmentId: `enr-0${Math.floor(10 + Math.random() * 90)}`,
      driverId: `drv-new-${Date.now()}`,
      driverName,
      employeeBadgeNumber: badge,
      commercialHmvLicenseNumber: license,
      courseTitle,
      category,
      simulatorScorePercent: Number(simScore),
      emergencyBrakingReactionMs: Number(reactionMs),
      certificationStatus: evalResult.status,
      certificateSerialNumber: certNum,
      certifiedDate: today,
      validUntil: nextYear,
      chiefInstructorName: instructor,
    };

    setEnrollments([newEnr, ...enrollments]);
    setCreatedEnrollment(newEnr);
  };

  const filtered = enrollments.filter((e) => {
    const q = searchQuery.toLowerCase();
    return (
      e.driverName.toLowerCase().includes(q) ||
      e.employeeBadgeNumber.toLowerCase().includes(q) ||
      e.commercialHmvLicenseNumber.toLowerCase().includes(q) ||
      e.certificateSerialNumber.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <GraduationCap className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Intercity Crew Training Academy, Heavy Vehicle Driving Simulator & CPD LMS
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            CIRT 6-DOF motion simulator, 600V EV de-energization certification & emergency response reaction auditing
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('roster'); setCreatedEnrollment(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'roster'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Certified Crew Roster ({enrollments.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_cert'); setCreatedEnrollment(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_cert'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Record Simulator Evaluation</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('curriculum'); setCreatedEnrollment(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'curriculum'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            CIRT Curriculum ({courses.length})
          </button>
        </div>
      </div>

      {/* VIEW 1: Certified Crew Roster */}
      {activeTab === 'roster' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Captain Name, Badge #, License #, Certificate Ref..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
            {filtered.map((enr) => (
              <div
                key={enr.enrollmentId}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{enr.certificateSerialNumber}</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">{enr.driverName}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      Badge: <strong className="text-ivory-200">{enr.employeeBadgeNumber}</strong> &bull; {enr.commercialHmvLicenseNumber}
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    enr.certificationStatus === 'CERTIFIED_VALID'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : 'bg-amber-950 text-amber-400 border border-amber-800 animate-pulse'
                  }`}>
                    {enr.certificationStatus.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1.5 text-[11px]">
                  <div className="text-charcoal-400">
                    <span>Certified Course:</span>
                    <div className="text-ivory-100 font-sans mt-0.5 font-bold">{enr.courseTitle}</div>
                  </div>
                  <div className="flex justify-between text-charcoal-400 pt-1">
                    <span>Simulator Passing Score:</span>
                    <strong className="text-emerald-400">{enr.simulatorScorePercent}%</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Braking Reflex Reaction:</span>
                    <span className="text-gold-400 font-bold">{enr.emergencyBrakingReactionMs} ms</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Chief Instructor:</span>
                    <span className="text-ivory-200">{enr.chiefInstructorName}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400 pt-1 border-t border-charcoal-850">
                    <span>Valid Until:</span>
                    <strong className="text-ivory-100">{enr.validUntil}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Record Evaluation Form */}
      {activeTab === 'new_cert' && (
        <form onSubmit={handleIssueCert} className="space-y-6">
          {createdEnrollment && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>CERTIFICATE ISSUED: {createdEnrollment.certificateSerialNumber}</span>
              </div>
              <p>
                Simulator evaluation recorded for {createdEnrollment.driverName}. Score: {createdEnrollment.simulatorScorePercent}%. Emergency reaction: {createdEnrollment.emergencyBrakingReactionMs} ms.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Driver Credential Information
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Driver Name</label>
                <input
                  type="text"
                  value={driverName}
                  onChange={(e) => setDriverName(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Employee Badge #</label>
                  <input
                    type="text"
                    value={badge}
                    onChange={(e) => setBadge(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">HMV License #</label>
                  <input
                    type="text"
                    value={license}
                    onChange={(e) => setLicense(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Training Module Category</label>
                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value as any);
                    if (e.target.value === 'EV_HIGH_VOLTAGE_SAFETY_600V') {
                      setCourseTitle('Electric Intercity Bus High-Voltage 600V De-energization Protocols');
                    } else if (e.target.value === 'FIRE_SUPPRESSION_EMERGENCY_EVAC') {
                      setCourseTitle('Passenger Crisis Management, Emergency Window Punch & Saloon Fire Drills');
                    } else {
                      setCourseTitle('Full-Motion 6-DOF Night Highway Driving & Retarder Simulator');
                    }
                  }}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="FULL_MOTION_SIMULATOR_NIGHT_DRIVING">6-DOF Night Driving & Retarder Simulator</option>
                  <option value="EV_HIGH_VOLTAGE_SAFETY_600V">EV 600V High-Voltage Safety Protocol</option>
                  <option value="FIRE_SUPPRESSION_EMERGENCY_EVAC">Emergency Saloon Fire & Evacuation Drill</option>
                  <option value="DEFENSIVE_DRIVING_AQUAPLANING">Defensive Monsoon Aquaplaning Recovery</option>
                </select>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Simulator Telemetry & Reaction Score
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Simulator Score (%)</label>
                  <input
                    type="number"
                    value={simScore}
                    onChange={(e) => setSimScore(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-emerald-400 font-bold font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Braking Reaction (ms)</label>
                  <input
                    type="number"
                    value={reactionMs}
                    onChange={(e) => setReactionMs(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Chief Instructor Sign-Off</label>
                <input
                  type="text"
                  value={instructor}
                  onChange={(e) => setInstructor(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 flex justify-between items-center">
                <span className="text-charcoal-400">Evaluation Result:</span>
                <strong className={evalResult.passed ? 'text-emerald-400' : 'text-amber-400'}>
                  {evalResult.passed ? 'PASSED & CERTIFIED' : 'RETEST REQUIRED (<85%)'}
                </strong>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
              >
                <Award className="w-4 h-4 text-gold-400" />
                <span>Issue CIRT Heavy Vehicle Simulator Endorsement</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* VIEW 3: Curriculum */}
      {activeTab === 'curriculum' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
          {courses.map((c) => (
            <div
              key={c.courseCode}
              className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
            >
              <div className="border-b border-charcoal-850 pb-2">
                <span className="text-xs font-bold text-gold-400">{c.courseCode}</span>
                <h4 className="text-base font-bold text-ivory-100 mt-0.5">{c.courseTitle}</h4>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-[11px] space-y-1">
                <div className="flex justify-between text-charcoal-400">
                  <span>Total Duration:</span>
                  <span className="text-ivory-100">{c.durationHours} Hours</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Mandatory Simulator Time:</span>
                  <span className="text-emerald-400 font-bold">{c.simulatorHoursMandatory} Hours</span>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Passing Threshold:</span>
                  <span className="text-gold-400 font-bold">{c.passingScorePercent}% Minimum</span>
                </div>
                <div className="flex justify-between text-charcoal-400 pt-1">
                  <span>Accreditation:</span>
                  <span className="text-charcoal-300 text-[10px]">{c.cirtAccreditationNumber}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
