import React, { useState } from 'react';
import {
  ScrapMaterialLot,
  CpcbRecyclerBuyer,
  ScrapMaterialCategory,
  AuctionLotStatus,
} from '../../types/scrapAuction';
import {
  INITIAL_SCRAP_LOTS,
  INITIAL_CPCB_BUYERS,
  ScrapAuctionService,
} from '../../services/scrapAuctionService';
import {
  Recycle,
  ShieldCheck,
  Building,
  Plus,
  Search,
  CheckCircle2,
  DollarSign,
  FileText,
  Truck,
  Scale,
  Award,
} from 'lucide-react';

export const DepotScrapAuctionManager: React.FC = () => {
  const [lots, setLots] = useState<ScrapMaterialLot[]>(INITIAL_SCRAP_LOTS);
  const [buyers] = useState<CpcbRecyclerBuyer[]>(INITIAL_CPCB_BUYERS);
  const [activeTab, setActiveTab] = useState<'lots' | 'new_lot' | 'buyers'>('lots');
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [category, setCategory] = useState<ScrapMaterialCategory>('ALUMINUM_BODY_SHEETS_AND_CHASSIS');
  const [depot, setDepot] = useState<'HYDERABAD_CENTRAL_DEPOT' | 'VIJAYAWADA_DEPOT_2'>('HYDERABAD_CENTRAL_DEPOT');
  const [description, setDescription] = useState('Dismantled extruded aluminum side-panels and damaged luggage door flap sheets');
  const [units, setUnits] = useState(35);
  const [tonnes, setTonnes] = useState(1.8);
  const [createdLot, setCreatedLot] = useState<ScrapMaterialLot | null>(null);

  const reservePrice = ScrapAuctionService.calculateReservePrice(category, Number(tonnes));

  const handleCreateLot = (e: React.FormEvent) => {
    e.preventDefault();
    const lotNum = `LOT-HYD-2026-08${Math.floor(10 + Math.random() * 90)}`;

    const newLot: ScrapMaterialLot = {
      lotNumber: lotNum,
      depotLocation: depot,
      category,
      lotDescription: description,
      quantityUnits: Number(units),
      weightMetricTonnes: Number(tonnes),
      reservePriceInr: reservePrice,
      status: 'CATALOGED_IN_DEPOT_YARD',
      eAuctionDate: new Date().toISOString().substring(0, 10),
    };

    setLots([newLot, ...lots]);
    setCreatedLot(newLot);
  };

  const handleIssueGatePass = (lotNumber: string) => {
    const passNum = `SCRAP-GATE-PASS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setLots(
      lots.map((l) =>
        l.lotNumber === lotNumber
          ? {
              ...l,
              status: 'LIFTED_FROM_YARD_GATE_PASS_ISSUED',
              gateOutwardPassNumber: passNum,
            }
          : l
      )
    );
  };

  const filteredLots = lots.filter((l) => {
    const q = searchQuery.toLowerCase();
    return (
      l.lotNumber.toLowerCase().includes(q) ||
      l.lotDescription.toLowerCase().includes(q) ||
      l.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Recycle className="w-5 h-5 text-emerald-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Depot Scrap Salvage Auction, Battery Decommissioning & EPR Recycling ERP
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            CPCB Extended Producer Responsibility (EPR), spent LFP batteries, brake drums & MSTC e-auction bid clearance
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('lots'); setCreatedLot(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'lots'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Auction Lots ({lots.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_lot'); setCreatedLot(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_lot'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Catalog Scrap Lot</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('buyers'); setCreatedLot(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'buyers'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            CPCB Authorized Recyclers ({buyers.length})
          </button>
        </div>
      </div>

      {/* VIEW 1: Auction Lots Matrix */}
      {activeTab === 'lots' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Lot Number, Material Category, Description..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            {filteredLots.map((lot) => (
              <div
                key={lot.lotNumber}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-gold-400">{lot.lotNumber}</span>
                    <h4 className="text-sm font-bold text-ivory-100 mt-0.5">{lot.category.replace(/_/g, ' ')}</h4>
                    <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                      Depot: <strong className="text-ivory-200">{lot.depotLocation.replace(/_/g, ' ')}</strong>
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    lot.status === 'LIFTED_FROM_YARD_GATE_PASS_ISSUED'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : lot.status === 'AUCTION_KNOCKED_DOWN_AWARDED'
                      ? 'bg-blue-950 text-blue-400 border border-blue-800'
                      : 'bg-amber-950 text-amber-400 border border-amber-800'
                  }`}>
                    {lot.status.replace(/_/g, ' ')}
                  </span>
                </div>

                <p className="text-[11px] text-charcoal-300 font-sans bg-charcoal-900 p-2.5 rounded-lg border border-charcoal-850">
                  {lot.lotDescription}
                </p>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-[11px] space-y-1">
                  <div className="flex justify-between text-charcoal-400">
                    <span>Weighed Quantity:</span>
                    <strong className="text-ivory-100">{lot.quantityUnits} Units ({lot.weightMetricTonnes} MT)</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Reserve Base Price:</span>
                    <span className="text-ivory-200">₹{lot.reservePriceInr.toLocaleString()}</span>
                  </div>
                  {lot.highestBidInr && (
                    <div className="flex justify-between text-emerald-400 font-bold">
                      <span>Knocked Down Bid:</span>
                      <span>₹{lot.highestBidInr.toLocaleString()}</span>
                    </div>
                  )}
                  {lot.winningBidderName && (
                    <div className="flex justify-between text-charcoal-400">
                      <span>Awarded Recycler:</span>
                      <strong className="text-gold-400">{lot.winningBidderName}</strong>
                    </div>
                  )}
                  {lot.cpcbAuthorizedRecyclerRegNo && (
                    <div className="flex justify-between text-[10px] text-charcoal-400">
                      <span>CPCB EPR Reg:</span>
                      <span className="text-ivory-300">{lot.cpcbAuthorizedRecyclerRegNo}</span>
                    </div>
                  )}
                </div>

                {lot.status === 'AUCTION_KNOCKED_DOWN_AWARDED' && (
                  <div className="pt-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleIssueGatePass(lot.lotNumber)}
                      className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-1"
                    >
                      <Truck className="w-3.5 h-3.5" />
                      <span>Issue Outward Scrap Gate Pass</span>
                    </button>
                  </div>
                )}

                {lot.gateOutwardPassNumber && (
                  <div className="text-[10px] text-emerald-400 pt-1">
                    &bull; Gate Pass Issued: {lot.gateOutwardPassNumber} (Depot Yard Security Cleared)
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Catalog New Lot Form */}
      {activeTab === 'new_lot' && (
        <form onSubmit={handleCreateLot} className="space-y-6">
          {createdLot && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>SCRAP MATERIAL LOT CATALOGED: {createdLot.lotNumber}</span>
              </div>
              <p>
                Lot registered at {createdLot.depotLocation}. Total Weight: {createdLot.weightMetricTonnes} MT. Calculated Reserve Price: ₹{createdLot.reservePriceInr.toLocaleString()}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Salvage Material Categorization
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Depot Yard</label>
                <select
                  value={depot}
                  onChange={(e) => setDepot(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="HYDERABAD_CENTRAL_DEPOT">Hyderabad Central Heavy Maintenance Depot</option>
                  <option value="VIJAYAWADA_DEPOT_2">Vijayawada Regional Depot 2 (Autonagar)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Scrap Commodity Class</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                >
                  <option value="SPENT_LEAD_ACID_AND_LFP_BATTERIES">Spent Lead-Acid & LFP EV Batteries (₹95/kg)</option>
                  <option value="SCRAP_CAST_IRON_BRAKE_DRUMS">Scrap Cast-Iron Brake Drums & Rotors (₹38/kg)</option>
                  <option value="BALD_TYRE_CASINGS_CRUMB_RUBBER">Rejected Bald Tyre Casings / Crumb Rubber (₹14/kg)</option>
                  <option value="ALUMINUM_BODY_SHEETS_AND_CHASSIS">Aluminum Body Sheeting & Scrap Profiles (₹185/kg)</option>
                  <option value="DRAINED_WASTE_ENGINE_LUBE_OIL">Drained Waste Engine Oil & Lube Barrels (₹42/L)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Detailed Yard Lot Description</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 font-sans"
                />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Weight Metric & Reserve Valuation
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Quantity Count</label>
                  <input
                    type="number"
                    value={units}
                    onChange={(e) => setUnits(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Weight in Metric Tonnes (MT)</label>
                  <input
                    type="number"
                    step={0.1}
                    value={tonnes}
                    onChange={(e) => setTonnes(Number(e.target.value))}
                    required
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-emerald-400 font-bold"
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-2">
                <div className="flex justify-between text-charcoal-400">
                  <span>Gross Weight (KG):</span>
                  <strong className="text-ivory-100">{(tonnes * 1000).toLocaleString()} KG</strong>
                </div>

                <div className="pt-2 border-t border-charcoal-800 flex justify-between text-emerald-400 font-bold">
                  <span>Calculated Reserve Price:</span>
                  <span className="text-base">₹{reservePrice.toLocaleString()}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
              >
                <Recycle className="w-4 h-4 text-gold-400" />
                <span>Catalog Scrap Lot for MSTC e-Auction</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* VIEW 3: CPCB Authorized Recyclers */}
      {activeTab === 'buyers' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          {buyers.map((buyer) => (
            <div
              key={buyer.buyerId}
              className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
            >
              <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                <div>
                  <h4 className="text-sm font-bold text-ivory-100">{buyer.agencyName}</h4>
                  <div className="text-[10px] text-charcoal-400 font-sans mt-0.5">
                    CPCB Reg: <strong className="text-emerald-400">{buyer.cpcbRegistrationNumber}</strong>
                  </div>
                </div>

                <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-emerald-950 text-emerald-400 border border-emerald-800">
                  CPCB VERIFIED
                </span>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-[11px] space-y-1">
                <div className="text-charcoal-400">
                  <span>Registered Industrial Facility:</span>
                  <div className="text-ivory-100 font-sans mt-0.5">{buyer.registeredOffice}</div>
                </div>
                <div className="flex justify-between text-charcoal-400 pt-1">
                  <span>Pollution Board Consent Valid:</span>
                  <strong className="text-gold-400">{buyer.statePcbPollutionClearanceValidUntil}</strong>
                </div>
                <div className="flex justify-between text-charcoal-400">
                  <span>Contact Phone:</span>
                  <span className="text-ivory-200">{buyer.contactPersonPhone}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
