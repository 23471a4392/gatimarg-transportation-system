import { DynamicPricingRule, YieldOptimizationResult, HolidayPeakDate } from '../types/pricing';

export const DEFAULT_PEAK_HOLIDAYS: HolidayPeakDate[] = [
  { date: '2026-10-18', festivalName: 'Dussehra / Vijayadashami Rush', surgeMultiplier: 1.45, minimumFareFloorInr: 1200 },
  { date: '2026-11-08', festivalName: 'Diwali Homecoming Rush', surgeMultiplier: 1.55, minimumFareFloorInr: 1350 },
  { date: '2026-11-12', festivalName: 'Diwali Return Exodus', surgeMultiplier: 1.50, minimumFareFloorInr: 1300 },
  { date: '2027-01-13', festivalName: 'Makara Sankranti / Pongal Peak', surgeMultiplier: 1.60, minimumFareFloorInr: 1450 },
  { date: '2027-01-18', festivalName: 'Sankranti Return Weekend', surgeMultiplier: 1.55, minimumFareFloorInr: 1400 },
];

export class YieldManagementEngine {
  /**
   * Computes dynamic algorithmic price for an interstate trip
   */
  public static calculateDynamicPrice(params: {
    rule: DynamicPricingRule;
    currentOccupancyPercent: number;
    travelDate: string; // YYYY-MM-DD
    departureTime: string; // HH:mm
    hoursUntilDeparture: number;
  }): YieldOptimizationResult {
    const { rule, currentOccupancyPercent, travelDate, departureTime, hoursUntilDeparture } = params;
    const baseFare = rule.statutoryBaseFareInr;
    const surgeFactors: string[] = [];

    // 1. Occupancy Tier Multiplier
    let occupancyMultiplier = 1.0;
    for (const step of rule.occupancySurgeSteps) {
      if (currentOccupancyPercent >= step.minOccupancyPercent && currentOccupancyPercent < step.maxOccupancyPercent) {
        occupancyMultiplier = step.surgeMultiplier;
        if (step.surgeMultiplier > 1.0) {
          surgeFactors.push(`Occupancy Tier (${step.minOccupancyPercent}-${step.maxOccupancyPercent}%: +${Math.round((step.surgeMultiplier - 1) * 100)}%)`);
        }
        break;
      }
    }

    // 2. Day of Week Surge (Friday = 5, Sunday = 0)
    const dayOfWeek = new Date(travelDate).getDay();
    let dayOfWeekMultiplier = 1.0;
    if (dayOfWeek === 5 || dayOfWeek === 0) {
      dayOfWeekMultiplier = rule.weekendSurgeMultiplier;
      surgeFactors.push(`Weekend Traffic Premium (+${Math.round((rule.weekendSurgeMultiplier - 1) * 100)}%)`);
    }

    // 3. Time of Day (Overnight departures between 21:00 and 04:00)
    const departureHour = parseInt(departureTime.split(':')[0], 10) || 20;
    let timeOfDayMultiplier = 1.0;
    if (departureHour >= 21 || departureHour <= 4) {
      timeOfDayMultiplier = rule.nightDepartureMultiplier;
      surgeFactors.push(`Overnight Sleeper Premium (+${Math.round((rule.nightDepartureMultiplier - 1) * 100)}%)`);
    }

    // 4. Holiday / Festival Surge
    let holidayMultiplier = 1.0;
    const matchedHoliday = rule.activeHolidays.find((h) => h.date === travelDate);
    if (matchedHoliday) {
      holidayMultiplier = matchedHoliday.surgeMultiplier;
      surgeFactors.push(`${matchedHoliday.festivalName} (+${Math.round((matchedHoliday.surgeMultiplier - 1) * 100)}%)`);
    }

    // 5. Last Minute Distress Discount (< 2 hours before departure if occupancy is under 50%)
    let distressDiscount = 0;
    if (hoursUntilDeparture <= 2 && currentOccupancyPercent < 50) {
      distressDiscount = rule.lastMinuteDistressDiscountPercent;
      surgeFactors.push(`Last-Minute Distress Fill Discount (-${rule.lastMinuteDistressDiscountPercent}%)`);
    }

    // Composite Calculation
    const compoundedMultiplier = occupancyMultiplier * dayOfWeekMultiplier * timeOfDayMultiplier * holidayMultiplier;
    let dynamicFare = baseFare * compoundedMultiplier;

    if (distressDiscount > 0) {
      dynamicFare = dynamicFare * (1 - distressDiscount / 100);
    }

    // Apply holiday minimum floor if applicable
    if (matchedHoliday && dynamicFare < matchedHoliday.minimumFareFloorInr) {
      dynamicFare = matchedHoliday.minimumFareFloorInr;
    }

    const finalDynamicFare = Math.round(dynamicFare / 10) * 10; // rounded to nearest ₹10
    const totalCapacity = 40;
    const seatsSold = Math.round((currentOccupancyPercent / 100) * totalCapacity);
    const projectedTripRevenue = seatsSold * finalDynamicFare;

    return {
      baseFare,
      occupancyMultiplier,
      dayOfWeekMultiplier,
      timeOfDayMultiplier,
      holidayMultiplier,
      distressDiscount,
      finalDynamicFare,
      surgeFactorsApplied: surgeFactors,
      projectedTripRevenue,
    };
  }
}
