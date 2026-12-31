import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { SavedPassenger } from '../../types';
import { 
  Users, 
  UserPlus, 
  Trash2, 
  Check, 
  Baby, 
  ShieldCheck, 
  Sparkles,
  Phone,
  Tag
} from 'lucide-react';

interface SavedPassengersListProps {
  onSelectForBooking?: (passenger: SavedPassenger) => void;
  selectedIds?: string[];
}

export const SavedPassengersList: React.FC<SavedPassengersListProps> = ({ 
  onSelectForBooking, 
  selectedIds = [] 
}) => {
  const { savedPassengers, currentUser, store } = useStore();
  const [showAddForm, setShowAddForm] = useState(false);

  // New passenger form state
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState<number>(28);
  const [gender, setGender] = useState<'male' | 'female' | 'other'>('male');
  const [phone, setPhone] = useState('');
  const [berthPreference, setBerthPreference] = useState('lower_single');
  const [isSeniorCitizen, setIsSeniorCitizen] = useState(false);
  const [isChild, setIsChild] = useState(false);
  const [notes, setNotes] = useState('');

  const mySaved = savedPassengers.filter((p) => !currentUser || p.customerId === currentUser.id);

  const handleAgeChange = (val: number) => {
    setAge(val);
    if (val >= 60) {
      setIsSeniorCitizen(true);
      setIsChild(false);
    } else if (val < 12) {
      setIsChild(true);
      setIsSeniorCitizen(false);
    } else {
      setIsSeniorCitizen(false);
      setIsChild(false);
    }
  };

  const handleAddPassenger = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !currentUser) return;

    store.addSavedPassenger({
      customerId: currentUser.id,
      fullName: fullName.trim(),
      age: Number(age),
      gender,
      phone: phone.trim() || undefined,
      berthPreference,
      isSeniorCitizen,
      isChild,
      notes: notes.trim() || undefined,
    });

    // Reset form
    setFullName('');
    setAge(28);
    setGender('male');
    setPhone('');
    setNotes('');
    setShowAddForm(false);
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Remove ${name} from your saved co-passengers list?`)) {
      store.deleteSavedPassenger(id);
    }
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5 shadow-xl space-y-4">
      
      {/* Title & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-charcoal-800 pb-3">
        <div>
          <h3 className="text-sm font-bold text-ivory-100 flex items-center space-x-2">
            <Users className="w-4 h-4 text-gold-400" />
            <span>Saved Co-Passengers ({mySaved.length})</span>
          </h3>
          <p className="text-xs text-charcoal-400">
            Speed up checkout by saving frequent family & business co-travelers
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-3 py-1.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 text-xs font-bold transition flex items-center space-x-1.5 shadow-sm self-start sm:self-auto"
        >
          <UserPlus className="w-3.5 h-3.5 text-gold-400" />
          <span>{showAddForm ? 'Close Form' : 'Add Co-Passenger'}</span>
        </button>
      </div>

      {/* Add Passenger Form */}
      {showAddForm && (
        <form onSubmit={handleAddPassenger} className="p-4 rounded-xl bg-charcoal-950 border border-burgundy-900/60 space-y-3 animate-in fade-in-50">
          <div className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
            New Co-Passenger Profile
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-[10px] text-charcoal-400 mb-1">Full Name (As on Govt ID)</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                placeholder="e.g. Ramesh Chandra"
                className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-3 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
              />
            </div>

            <div>
              <label className="block text-[10px] text-charcoal-400 mb-1">Age</label>
              <input
                type="number"
                min={1}
                max={110}
                value={age}
                onChange={(e) => handleAgeChange(Number(e.target.value))}
                required
                className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-3 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-[10px] text-charcoal-400 mb-1">Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as any)}
                className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-3 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[10px] text-charcoal-400 mb-1">Mobile (Optional)</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98..."
                className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-3 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-[10px] text-charcoal-400 mb-1">Berth Preference</label>
              <select
                value={berthPreference}
                onChange={(e) => setBerthPreference(e.target.value)}
                className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-3 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
              >
                <option value="lower_single">Single Lower Sleeper</option>
                <option value="lower_double">Double Lower Sleeper</option>
                <option value="upper_single">Single Upper Sleeper</option>
                <option value="upper_double">Double Upper Sleeper</option>
                <option value="seater">Seater</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] text-charcoal-400 mb-1">Travel Tag / Notes</label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Spouse / Colleague"
                className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-3 py-1.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
              />
            </div>
          </div>

          {/* Concession Flags Preview */}
          <div className="flex items-center space-x-3 text-[11px] pt-1">
            {isSeniorCitizen && (
              <span className="px-2 py-0.5 rounded bg-gold-950 text-gold-300 border border-gold-800 flex items-center space-x-1">
                <Sparkles className="w-3 h-3" />
                <span>Senior Citizen (15% Concession Eligible)</span>
              </span>
            )}
            {isChild && (
              <span className="px-2 py-0.5 rounded bg-sky-950 text-sky-300 border border-sky-800 flex items-center space-x-1">
                <Baby className="w-3 h-3" />
                <span>Child (25% Concession Eligible)</span>
              </span>
            )}
          </div>

          <div className="flex items-center justify-end space-x-2 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-3 py-1.5 rounded-lg border border-charcoal-700 text-charcoal-400 text-xs hover:text-ivory-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 text-xs font-bold shadow-md"
            >
              Save Passenger
            </button>
          </div>
        </form>
      )}

      {/* Passenger Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {mySaved.map((p) => {
          const isSelected = selectedIds.includes(p.id);
          return (
            <div
              key={p.id}
              className={`p-3.5 rounded-xl border transition relative ${
                isSelected
                  ? 'bg-burgundy-950/40 border-gold-400 ring-1 ring-gold-400'
                  : 'bg-charcoal-950 border-charcoal-800 hover:border-charcoal-700'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-xs font-bold text-ivory-100 flex items-center space-x-1.5">
                    <span>{p.fullName}</span>
                    <span className="text-[10px] text-charcoal-400 font-mono font-normal">
                      ({p.gender === 'male' ? 'M' : p.gender === 'female' ? 'F' : 'O'}, {p.age} yrs)
                    </span>
                  </h4>
                  {p.phone && (
                    <div className="text-[11px] text-charcoal-400 font-mono flex items-center space-x-1 mt-0.5">
                      <Phone className="w-3 h-3 text-gold-400/80" />
                      <span>{p.phone}</span>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleDelete(p.id, p.fullName)}
                  className="p-1 rounded text-charcoal-500 hover:text-burgundy-400 transition"
                  title="Remove saved passenger"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 mt-2.5 pt-2 border-t border-charcoal-800/80 text-[10px]">
                <span className="px-2 py-0.5 rounded bg-charcoal-900 text-charcoal-300 font-mono">
                  Pref: {p.berthPreference?.replace('_', ' ')}
                </span>
                {p.isSeniorCitizen && (
                  <span className="px-2 py-0.5 rounded bg-gold-950 text-gold-400 border border-gold-800/60 font-semibold">
                    Senior
                  </span>
                )}
                {p.isChild && (
                  <span className="px-2 py-0.5 rounded bg-sky-950 text-sky-400 border border-sky-800/60 font-semibold">
                    Child
                  </span>
                )}
                {p.notes && (
                  <span className="px-2 py-0.5 rounded bg-charcoal-900 text-charcoal-400 italic">
                    {p.notes}
                  </span>
                )}
              </div>

              {onSelectForBooking && (
                <button
                  type="button"
                  onClick={() => onSelectForBooking(p)}
                  className={`w-full mt-2.5 py-1 rounded text-[11px] font-bold transition flex items-center justify-center space-x-1 ${
                    isSelected
                      ? 'bg-gold-500 text-charcoal-950 shadow-sm'
                      : 'bg-charcoal-850 hover:bg-charcoal-800 text-ivory-100 border border-charcoal-700'
                  }`}
                >
                  {isSelected ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Selected for Booking</span>
                    </>
                  ) : (
                    <span>Use for Seat Reservation</span>
                  )}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
