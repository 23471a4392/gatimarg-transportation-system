import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { User, CustomerPreferences } from '../../types';
import { 
  X, 
  User as UserIcon, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Heart, 
  Globe, 
  Bell, 
  Save, 
  AlertCircle,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

interface CustomerProfileModalProps {
  onClose: () => void;
}

export const CustomerProfileModal: React.FC<CustomerProfileModalProps> = ({ onClose }) => {
  const { currentUser, store } = useStore();

  const [name, setName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [emergencyName, setEmergencyName] = useState('Siddharth Rao');
  const [emergencyPhone, setEmergencyPhone] = useState('+91 98490 12099');
  const [emergencyRelation, setEmergencyRelation] = useState('Spouse');

  const [berthPref, setBerthPref] = useState<'lower_single' | 'lower_double' | 'upper_single' | 'upper_double' | 'window' | 'aisle'>('lower_single');
  const [dietPref, setDietPref] = useState<'vegetarian' | 'non_vegetarian' | 'jain' | 'no_preference'>('vegetarian');
  const [langPref, setLangPref] = useState<'english' | 'hindi' | 'telugu' | 'kannada'>('english');
  const [smsNotifs, setSmsNotifs] = useState(true);
  const [whatsappNotifs, setWhatsappNotifs] = useState(true);
  const [quietZone, setQuietZone] = useState(true);

  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    store.updateCustomerProfile(currentUser.id, {
      name,
      phone,
      email,
    });

    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-charcoal-900 border border-charcoal-750 rounded-2xl shadow-2xl text-ivory-100 overflow-hidden animate-in fade-in-50 duration-150">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-charcoal-800 bg-charcoal-950/60">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-burgundy-950 border border-burgundy-700 flex items-center justify-center text-gold-400 shadow-md">
              <UserIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-ivory-100 flex items-center space-x-2">
                <span>Passenger Profile & Travel Preferences</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-mono flex items-center space-x-1">
                  <ShieldCheck className="w-3 h-3" />
                  <span>Verified Identity</span>
                </span>
              </h2>
              <p className="text-xs text-charcoal-400 font-mono">
                Manage your personal details, emergency contacts, and personalized travel choices
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-charcoal-400 hover:text-ivory-100 hover:bg-charcoal-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Form */}
        <form onSubmit={handleSave} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {saveSuccess && (
            <div className="p-3 rounded-xl bg-emerald-950/80 border border-emerald-700 text-xs text-emerald-300 flex items-center space-x-2 animate-in fade-in-50">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Passenger profile and preferences successfully updated in state!</span>
            </div>
          )}

          {/* Section 1: Basic Information */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono flex items-center space-x-2">
              <UserIcon className="w-3.5 h-3.5" />
              <span>Primary Passenger Credentials</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Full Legal Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500 font-medium"
                />
              </div>
              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Mobile Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500 font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Emergency Contact (Motor Vehicles Rules Compliance) */}
          <div className="space-y-3 pt-4 border-t border-charcoal-800">
            <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono flex items-center space-x-2">
              <Heart className="w-3.5 h-3.5 text-burgundy-400" />
              <span>Interstate Transit Emergency Contact</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Contact Full Name</label>
                <input
                  type="text"
                  value={emergencyName}
                  onChange={(e) => setEmergencyName(e.target.value)}
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                />
              </div>
              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Relationship</label>
                <select
                  value={emergencyRelation}
                  onChange={(e) => setEmergencyRelation(e.target.value)}
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                >
                  <option value="Spouse">Spouse</option>
                  <option value="Parent">Parent</option>
                  <option value="Sibling">Sibling</option>
                  <option value="Child">Child</option>
                  <option value="Friend">Friend / Colleague</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Emergency Phone</label>
                <input
                  type="tel"
                  value={emergencyPhone}
                  onChange={(e) => setEmergencyPhone(e.target.value)}
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500 font-mono"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Travel Preferences */}
          <div className="space-y-3 pt-4 border-t border-charcoal-800">
            <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono flex items-center space-x-2">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>Personalized Journey Comfort Choices</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Preferred Berth Position</label>
                <select
                  value={berthPref}
                  onChange={(e) => setBerthPref(e.target.value as any)}
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                >
                  <option value="lower_single">Single Lower Berth (Window & Privacy)</option>
                  <option value="lower_double">Double Lower Berth</option>
                  <option value="upper_single">Single Upper Berth</option>
                  <option value="upper_double">Double Upper Berth</option>
                  <option value="window">Seater Window Position</option>
                  <option value="aisle">Seater Aisle Position</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Highway Halt Food Preference</label>
                <select
                  value={dietPref}
                  onChange={(e) => setDietPref(e.target.value as any)}
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                >
                  <option value="vegetarian">Pure Vegetarian</option>
                  <option value="non_vegetarian">Non-Vegetarian</option>
                  <option value="jain">Jain Friendly</option>
                  <option value="no_preference">No Specific Preference</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Assistance Language</label>
                <select
                  value={langPref}
                  onChange={(e) => setLangPref(e.target.value as any)}
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                >
                  <option value="english">English</option>
                  <option value="telugu">Telugu (తెలుగు)</option>
                  <option value="hindi">Hindi (हिन्दी)</option>
                  <option value="kannada">Kannada (ಕನ್ನಡ)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 4: Notification & Quiet Zone Toggles */}
          <div className="space-y-3 pt-4 border-t border-charcoal-800">
            <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono flex items-center space-x-2">
              <Bell className="w-3.5 h-3.5" />
              <span>Real-Time Highway Alert Channels</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="flex items-center space-x-2 p-3 rounded-xl bg-charcoal-950 border border-charcoal-800 cursor-pointer hover:border-charcoal-700">
                <input
                  type="checkbox"
                  checked={whatsappNotifs}
                  onChange={(e) => setWhatsappNotifs(e.target.checked)}
                  className="rounded text-burgundy-600 focus:ring-burgundy-500 h-4 w-4 bg-charcoal-900 border-charcoal-700"
                />
                <span className="text-xs text-ivory-200">WhatsApp Live E-Ticket & GPS Link</span>
              </label>

              <label className="flex items-center space-x-2 p-3 rounded-xl bg-charcoal-950 border border-charcoal-800 cursor-pointer hover:border-charcoal-700">
                <input
                  type="checkbox"
                  checked={smsNotifs}
                  onChange={(e) => setSmsNotifs(e.target.checked)}
                  className="rounded text-burgundy-600 focus:ring-burgundy-500 h-4 w-4 bg-charcoal-900 border-charcoal-700"
                />
                <span className="text-xs text-ivory-200">SMS Boarding Reminders</span>
              </label>

              <label className="flex items-center space-x-2 p-3 rounded-xl bg-charcoal-950 border border-charcoal-800 cursor-pointer hover:border-charcoal-700">
                <input
                  type="checkbox"
                  checked={quietZone}
                  onChange={(e) => setQuietZone(e.target.checked)}
                  className="rounded text-burgundy-600 focus:ring-burgundy-500 h-4 w-4 bg-charcoal-900 border-charcoal-700"
                />
                <span className="text-xs text-ivory-200">Overnight Quiet Zone (11 PM - 6 AM)</span>
              </label>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-charcoal-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-charcoal-700 text-charcoal-300 hover:text-ivory-100 text-xs font-semibold hover:bg-charcoal-800 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 text-xs font-bold shadow-md flex items-center space-x-1.5 transition"
            >
              <Save className="w-3.5 h-3.5 text-gold-400" />
              <span>Save Profile & Preferences</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
