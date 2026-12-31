import React, { useState } from 'react';
import {
  PetTransitBooking,
  PetSpeciesType,
  PetTransitApprovalStatus,
} from '../../types/petTransit';
import {
  INITIAL_PET_BOOKINGS,
  PetTransitService,
} from '../../services/petTransitService';
import {
  PawPrint,
  Heart,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Search,
  FileText,
  DollarSign,
  UserCheck,
} from 'lucide-react';

export const PetTransitManifestManager: React.FC = () => {
  const [bookings, setBookings] = useState<PetTransitBooking[]>(INITIAL_PET_BOOKINGS);
  const [activeTab, setActiveTab] = useState<'bookings' | 'new_booking'>('bookings');
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [ownerName, setOwnerName] = useState('N. Shailaja');
  const [phone, setPhone] = useState('+91 98480 66541');
  const [pnr, setPnr] = useState('PNR-2026-9055');
  const [tripCode, setTripCode] = useState('HYD-VJA-EXP-03');
  const [berth, setBerth] = useState('L-03');
  const [species, setSpecies] = useState<PetSpeciesType>('DOG_CANINE');
  const [breed, setBreed] = useState('Beagle');
  const [petName, setPetName] = useState('Rocky');
  const [weight, setWeight] = useState(11.5);
  const [vetDoctor, setVetDoctor] = useState('Dr. S. K. Murthy (Jubilee Hills Veterinary Hospital)');
  const [arvCert, setArvCert] = useState('ARV-2026-88019');
  const [arvExpiry, setArvExpiry] = useState('2027-06-30');
  const [crateDim, setCrateDim] = useState('65x50x50 cm IATA Approved Airline Crate');
  const [createdBooking, setCreatedBooking] = useState<PetTransitBooking | null>(null);

  const fees = PetTransitService.calculateFees(species, Number(weight));

  const handleCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const manifestId = `PET-TR-2026-08${Math.floor(20 + Math.random() * 80)}`;

    const newBk: PetTransitBooking = {
      petManifestId: manifestId,
      ownerPassengerName: ownerName,
      ownerContactPhone: phone,
      bookingPnrNumber: pnr,
      tripCode,
      assignedSeatBerth: berth,
      species,
      petBreed: breed,
      petName,
      petWeightKg: Number(weight),
      veterinaryDoctorName: vetDoctor,
      rabiesVaccinationCertificateNumber: arvCert,
      vaccinationExpiryDate: arvExpiry,
      crateDimensionsCm: crateDim,
      petSurchargeFeeInr: fees.surcharge,
      sanitizationDepositInr: fees.deposit,
      approvalStatus: 'APPROVED_FIT_TO_TRAVEL',
      depotSanitationOfficerSignoff: 'V. Prabhakar (Conductor)',
    };

    setBookings([newBk, ...bookings]);
    setCreatedBooking(newBk);
  };

  const filteredBookings = bookings.filter((b) => {
    const q = searchQuery.toLowerCase();
    return (
      b.petManifestId.toLowerCase().includes(q) ||
      b.ownerPassengerName.toLowerCase().includes(q) ||
      b.bookingPnrNumber.toLowerCase().includes(q) ||
      b.petName.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <PawPrint className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Passenger Pet & Service Animal Transit Compliance & In-Saloon Crate Manifest
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Anti-rabies vaccination verification, RPwD Act guide dog compliance, IATA hard crate dimensions & sanitization deposits
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('bookings'); setCreatedBooking(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'bookings'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Pet Manifests ({bookings.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_booking'); setCreatedBooking(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_booking'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Register Pet Travel Ticket</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Bookings Registry */}
      {activeTab === 'bookings' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Manifest #, Owner Name, PNR, Pet Name..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            {filteredBookings.map((b) => (
              <div
                key={b.petManifestId}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{b.petManifestId}</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">
                      "{b.petName}" ({b.petBreed})
                    </h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      Owner: <strong className="text-ivory-200">{b.ownerPassengerName}</strong> ({b.ownerContactPhone}) &bull; PNR: {b.bookingPnrNumber}
                    </div>
                  </div>

                  <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-emerald-950 text-emerald-400 border border-emerald-800">
                    {b.approvalStatus.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1.5 text-[11px]">
                  <div className="flex justify-between text-charcoal-400">
                    <span>Trip & Assigned Berth:</span>
                    <strong className="text-ivory-100">{b.tripCode} &bull; {b.assignedSeatBerth}</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Species & Weight:</span>
                    <span className="text-ivory-200">{b.species.replace(/_/g, ' ')} ({b.petWeightKg} kg)</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400 pt-1 border-t border-charcoal-850">
                    <span>Rabies Vaccine Certificate:</span>
                    <strong className="text-emerald-400">{b.rabiesVaccinationCertificateNumber}</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>ARV Expiry Date:</span>
                    <span className="text-ivory-100">{b.vaccinationExpiryDate}</span>
                  </div>
                  <div className="text-charcoal-400">
                    <span>Crate / Harness Spec:</span>
                    <div className="text-gold-400 font-sans mt-0.5 text-xs">{b.crateDimensionsCm}</div>
                  </div>
                  <div className="flex justify-between text-charcoal-400 pt-1 border-t border-charcoal-850 font-bold">
                    <span>Transit Surcharge / Deposit:</span>
                    <span className="text-emerald-400">₹{b.petSurchargeFeeInr} + ₹{b.sanitizationDepositInr} Deposit</span>
                  </div>
                </div>

                <div className="text-[10px] text-charcoal-500 pt-1 flex justify-between">
                  <span>Certified by {b.veterinaryDoctorName}</span>
                  <span>Boarding Signoff: {b.depotSanitationOfficerSignoff}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Register Pet Form */}
      {activeTab === 'new_booking' && (
        <form onSubmit={handleCreateBooking} className="space-y-6">
          {createdBooking && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>PET TRANSIT PERMIT ISSUED: {createdBooking.petManifestId}</span>
              </div>
              <p>
                Pet ticket issued for "{createdBooking.petName}". Surcharge: ₹{createdBooking.petSurchargeFeeInr}. Refundable Sanitization Deposit: ₹{createdBooking.sanitizationDepositInr}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Passenger & Booking Details
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Passenger Name</label>
                <input
                  type="text"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Booking PNR</label>
                  <input
                    type="text"
                    value={pnr}
                    onChange={(e) => setPnr(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Trip Code</label>
                  <input
                    type="text"
                    value={tripCode}
                    onChange={(e) => setTripCode(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Assigned Berth / Seat</label>
                  <input
                    type="text"
                    value={berth}
                    onChange={(e) => setBerth(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">IATA Crate Dimensions & Ventilation</label>
                <input
                  type="text"
                  value={crateDim}
                  onChange={(e) => setCrateDim(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Pet Veterinary & Health Certification
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Species</label>
                  <select
                    value={species}
                    onChange={(e) => setSpecies(e.target.value as any)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  >
                    <option value="DOG_CANINE">Dog (Canine)</option>
                    <option value="CAT_FELINE">Cat (Feline)</option>
                    <option value="CERTIFIED_SERVICE_GUIDE_DOG">Certified Guide Dog (RPwD Act)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Weight (Kg)</label>
                  <input
                    type="number"
                    step={0.1}
                    value={weight}
                    onChange={(e) => setWeight(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-400 font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Pet Name</label>
                  <input
                    type="text"
                    value={petName}
                    onChange={(e) => setPetName(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Breed</label>
                  <input
                    type="text"
                    value={breed}
                    onChange={(e) => setBreed(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Rabies Vaccine Cert #</label>
                  <input
                    type="text"
                    value={arvCert}
                    onChange={(e) => setArvCert(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Vaccine Expiry Date</label>
                  <input
                    type="date"
                    value={arvExpiry}
                    onChange={(e) => setArvExpiry(e.target.value)}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 flex justify-between items-center">
                <span className="text-charcoal-400">Total Surcharge + Deposit:</span>
                <strong className="text-emerald-400 text-sm">₹{fees.surcharge} + ₹{fees.deposit}</strong>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
              >
                <ShieldCheck className="w-4 h-4 text-gold-400" />
                <span>Verify ARV & Issue Boarding Permit</span>
              </button>
            </div>
          </div>
        </form>
      )}

    </div>
  );
};
