import { describe, expect, it } from 'vitest';
import { INITIAL_SHELTER_UNITS, ShelterSignageService } from '../src/services/shelterSignageService';
import { NH65_EXPRESS_TIMETABLE, calculateArrivalClock, expandScheduleStops } from '../src/services/timetableEngine';
import { calculateCancellationRefund } from '../src/services/refundPolicyEngine';

describe('ShelterSignage, TimetableEngine & RefundPolicyEngine', () => {
  it('computes display uptime and overnight clock wraparound', () => {
    expect(ShelterSignageService.computeUptimePercent(INITIAL_SHELTER_UNITS)).toBe(100);
    expect(ShelterSignageService.computeUptimePercent([])).toBe(0);
    expect(calculateArrivalClock('21:30', 330)).toBe('03:00');
    const expanded = expandScheduleStops(NH65_EXPRESS_TIMETABLE);
    expect(expanded[expanded.length - 1].arrivalClock).toBe('03:00');
  });

  it('calculates tiered ticket cancellation refunds correctly', () => {
    expect(calculateCancellationRefund(1000, 30).tier).toBe('FREE_WINDOW');
    expect(calculateCancellationRefund(1000, 30).refundAmountInr).toBe(900);
    expect(calculateCancellationRefund(1000, 15).refundAmountInr).toBe(750);
    expect(calculateCancellationRefund(1000, 6).refundAmountInr).toBe(500);
    expect(calculateCancellationRefund(1000, 1).refundAmountInr).toBe(0);
  });
});
