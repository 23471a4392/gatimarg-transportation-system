import React from 'react';
import { Booking } from '../../types';
import { GSTInvoiceService } from '../../services/invoiceService';
import { 
  X, 
  Printer, 
  Download, 
  FileText, 
  ShieldCheck, 
  QrCode,
  Building2,
  Receipt
} from 'lucide-react';

interface TaxInvoiceModalProps {
  booking: Booking;
  onClose: () => void;
}

export const TaxInvoiceModal: React.FC<TaxInvoiceModalProps> = ({ booking, onClose }) => {
  const invoice = GSTInvoiceService.generateInvoiceForBooking(booking);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-charcoal-900 border border-charcoal-750 rounded-2xl shadow-2xl text-ivory-100 overflow-hidden animate-in fade-in-50 duration-150">
        
        {/* Top Action Bar (hidden when printing) */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-charcoal-800 bg-charcoal-950/60 print:hidden">
          <div className="flex items-center space-x-2">
            <Receipt className="w-5 h-5 text-gold-400" />
            <h2 className="text-sm font-bold text-ivory-100">
              Tax Invoice — SAC 9964 Passenger Transport
            </h2>
          </div>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 text-xs font-bold transition flex items-center space-x-1.5 shadow-sm"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Invoice</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 text-ivory-100 text-xs font-semibold border border-charcoal-700 transition flex items-center space-x-1.5"
            >
              <Download className="w-3.5 h-3.5 text-gold-400" />
              <span>Download PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-charcoal-400 hover:text-ivory-100 hover:bg-charcoal-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Tax Invoice Container */}
        <div id="printable-invoice" className="p-8 space-y-6 bg-white text-gray-900 font-sans text-xs">
          
          {/* Header & Logo */}
          <div className="flex justify-between items-start border-b-2 border-gray-900 pb-4">
            <div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-red-950 rounded flex items-center justify-center text-amber-400 font-black text-sm">
                  GM
                </div>
                <h1 className="text-xl font-black tracking-tight text-gray-950">GATIMARG TRANSWAYS</h1>
              </div>
              <p className="text-[11px] text-gray-600 mt-1 max-w-sm">
                {invoice.supplierAddress}
              </p>
              <div className="font-mono text-[11px] font-bold text-gray-800 mt-1">
                GSTIN: <span className="text-gray-950">{invoice.supplierGstin}</span> &bull; State Code: 36
              </div>
            </div>

            <div className="text-right font-mono space-y-1">
              <span className="px-2.5 py-1 rounded bg-gray-100 border border-gray-300 text-[10px] font-bold uppercase tracking-wider">
                TAX INVOICE
              </span>
              <div className="font-bold text-gray-950 text-sm mt-1">{invoice.invoiceNumber}</div>
              <div className="text-gray-600">Date: {invoice.invoiceDate}</div>
              <div className="text-gray-600">SAC Code: <strong>9964</strong></div>
            </div>
          </div>

          {/* Customer & Journey Details */}
          <div className="grid grid-cols-2 gap-4 p-4 rounded-lg bg-gray-50 border border-gray-200">
            <div>
              <div className="text-[10px] font-mono uppercase text-gray-500 font-bold">Billed To (Customer):</div>
              <div className="font-bold text-sm text-gray-900 mt-0.5">{invoice.customerName}</div>
              <div className="text-gray-600 font-mono text-[11px]">{booking.customerPhone}</div>
              <div className="text-gray-600 font-mono text-[11px]">{booking.passengers[0]?.email || 'N/A'}</div>
              <div className="text-gray-600 text-[11px] mt-1">Place of Supply: <strong>{invoice.placeOfSupplyState}</strong></div>
            </div>

            <div className="font-mono text-[11px] space-y-1">
              <div className="text-[10px] uppercase text-gray-500 font-bold font-sans">Reservation Details:</div>
              <div>PNR Reference: <strong className="text-gray-950">{booking.pnr}</strong></div>
              <div>Route: <span className="font-sans font-semibold text-gray-900">{booking.routeName}</span></div>
              <div>Travel Date: <span className="font-bold">{booking.travelDate}</span> ({booking.departureTime})</div>
              <div>Bus Assigned: <span className="font-bold">{booking.busNumber}</span></div>
              <div>Reserved Seats: <span className="font-bold text-red-900">{booking.seatNumbers.join(', ')}</span></div>
            </div>
          </div>

          {/* Table of Line Items */}
          <table className="w-full border-collapse border border-gray-200 text-left text-xs">
            <thead>
              <tr className="bg-gray-100 text-gray-700 uppercase font-mono text-[10px]">
                <th className="border border-gray-200 p-2.5">Sl</th>
                <th className="border border-gray-200 p-2.5">Description of Supply</th>
                <th className="border border-gray-200 p-2.5">SAC</th>
                <th className="border border-gray-200 p-2.5 text-center">Seats</th>
                <th className="border border-gray-200 p-2.5 text-right">Taxable Value (₹)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-200 p-2.5 font-mono">1</td>
                <td className="border border-gray-200 p-2.5">
                  <div className="font-semibold text-gray-950">Interstate Stage Carriage Bus Passenger Transport</div>
                  <div className="text-[10px] text-gray-500 font-mono">
                    {booking.sourceCity} to {booking.destinationCity} &bull; {booking.busType}
                  </div>
                </td>
                <td className="border border-gray-200 p-2.5 font-mono">9964</td>
                <td className="border border-gray-200 p-2.5 font-mono text-center">{booking.seatNumbers.length}</td>
                <td className="border border-gray-200 p-2.5 font-mono text-right font-semibold">
                  ₹{invoice.taxableValue.toLocaleString('en-IN')}
                </td>
              </tr>
            </tbody>
          </table>

          {/* Tax Computation Matrix */}
          <div className="flex justify-end">
            <div className="w-72 space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal (Net Fare):</span>
                <span>₹{invoice.taxableValue.toLocaleString('en-IN')}</span>
              </div>

              {invoice.isInterstateSupply ? (
                <div className="flex justify-between text-gray-700">
                  <span>Integrated GST (IGST @ 5%):</span>
                  <span>₹{invoice.igstAmountInr.toLocaleString('en-IN')}</span>
                </div>
              ) : (
                <>
                  <div className="flex justify-between text-gray-700">
                    <span>Central GST (CGST @ 2.5%):</span>
                    <span>₹{invoice.cgstAmountInr.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>State GST (SGST @ 2.5%):</span>
                    <span>₹{invoice.sgstAmountInr.toLocaleString('en-IN')}</span>
                  </div>
                </>
              )}

              <div className="border-t-2 border-gray-900 pt-2 flex justify-between font-bold text-sm text-gray-950">
                <span>Total Invoice Amount:</span>
                <span>₹{invoice.totalInvoiceAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          {/* Statutory Footer */}
          <div className="pt-6 border-t border-gray-200 flex items-center justify-between text-[10px] text-gray-500 font-mono">
            <div>
              <div>Electronic Computer Generated Tax Invoice &bull; Authorized under Rule 54(4) CGST Rules</div>
              <div className="text-[9px] text-gray-400 mt-0.5">Verification Hash: {invoice.digitalSignatureHash}</div>
            </div>
            <div className="text-right">
              <div className="font-bold text-gray-700">For GATIMARG TRANSWAYS PVT LTD</div>
              <div className="italic text-[9px] mt-1 text-gray-400">Digitally Signed at Booking Creation</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
