import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { SupportCategory, SupportTicket } from '../../types';
import { 
  X, 
  HelpCircle, 
  Send, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  MessageSquare,
  ShieldCheck,
  Tag,
  Plus
} from 'lucide-react';

interface SupportHelpdeskModalProps {
  onClose: () => void;
  defaultPnr?: string;
}

export const SupportHelpdeskModal: React.FC<SupportHelpdeskModalProps> = ({ 
  onClose,
  defaultPnr
}) => {
  const { supportTickets, currentUser, store } = useStore();

  const [activeTab, setActiveTab] = useState<'my_tickets' | 'create_ticket'>('my_tickets');
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);

  // New ticket state
  const [category, setCategory] = useState<SupportCategory>('delay_compensation');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high' | 'urgent'>('medium');
  const [bookingPnr, setBookingPnr] = useState(defaultPnr || '');
  const [subject, setSubject] = useState('');
  const [initialMessage, setInitialMessage] = useState('');
  const [ticketCreatedSuccess, setTicketCreatedSuccess] = useState(false);

  // Thread reply message
  const [replyMessage, setReplyMessage] = useState('');

  const myTickets = supportTickets.filter((t) => !currentUser || t.customerId === currentUser.id);

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !initialMessage.trim() || !currentUser) return;

    const newTicket = store.createSupportTicket(
      {
        customerId: currentUser.id,
        customerName: currentUser.name,
        customerPhone: currentUser.phone,
        customerEmail: currentUser.email,
        bookingPnr: bookingPnr.trim() || undefined,
        category,
        priority,
        subject: subject.trim(),
        slaDeadline: new Date(Date.now() + 24 * 3600 * 1000).toISOString(),
      },
      initialMessage.trim()
    );

    setSubject('');
    setInitialMessage('');
    setTicketCreatedSuccess(true);
    setTimeout(() => {
      setTicketCreatedSuccess(false);
      setSelectedTicket(newTicket);
      setActiveTab('my_tickets');
    }, 1000);
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicket || !replyMessage.trim() || !currentUser) return;

    store.addSupportTicketMessage(
      selectedTicket.id,
      replyMessage.trim(),
      'customer',
      currentUser.name
    );

    setReplyMessage('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-charcoal-900 border border-charcoal-750 rounded-2xl shadow-2xl text-ivory-100 overflow-hidden animate-in fade-in-50 duration-150">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-charcoal-800 bg-charcoal-950/60">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-burgundy-950 border border-burgundy-700 flex items-center justify-center text-gold-400 shadow-md">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-ivory-100 flex items-center space-x-2">
                <span>Passenger Grievance Desk & Assistance</span>
              </h2>
              <p className="text-xs text-charcoal-400 font-mono">
                Official grievance tracking with 24-hour resolution SLA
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

        {/* Tab Controls */}
        <div className="flex items-center space-x-2 px-6 pt-3 border-b border-charcoal-800 bg-charcoal-950/40 text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setActiveTab('my_tickets');
              setSelectedTicket(null);
            }}
            className={`pb-2.5 px-3 border-b-2 transition ${
              activeTab === 'my_tickets' && !selectedTicket
                ? 'border-gold-400 text-gold-400'
                : 'border-transparent text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            My Support Requests ({myTickets.length})
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('create_ticket');
              setSelectedTicket(null);
            }}
            className={`pb-2.5 px-3 border-b-2 transition flex items-center space-x-1.5 ${
              activeTab === 'create_ticket'
                ? 'border-gold-400 text-gold-400'
                : 'border-transparent text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Raise New Ticket</span>
          </button>

          {selectedTicket && (
            <span className="pb-2.5 px-3 border-b-2 border-burgundy-500 text-burgundy-300">
              Ticket #{selectedTicket.ticketNumber}
            </span>
          )}
        </div>

        {/* Modal Content */}
        <div className="p-6 max-h-[75vh] overflow-y-auto">
          
          {/* VIEW 1: Raise New Ticket */}
          {activeTab === 'create_ticket' && (
            <form onSubmit={handleCreateTicket} className="space-y-4">
              {ticketCreatedSuccess && (
                <div className="p-3 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Your grievance ticket has been registered with priority SLA dispatch!</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Grievance Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                  >
                    <option value="delay_compensation">Trip Delay & Compensation</option>
                    <option value="baggage_loss_damage">Baggage Loss / Damage</option>
                    <option value="ac_heating_failure">AC / Comfort Failure</option>
                    <option value="staff_misbehavior">Crew / Driver Behavior</option>
                    <option value="cleanliness_hygiene">Cleanliness & Linens</option>
                    <option value="refund_discrepancy">Cancellation Refund Query</option>
                    <option value="general_inquiry">General Transport Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Urgency / Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                  >
                    <option value="low">Low (General Query)</option>
                    <option value="medium">Medium (Standard Request)</option>
                    <option value="high">High (Delay / Refund Impact)</option>
                    <option value="urgent">Urgent (Active Journey Distress)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Booking PNR (Optional)</label>
                  <input
                    type="text"
                    value={bookingPnr}
                    onChange={(e) => setBookingPnr(e.target.value)}
                    placeholder="e.g. PNR-842190"
                    className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Subject Summary</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                  placeholder="e.g. Delay compensation query for Panthangi Toll Plaza"
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Detailed Description of Incident</label>
                <textarea
                  rows={4}
                  value={initialMessage}
                  onChange={(e) => setInitialMessage(e.target.value)}
                  required
                  placeholder="Please describe what happened, including approximate time, bus registration number, and stop location..."
                  className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl p-3 text-xs text-ivory-100 focus:outline-none focus:border-gold-500 leading-relaxed"
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('my_tickets')}
                  className="px-4 py-2 rounded-xl border border-charcoal-700 text-charcoal-300 text-xs hover:text-ivory-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-md flex items-center space-x-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Grievance Ticket</span>
                </button>
              </div>
            </form>
          )}

          {/* VIEW 2: My Tickets List */}
          {activeTab === 'my_tickets' && !selectedTicket && (
            <div className="space-y-3">
              {myTickets.length === 0 ? (
                <div className="p-8 text-center rounded-xl bg-charcoal-950 border border-charcoal-800 text-xs text-charcoal-400 space-y-2">
                  <p>You have no active support or grievance tickets.</p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('create_ticket')}
                    className="px-4 py-2 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs"
                  >
                    Raise a New Ticket
                  </button>
                </div>
              ) : (
                myTickets.map((t) => (
                  <div
                    key={t.id}
                    onClick={() => setSelectedTicket(t)}
                    className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 hover:border-charcoal-700 cursor-pointer transition space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-bold text-gold-400 font-mono">{t.ticketNumber}</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          t.status === 'resolved'
                            ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                            : t.status === 'under_investigation'
                            ? 'bg-amber-950 text-amber-400 border border-amber-800'
                            : 'bg-charcoal-800 text-charcoal-300'
                        }`}>
                          {t.status.replace('_', ' ')}
                        </span>
                        <span className="text-[10px] text-charcoal-400 font-mono">
                          Priority: <strong className="text-ivory-200 uppercase">{t.priority}</strong>
                        </span>
                      </div>

                      <span className="text-[10px] text-charcoal-500 font-mono">
                        {new Date(t.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </span>
                    </div>

                    <h4 className="text-xs font-bold text-ivory-100">{t.subject}</h4>
                    
                    {t.resolutionSummary && (
                      <div className="p-2.5 rounded-lg bg-charcoal-900/90 border border-emerald-900/60 text-[11px] text-emerald-300">
                        <strong>Official Resolution:</strong> {t.resolutionSummary}
                      </div>
                    )}

                    <div className="flex items-center justify-between text-[11px] text-charcoal-400 pt-1 border-t border-charcoal-850">
                      <span>Assigned: {t.assignedAgentName || 'Customer Operations Team'}</span>
                      <span className="text-gold-400 font-semibold">{t.messages.length} message(s) &bull; View Thread →</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* VIEW 3: Conversation Thread for Selected Ticket */}
          {selectedTicket && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
                <div>
                  <div className="text-xs font-mono text-gold-400 font-bold">{selectedTicket.ticketNumber}</div>
                  <h3 className="text-sm font-bold text-ivory-100">{selectedTicket.subject}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedTicket(null)}
                  className="px-3 py-1 rounded-lg bg-charcoal-800 text-ivory-100 text-xs font-semibold hover:bg-charcoal-700"
                >
                  ← Back to List
                </button>
              </div>

              {/* Message Thread */}
              <div className="space-y-3 p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 max-h-[40vh] overflow-y-auto">
                {selectedTicket.messages.map((msg) => {
                  const isUser = msg.senderRole === 'customer';
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                    >
                      <div className="text-[10px] text-charcoal-400 font-mono mb-1">
                        {msg.senderName} ({msg.senderRole}) &bull;{' '}
                        {new Date(msg.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                      </div>
                      <div
                        className={`p-3 rounded-2xl max-w-md text-xs leading-relaxed ${
                          isUser
                            ? 'bg-burgundy-950 text-ivory-100 border border-burgundy-800 rounded-tr-xs'
                            : 'bg-charcoal-850 text-ivory-100 border border-charcoal-700 rounded-tl-xs'
                        }`}
                      >
                        {msg.message}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Reply Box */}
              <form onSubmit={handleSendReply} className="flex items-center space-x-2">
                <input
                  type="text"
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  placeholder="Type your response to support staff..."
                  className="flex-1 bg-charcoal-950 border border-charcoal-700 rounded-xl px-3 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 font-bold text-xs shadow-md flex items-center space-x-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Reply</span>
                </button>
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
