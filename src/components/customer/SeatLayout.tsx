import React from 'react';
import { Seat, DeckType } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import { Check, ShieldAlert, User, Sparkles } from 'lucide-react';

interface SeatLayoutProps {
  seats: Seat[];
  selectedSeatNumbers: string[];
  onToggleSeat: (seatNumber: string) => void;
  maxSelectable?: number;
}

export const SeatLayout: React.FC<SeatLayoutProps> = ({
  seats,
  selectedSeatNumbers,
  onToggleSeat,
  maxSelectable = 6,
}) => {
  const isSleeper = seats.some((s) => s.category.includes('sleeper'));

  const lowerDeckSeats = seats.filter((s) => s.deck === 'lower');
  const upperDeckSeats = seats.filter((s) => s.deck === 'upper');

  const renderSeatIcon = (seat: Seat) => {
    const isSelected = selectedSeatNumbers.includes(seat.seatNumber);
    const isBooked = seat.state === 'booked';
    const isReserved = seat.state === 'reserved';
    const isBlocked = seat.state === 'blocked';
    const isAvailable = seat.state === 'available';

    let bgClass = 'bg-charcoal-800 border-charcoal-700 text-ivory-200 hover:border-forest-600 cursor-pointer';
    if (isSelected) {
      bgClass = 'bg-gold-500 text-charcoal-950 border-gold-400 font-bold shadow-md ring-2 ring-gold-400 cursor-pointer';
    } else if (isBooked) {
      bgClass = 'bg-charcoal-850 border-charcoal-800 text-charcoal-600 cursor-not-allowed opacity-60';
    } else if (isReserved) {
      bgClass = 'bg-rose-950/40 border-rose-700/60 text-rose-300 hover:border-rose-500 cursor-pointer';
    } else if (isBlocked) {
      bgClass = 'bg-burgundy-950 border-burgundy-800 text-burgundy-500 cursor-not-allowed opacity-40';
    }

    const isBerth = seat.category.includes('sleeper');

    return (
      <button
        key={seat.seatNumber}
        type="button"
        disabled={isBooked || isBlocked}
        onClick={() => onToggleSeat(seat.seatNumber)}
        className={`relative flex flex-col items-center justify-center rounded-md border text-xs transition duration-150 group ${bgClass} ${
          isBerth ? 'w-16 h-24 p-1' : 'w-10 h-10 p-0.5'
        }`}
        title={`Seat ${seat.seatNumber} - ${formatCurrency(seat.fare)} (${seat.state})`}
      >
        {/* Pillow / Headrest indicator for berths */}
        {isBerth && (
          <div className="w-8 h-2 rounded-full bg-charcoal-700/60 mb-1 border border-charcoal-600/40" />
        )}

        <span className="font-mono text-[11px] font-bold tracking-tight">
          {seat.seatNumber}
        </span>

        <span className="text-[9px] opacity-80 mt-0.5">
          ₹{seat.fare}
        </span>

        {seat.reservedFor === 'ladies' && !isSelected && (
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500" title="Reserved for Ladies" />
        )}

        {isSelected && (
          <div className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-charcoal-900 text-gold-400 flex items-center justify-center text-[9px]">
            <Check className="w-2.5 h-2.5 stroke-[3]" />
          </div>
        )}
      </button>
    );
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-xl p-4 sm:p-5 text-ivory-100 shadow-xl space-y-4">
      {/* Header with legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-charcoal-800 pb-3">
        <div>
          <h3 className="text-sm font-bold text-ivory-100">
            Interactive Visual Seat Layout
          </h3>
          <p className="text-xs text-charcoal-400">
            Click seats to select (Max {maxSelectable} passengers)
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-3 text-[11px]">
          <div className="flex items-center space-x-1.5">
            <div className="w-3.5 h-3.5 rounded border border-charcoal-600 bg-charcoal-800" />
            <span className="text-charcoal-300">Available</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <div className="w-3.5 h-3.5 rounded border border-gold-400 bg-gold-500" />
            <span className="text-gold-300 font-semibold">Selected</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <div className="w-3.5 h-3.5 rounded border border-charcoal-800 bg-charcoal-850 opacity-60" />
            <span className="text-charcoal-500">Booked</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <div className="w-3.5 h-3.5 rounded border border-rose-700 bg-rose-950" />
            <span className="text-rose-300">Ladies / Reserved</span>
          </div>
        </div>
      </div>

      {/* Driver Cabin Indicator */}
      <div className="flex justify-end pr-2 pb-1">
        <div className="px-3 py-1 rounded bg-charcoal-950 border border-charcoal-800 text-[10px] text-charcoal-400 uppercase font-mono flex items-center space-x-1.5">
          <div className="w-2.5 h-2.5 rounded-full border border-charcoal-500 flex items-center justify-center text-[7px]">✇</div>
          <span>Driver Cabin &bull; Front of Bus</span>
        </div>
      </div>

      {/* Decks Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Lower Deck */}
        <div className="bg-charcoal-950/80 border border-charcoal-800 rounded-lg p-3 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-charcoal-400 uppercase tracking-wider font-mono border-b border-charcoal-800/80 pb-1.5">
            <span>{isSleeper ? 'Lower Deck Berths' : 'Main Seating Deck'}</span>
            <span className="text-gold-400 text-[10px]">
              {lowerDeckSeats.filter((s) => s.state === 'available').length} Available
            </span>
          </div>

          <div className="flex justify-between items-start gap-3 overflow-x-auto py-2">
            {/* Left Column (Single berths or 2 seats) */}
            <div className="grid grid-cols-1 gap-2.5">
              {lowerDeckSeats.slice(0, Math.ceil(lowerDeckSeats.length / 3)).map(renderSeatIcon)}
            </div>

            {/* Central Gangway / Aisle */}
            <div className="flex flex-col items-center justify-center text-[10px] text-charcoal-600 font-mono py-8 px-1 border-x border-dashed border-charcoal-800 self-stretch">
              <span className="[writing-mode:vertical-lr] tracking-widest uppercase">
                AISLE / GANGWAY
              </span>
            </div>

            {/* Right Column (Double berths or 2 seats) */}
            <div className="grid grid-cols-2 gap-2.5">
              {lowerDeckSeats.slice(Math.ceil(lowerDeckSeats.length / 3)).map(renderSeatIcon)}
            </div>
          </div>
        </div>

        {/* Upper Deck (if sleeper) */}
        {isSleeper && upperDeckSeats.length > 0 && (
          <div className="bg-charcoal-950/80 border border-charcoal-800 rounded-lg p-3 space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-charcoal-400 uppercase tracking-wider font-mono border-b border-charcoal-800/80 pb-1.5">
              <span>Upper Deck Berths</span>
              <span className="text-gold-400 text-[10px]">
                {upperDeckSeats.filter((s) => s.state === 'available').length} Available
              </span>
            </div>

            <div className="flex justify-between items-start gap-3 overflow-x-auto py-2">
              {/* Left Column Single */}
              <div className="grid grid-cols-1 gap-2.5">
                {upperDeckSeats.slice(0, Math.ceil(upperDeckSeats.length / 3)).map(renderSeatIcon)}
              </div>

              {/* Central Gangway */}
              <div className="flex flex-col items-center justify-center text-[10px] text-charcoal-600 font-mono py-8 px-1 border-x border-dashed border-charcoal-800 self-stretch">
                <span className="[writing-mode:vertical-lr] tracking-widest uppercase">
                  AISLE / GANGWAY
                </span>
              </div>

              {/* Right Column Double */}
              <div className="grid grid-cols-2 gap-2.5">
                {upperDeckSeats.slice(Math.ceil(upperDeckSeats.length / 3)).map(renderSeatIcon)}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Selection Summary Footer */}
      <div className="pt-2 border-t border-charcoal-800 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div>
          <span className="text-charcoal-400">Selected Seats: </span>
          {selectedSeatNumbers.length > 0 ? (
            <span className="font-mono font-bold text-gold-400 text-sm">
              {selectedSeatNumbers.join(', ')}
            </span>
          ) : (
            <span className="text-charcoal-500 italic">None selected yet</span>
          )}
        </div>

        <div className="text-right">
          <span className="text-charcoal-400 text-xs">Seat Base Fare: </span>
          <span className="font-bold text-ivory-100 text-sm">
            {formatCurrency(
              seats
                .filter((s) => selectedSeatNumbers.includes(s.seatNumber))
                .reduce((acc, s) => acc + s.fare, 0)
            )}
          </span>
        </div>
      </div>
    </div>
  );
};
