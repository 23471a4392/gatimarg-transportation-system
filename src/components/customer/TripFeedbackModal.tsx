import React, { useState } from 'react';
import { Booking } from '../../types';
import { useStore } from '../../hooks/useStore';
import { Star, X, CheckCircle2, MessageSquare, AlertTriangle, Send } from 'lucide-react';

interface TripFeedbackModalProps {
  booking: Booking;
  onClose: () => void;
  onSubmitted: () => void;
}

export const TripFeedbackModal: React.FC<TripFeedbackModalProps> = ({
  booking,
  onClose,
  onSubmitted,
}) => {
  const { store } = useStore();

  const [overallRating, setOverallRating] = useState(5);
  const [driverRating, setDriverRating] = useState(5);
  const [conductorRating, setConductorRating] = useState(5);
  const [cleanlinessRating, setCleanlinessRating] = useState(5);
  const [comfortRating, setComfortRating] = useState(5);
  const [punctualityRating, setPunctualityRating] = useState(5);
  const [staffBehaviourRating, setStaffBehaviourRating] = useState(5);
  const [comments, setComments] = useState('');
  const [isComplaint, setIsComplaint] = useState(false);
  const [complaintCategory, setComplaintCategory] = useState<
    'delay' | 'behaviour' | 'cleanliness' | 'bus_condition' | 'overcharge' | 'other'
  >('delay');
  const [submitted, setSubmitted] = useState(false);

  const renderStarInput = (label: string, value: number, onChange: (val: number) => void) => (
    <div className="flex items-center justify-between py-1.5 border-b border-charcoal-800 text-xs">
      <span className="text-charcoal-300 font-medium">{label}</span>
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            className="p-1 hover:scale-110 transition"
          >
            <Star
              className={`w-4 h-4 ${
                star <= value
                  ? 'text-gold-400 fill-gold-400'
                  : 'text-charcoal-600'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    store.submitCustomerFeedback({
      bookingId: booking.id,
      pnr: booking.pnr,
      tripId: booking.tripId,
      customerId: booking.customerId,
      customerName: booking.customerName,
      busNumber: booking.busNumber,
      routeName: booking.routeName,
      overallRating,
      driverRating,
      conductorRating,
      cleanlinessRating,
      comfortRating,
      punctualityRating,
      staffBehaviourRating,
      comments: comments.trim() || 'Service was pleasant.',
      isComplaint,
      complaintCategory: isComplaint ? complaintCategory : undefined,
    });
    setSubmitted(true);
    setTimeout(() => {
      onSubmitted();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-charcoal-900 border border-charcoal-800 rounded-2xl shadow-2xl text-ivory-100 overflow-hidden animate-in fade-in-50 zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="bg-charcoal-950 px-6 py-4 border-b border-charcoal-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MessageSquare className="w-5 h-5 text-gold-400" />
            <div>
              <h3 className="text-sm font-bold text-ivory-100">
                Rate Your Trip Experience
              </h3>
              <p className="text-[11px] text-charcoal-400">
                Bus {booking.busNumber} &bull; {booking.routeName} ({booking.pnr})
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-charcoal-400 hover:text-ivory-100 hover:bg-charcoal-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {submitted ? (
          <div className="p-10 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h4 className="text-base font-bold text-ivory-100">Feedback Submitted</h4>
            <p className="text-xs text-charcoal-400">
              Thank you! Your feedback helps us maintain India's top safety and punctuality standards.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
            <div className="space-y-1">
              {renderStarInput('Overall Journey Experience', overallRating, setOverallRating)}
              {renderStarInput('Commercial Driver Punctuality & Driving', driverRating, setDriverRating)}
              {renderStarInput('Conductor Courtesy & Assistance', conductorRating, setConductorRating)}
              {renderStarInput('Bus Cleanliness & Sanitation', cleanlinessRating, setCleanlinessRating)}
              {renderStarInput('Seating & AC Comfort', comfortRating, setComfortRating)}
              {renderStarInput('Schedule Punctuality', punctualityRating, setPunctualityRating)}
              {renderStarInput('Staff Behaviour', staffBehaviourRating, setStaffBehaviourRating)}
            </div>

            {/* Comments */}
            <div>
              <label className="block text-xs font-semibold text-charcoal-300 mb-1">
                Share your comments or review:
              </label>
              <textarea
                rows={3}
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Mention highlights, seat comfort, cleanliness, or suggestions..."
                className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg p-2.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
              />
            </div>

            {/* Complaint Checkbox */}
            <div className="bg-charcoal-950 border border-charcoal-800 rounded-xl p-3.5 space-y-2.5">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isComplaint}
                  onChange={(e) => setIsComplaint(e.target.checked)}
                  className="rounded bg-charcoal-800 border-charcoal-700 text-burgundy-600 focus:ring-burgundy-500"
                />
                <span className="font-semibold text-burgundy-400 text-xs flex items-center space-x-1">
                  <AlertTriangle className="w-3.5 h-3.5 text-burgundy-500" />
                  <span>Flag as Formal Operational Grievance / Complaint</span>
                </span>
              </label>

              {isComplaint && (
                <div className="pt-2 border-t border-charcoal-800 space-y-2">
                  <label className="block text-[11px] text-charcoal-400">
                    Primary Grievance Category:
                  </label>
                  <select
                    value={complaintCategory}
                    onChange={(e) => setComplaintCategory(e.target.value as any)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                  >
                    <option value="delay">Unannounced Trip Delay</option>
                    <option value="behaviour">Staff Behaviour / Unruly Conductor</option>
                    <option value="cleanliness">Inadequate Cleanliness / Dirty Blankets</option>
                    <option value="bus_condition">AC Not Working / Vehicle Breakdown</option>
                    <option value="overcharge">Overcharge / Unofficial Collection</option>
                    <option value="other">Other Operational Grievance</option>
                  </select>
                </div>
              )}
            </div>

            <div className="pt-2 flex items-center justify-end space-x-3 border-t border-charcoal-800">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-charcoal-700 text-charcoal-300 text-xs font-semibold hover:bg-charcoal-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md flex items-center space-x-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Feedback to Operations</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
