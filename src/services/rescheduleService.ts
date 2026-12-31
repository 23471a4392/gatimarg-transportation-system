import { Booking, Trip, Seat } from '../types';
import { FareCalculatorEngine } from './fareCalculator';

export interface RescheduleRequest {
  originalBookingId: string;
  targetTripId: string;
  newTravelDate: string;
  selectedNewSeatNumbers: string[];
  reason: string;
}

export interface RescheduleResult {
  success: boolean;
  error?: string;
  updatedBooking?: Booking;
  additionalPaymentRequired?: number;
  refundCreditIssued?: number;
  newPnr?: string;
}

export class RescheduleService {
  public static executeReschedule(
    request: RescheduleRequest,
    bookings: Booking[],
    trips: Trip[]
  ): {
    result: RescheduleResult;
    updatedBookings: Booking[];
    updatedTrips: Trip[];
  } {
    const bookingIndex = bookings.findIndex((b) => b.id === request.originalBookingId);
    if (bookingIndex === -1) {
      return {
        result: { success: false, error: 'Original booking could not be located.' },
        updatedBookings: bookings,
        updatedTrips: trips,
      };
    }

    const originalBooking = bookings[bookingIndex];
    if (originalBooking.bookingStatus === 'cancelled') {
      return {
        result: { success: false, error: 'Cancelled bookings cannot be rescheduled.' },
        updatedBookings: bookings,
        updatedTrips: trips,
      };
    }

    const targetTripIndex = trips.findIndex((t) => t.id === request.targetTripId);
    if (targetTripIndex === -1) {
      return {
        result: { success: false, error: 'Target alternative trip not found.' },
        updatedBookings: bookings,
        updatedTrips: trips,
      };
    }

    const targetTrip = trips[targetTripIndex];

    // Verify seat count matches
    if (request.selectedNewSeatNumbers.length !== originalBooking.seatNumbers.length) {
      return {
        result: {
          success: false,
          error: `Please select exactly ${originalBooking.seatNumbers.length} seat(s) on the new bus to match your original booking.`,
        },
        updatedBookings: bookings,
        updatedTrips: trips,
      };
    }

    // Verify target seats are available
    for (const seatNum of request.selectedNewSeatNumbers) {
      const seat = targetTrip.seats.find((s) => s.seatNumber === seatNum);
      if (!seat || seat.state !== 'available') {
        return {
          result: { success: false, error: `Seat ${seatNum} on the target bus is no longer available.` },
          updatedBookings: bookings,
          updatedTrips: trips,
        };
      }
    }

    // Compute fare difference
    const originalFare = originalBooking.fareBreakdown.totalAmount;
    const targetSeatFare = targetTrip.baseFare * request.selectedNewSeatNumbers.length;
    const targetGst = Math.round(targetSeatFare * 0.05);
    const newFareTotal = targetSeatFare + targetGst;

    const departureIso = `${originalBooking.travelDate}T20:00:00`;
    const adjustment = FareCalculatorEngine.calculateRescheduleAdjustment(originalFare, newFareTotal, departureIso);

    // 1. Release seats on original trip
    const updatedTrips = [...trips];
    const oldTripIndex = updatedTrips.findIndex((t) => t.id === originalBooking.tripId);
    if (oldTripIndex !== -1) {
      const oldTrip = updatedTrips[oldTripIndex];
      const releasedSeats: Seat[] = oldTrip.seats.map((seat) => {
        if (originalBooking.seatNumbers.includes(seat.seatNumber)) {
          return {
            ...seat,
            state: 'available',
            passengerName: undefined,
            passengerGender: undefined,
            bookingId: undefined,
          };
        }
        return seat;
      });

      updatedTrips[oldTripIndex] = {
        ...oldTrip,
        seats: releasedSeats,
        availableSeatsCount: releasedSeats.filter((s) => s.state === 'available').length,
      };
    }

    // 2. Reserve seats on target trip
    const freshTargetTrip = updatedTrips[targetTripIndex];
    const bookedSeats: Seat[] = freshTargetTrip.seats.map((seat) => {
      if (request.selectedNewSeatNumbers.includes(seat.seatNumber)) {
        const pIdx = request.selectedNewSeatNumbers.indexOf(seat.seatNumber);
        const passenger = originalBooking.passengers[pIdx] || originalBooking.passengers[0];
        return {
          ...seat,
          state: 'booked',
          passengerName: passenger.name,
          passengerGender: passenger.gender,
          bookingId: originalBooking.id,
        };
      }
      return seat;
    });

    updatedTrips[targetTripIndex] = {
      ...freshTargetTrip,
      seats: bookedSeats,
      availableSeatsCount: bookedSeats.filter((s) => s.state === 'available').length,
    };

    // 3. Update original booking record
    const updatedBooking: Booking = {
      ...originalBooking,
      tripId: targetTrip.id,
      busId: targetTrip.busId,
      busNumber: targetTrip.busNumber,
      busType: targetTrip.busType,
      travelDate: targetTrip.travelDate,
      departureTime: targetTrip.departureTime,
      arrivalTime: targetTrip.arrivalTime,
      seatNumbers: request.selectedNewSeatNumbers,
      fareBreakdown: {
        baseFare: targetTrip.baseFare,
        seatCount: request.selectedNewSeatNumbers.length,
        subtotal: targetSeatFare,
        gstAmount: targetGst,
        discount: 0,
        totalAmount: newFareTotal,
      },
      bookingStatus: 'confirmed',
      pnr: `${originalBooking.pnr}-R`, // Rescheduled PNR reference
      qrCodeData: `GATIMARG-RESCHEDULED-${originalBooking.pnr}-${targetTrip.busNumber}-${request.selectedNewSeatNumbers.join('-')}`,
    };

    const updatedBookings = [...bookings];
    updatedBookings[bookingIndex] = updatedBooking;

    return {
      result: {
        success: true,
        updatedBooking,
        additionalPaymentRequired: adjustment.additionalPaymentRequired,
        refundCreditIssued: adjustment.refundVoucherCredit,
        newPnr: updatedBooking.pnr,
      },
      updatedBookings,
      updatedTrips,
    };
  }
}
