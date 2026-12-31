import React, { useState } from 'react';
import type { AdPlacementSlot, WifiAdCampaign } from '../../types/wifiAdNetwork';
import { INITIAL_WIFI_CAMPAIGNS, WifiAdNetworkService } from '../../services/wifiAdNetworkService';
import { Plus, Radio, Wifi } from 'lucide-react';

export const WifiAdNetworkManager: React.FC = () => {
  const [campaigns, setCampaigns] = useState<WifiAdCampaign[]>(INITIAL_WIFI_CAMPAIGNS);
  const [sponsor, setSponsor] = useState('ICICI Fastag Travel Rewards');
  const [placement, setPlacement] = useState<AdPlacementSlot>('CAPTIVE_LOGIN_BANNER');
  const [corridor, setCorridor] = useState('NH-44 Hyderabad-Bengaluru');
  const [impressions, setImpressions] = useState(50000);
  const [cpm, setCpm] = useState(210);
  const [showForm, setShowForm] = useState(false);

  const previewRev = WifiAdNetworkService.computeRevenue(impressions, cpm);
  const totalRevenue = campaigns.reduce((sum, c) => sum + c.revenueBookedInr, 0);
  const totalDelivered = campaigns.reduce((sum, c) => sum + c.impressionsDelivered, 0);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const entry: WifiAdCampaign = {
      campaignId: `AD-CAP-2026-0${campaigns.length + 1}`,
      sponsorBrand: sponsor,
      placement,
      corridorTarget: corridor,
      impressionsBooked: Number(impressions),
      impressionsDelivered: 0,
      cpmRateInr: Number(cpm),
      revenueBookedInr: previewRev,
      clicksRecorded: 0,
      status: 'ACTIVE_LIVE',
      endDate: '2026-10-31',
    };
    setCampaigns([entry, ...campaigns]);
    setShowForm(false);
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-5 text-ivory-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Wifi className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold">Onboard Wi-Fi Captive Portal Ad Network &amp; Sponsorships</h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">CPM billing, passenger CTR telemetry &amp; corridor-targeted infotainment ads</p>
        </div>
        <button type="button" onClick={() => setShowForm((v) => !v)} className="px-3 py-1.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-xs font-bold flex items-center gap-1">
          <Plus className="w-3.5 h-3.5" /> {showForm ? 'Close Form' : 'Launch Campaign'}
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3 font-mono text-xs">
        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800"><span className="text-[10px] text-charcoal-400 block">Active Campaigns</span><strong className="text-lg">{campaigns.length}</strong></div>
        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800"><span className="text-[10px] text-charcoal-400 block">Delivered Impressions</span><strong className="text-lg text-gold-400">{totalDelivered.toLocaleString()}</strong></div>
        <div className="p-3.5 rounded-xl bg-charcoal-950 border border-charcoal-800"><span className="text-[10px] text-charcoal-400 block">Booked Ad Revenue</span><strong className="text-lg text-emerald-400">₹{totalRevenue.toLocaleString()}</strong></div>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs">
          <input value={sponsor} onChange={(e) => setSponsor(e.target.value)} required placeholder="Sponsor Brand" className="bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-2 text-ivory-100" />
          <select value={placement} onChange={(e) => setPlacement(e.target.value as AdPlacementSlot)} className="bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-2 text-ivory-100">
            <option value="CAPTIVE_LOGIN_BANNER">Captive Login Banner</option>
            <option value="PRE_ROLL_VIDEO_15S">15s Pre-Roll Video</option>
            <option value="SEAT_BACK_SCREEN_CAROUSEL">Seat-Back Carousel</option>
          </select>
          <input value={corridor} onChange={(e) => setCorridor(e.target.value)} required placeholder="Corridor" className="bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-2 text-ivory-100" />
          <input type="number" value={impressions} onChange={(e) => setImpressions(Number(e.target.value))} placeholder="Impressions" className="bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-2 text-ivory-100" />
          <input type="number" value={cpm} onChange={(e) => setCpm(Number(e.target.value))} placeholder="CPM (INR)" className="bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-2 text-gold-400" />
          <button type="submit" className="bg-emerald-800 hover:bg-emerald-700 rounded-lg px-3 py-2 font-bold">Book (₹{previewRev.toLocaleString()})</button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        {campaigns.map((c) => {
          const ctr = WifiAdNetworkService.computeCtrPercent(c.clicksRecorded, c.impressionsDelivered);
          const fillPct = c.impressionsBooked > 0 ? Math.min(100, Math.round((c.impressionsDelivered / c.impressionsBooked) * 100)) : 0;
          return (
            <div key={c.campaignId} className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-2.5">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-gold-400 font-bold">{c.campaignId}</span>
                  <h4 className="text-sm font-bold text-ivory-100">{c.sponsorBrand}</h4>
                  <div className="text-[10px] text-charcoal-400">{c.corridorTarget} &bull; {c.placement.replace(/_/g, ' ')}</div>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 text-[9px] font-bold inline-flex items-center gap-1"><Radio className="w-2.5 h-2.5" /> {c.status}</span>
              </div>
              <div className="h-2 bg-charcoal-800 rounded-full overflow-hidden"><div className="h-full bg-gold-500" style={{ width: `${fillPct}%` }} /></div>
              <div className="flex justify-between text-[11px] text-charcoal-300">
                <span>Fill: {fillPct}% ({c.impressionsDelivered.toLocaleString()}/{c.impressionsBooked.toLocaleString()})</span>
                <span>CTR: <strong className="text-emerald-400">{ctr}%</strong></span>
                <strong className="text-gold-400">₹{c.revenueBookedInr.toLocaleString()}</strong>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
