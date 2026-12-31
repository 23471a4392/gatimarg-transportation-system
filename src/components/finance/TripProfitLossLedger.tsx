import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { TripProfitLoss } from '../../types';
import { 
  DollarSign, 
  TrendingUp, 
  Fuel, 
  CreditCard, 
  Users, 
  FileText,
  Percent,
  Download
} from 'lucide-react';

export const TripProfitLossLedger: React.FC = () => {
  const { tripPnLRecords } = useStore();
  const [selectedRecord, setSelectedRecord] = useState<TripProfitLoss>(tripPnLRecords[0]);

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-5 text-ivory-100">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <h2 className="text-base font-bold text-ivory-100 flex items-center space-x-2">
            <DollarSign className="w-5 h-5 text-gold-400" />
            <span>Trip-by-Trip Financial Auditing & Contribution Margin Ledger</span>
          </h2>
          <p className="text-xs text-charcoal-400 font-mono">
            Direct trip profitability accounting: Gross Fare Sales vs HSD Diesel, FASTag Tolls, Crew Bata & Operating Taxes
          </p>
        </div>

        <div className="px-3 py-1.5 rounded-xl bg-charcoal-950 border border-charcoal-700 text-xs font-mono text-emerald-400 font-bold">
          Average Trip Margin: +74.4%
        </div>
      </div>

      {/* Primary Selected Trip P&L Card */}
      {selectedRecord && (
        <div className="p-5 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-charcoal-800 pb-3">
            <div>
              <span className="text-xs font-mono text-gold-400 font-bold">{selectedRecord.tripCode}</span>
              <h3 className="text-sm font-bold text-ivory-100">{selectedRecord.routeName}</h3>
              <div className="text-[10px] text-charcoal-400 font-mono">
                Bus: {selectedRecord.busNumber} &bull; Travel Date: {selectedRecord.travelDate}
              </div>
            </div>

            <div className="text-left sm:text-right font-mono">
              <div className="text-lg font-black text-emerald-400">
                +₹{selectedRecord.netTripProfitMarginInr.toLocaleString('en-IN')}
              </div>
              <div className="text-[10px] text-emerald-300">
                Net Profit ({selectedRecord.netTripProfitMarginPercent}% Margin)
              </div>
            </div>
          </div>

          {/* Revenue vs Expense Comparison Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Revenue Column */}
            <div className="p-3.5 rounded-lg bg-charcoal-900 border border-charcoal-800 space-y-2 text-xs font-mono">
              <div className="font-bold text-gold-400 uppercase text-[10px]">Trip Revenue Stream</div>
              <div className="flex justify-between text-charcoal-300">
                <span>Total Seats / Sold:</span>
                <span className="text-ivory-100">{selectedRecord.seatsSold} / {selectedRecord.totalSeats} ({selectedRecord.occupancyPercentage}%)</span>
              </div>
              <div className="flex justify-between text-charcoal-300">
                <span>Gross Passenger Fare:</span>
                <span className="text-ivory-100">₹{selectedRecord.grossTicketSales.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-charcoal-400">
                <span>Less: Statutory 5% GST:</span>
                <span>-₹{selectedRecord.gstCollected.toLocaleString('en-IN')}</span>
              </div>
              <div className="pt-2 border-t border-charcoal-800 flex justify-between font-bold text-ivory-100">
                <span>Net Operating Revenue:</span>
                <span className="text-gold-400">₹{selectedRecord.netRevenueAfterGst.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Expenses Column */}
            <div className="p-3.5 rounded-lg bg-charcoal-900 border border-charcoal-800 space-y-2 text-xs font-mono">
              <div className="font-bold text-burgundy-400 uppercase text-[10px]">Operating Cost Deductions</div>
              <div className="flex justify-between text-charcoal-300">
                <span className="flex items-center space-x-1">
                  <Fuel className="w-3 h-3 text-gold-400" />
                  <span>HSD Diesel Fuel:</span>
                </span>
                <span className="text-ivory-100">₹{selectedRecord.fuelCostTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-charcoal-300">
                <span className="flex items-center space-x-1">
                  <CreditCard className="w-3 h-3 text-gold-400" />
                  <span>FASTag Highway Tolls:</span>
                </span>
                <span className="text-ivory-100">₹{selectedRecord.tollCostTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-charcoal-300">
                <span className="flex items-center space-x-1">
                  <Users className="w-3 h-3 text-gold-400" />
                  <span>Crew Duty Bata (Driver + Conductor):</span>
                </span>
                <span className="text-ivory-100">₹{selectedRecord.crewCostTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="pt-2 border-t border-charcoal-800 flex justify-between font-bold text-ivory-100">
                <span>Total Trip Variable Cost:</span>
                <span className="text-burgundy-300">₹{selectedRecord.totalOperatingExpenses.toLocaleString('en-IN')}</span>
              </div>
            </div>

          </div>

          {/* Unit Economics RASK vs CASK */}
          <div className="p-3 rounded-lg bg-charcoal-900/60 border border-charcoal-800/80 flex flex-wrap items-center justify-between text-xs font-mono gap-2">
            <div>RASK (Rev / Available Seat Km): <strong className="text-gold-400">₹{selectedRecord.revenuePerSeatKm}</strong></div>
            <div>CASK (Cost / Available Seat Km): <strong className="text-charcoal-300">₹{selectedRecord.costPerSeatKm}</strong></div>
            <div>Net Spread: <strong className="text-emerald-400">+₹{(selectedRecord.revenuePerSeatKm - selectedRecord.costPerSeatKm).toFixed(2)} / seat-km</strong></div>
          </div>
        </div>
      )}
    </div>
  );
};
