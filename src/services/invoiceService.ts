import { Booking, GSTInvoiceBreakdown } from '../types';

export class GSTInvoiceService {
  private static readonly OPERATOR_GSTIN = '36AABCG9182K1Z9';
  private static readonly OPERATOR_TRADE_NAME = 'GatiMarg Transways Private Limited';
  private static readonly OPERATOR_REGISTERED_ADDRESS = 
    'Plot 42, Central Transport Bay, MGBS Central Complex, Gowliguda, Hyderabad, Telangana 500012';

  public static generateInvoiceForBooking(booking: Booking): GSTInvoiceBreakdown {
    const isInterstate = booking.sourceCity !== booking.destinationCity && 
      (booking.destinationCity.includes('Vijayawada') || 
       booking.destinationCity.includes('Bengaluru') || 
       booking.sourceCity.includes('Bengaluru'));

    const fare = booking.fareBreakdown;
    const taxableValue = fare.subtotal;
    
    // 5% GST rules under SAC 9964:
    // If intra-state: CGST 2.5% + SGST 2.5%
    // If inter-state: IGST 5.0%
    let cgstRatePercent = 0;
    let cgstAmountInr = 0;
    let sgstRatePercent = 0;
    let sgstAmountInr = 0;
    let igstRatePercent = 0;
    let igstAmountInr = 0;

    if (isInterstate) {
      igstRatePercent = 5.0;
      igstAmountInr = fare.gstAmount;
    } else {
      cgstRatePercent = 2.5;
      cgstAmountInr = Math.round(fare.gstAmount / 2);
      sgstRatePercent = 2.5;
      sgstAmountInr = fare.gstAmount - cgstAmountInr;
    }

    // Deterministic invoice sequence
    const pnrSuffix = booking.pnr.replace(/[^0-9]/g, '').slice(-4);
    const dateCode = booking.travelDate.replace(/-/g, '').slice(2);
    const invoiceNumber = `GM-INV-${dateCode}-${pnrSuffix}`;

    // SHA-like verification hash string for QR verification
    const digitalSignatureHash = `GATIMARG-GST-INVOICE-${invoiceNumber}-${booking.fareBreakdown.totalAmount}-VERIFIED`;

    return {
      invoiceNumber,
      invoiceDate: new Date(booking.bookedAt).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      sacCode: '9964', // Official Indian GST SAC for Passenger Transport Services
      supplierGstin: this.OPERATOR_GSTIN,
      supplierTradeName: this.OPERATOR_TRADE_NAME,
      supplierAddress: this.OPERATOR_REGISTERED_ADDRESS,
      customerName: booking.customerName,
      customerBillingAddress: `${booking.sourceCity}, State Transit Origin`,
      placeOfSupplyState: isInterstate ? 'Andhra Pradesh (37)' : 'Telangana (36)',
      bookingPnr: booking.pnr,
      ticketFareSubtotal: fare.subtotal,
      concessionDiscount: fare.discount,
      taxableValue,
      isInterstateSupply: isInterstate,
      cgstRatePercent,
      cgstAmountInr,
      sgstRatePercent,
      sgstAmountInr,
      igstRatePercent,
      igstAmountInr,
      totalInvoiceAmount: fare.totalAmount,
      digitalSignatureHash,
    };
  }
}
