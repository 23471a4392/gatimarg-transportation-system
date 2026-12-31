export interface OccupancySurgeStep {
  minOccupancyPercent: number;
  maxOccupancyPercent: number;
  surgeMultiplier: number;
  description: string;
}

export interface HolidayPeakDate {
  date: string; // YYYY-MM-DD
  festivalName: string;
  surgeMultiplier: number;
  minimumFareFloorInr: number;
}

export interface DynamicPricingRule {
  id: string;
  corridorId: string;
  corridorName: string;
  busType: string;
  statutoryBaseFareInr: number;
  occupancySurgeSteps: OccupancySurgeStep[];
  weekendSurgeMultiplier: number; // Friday & Sunday evening
  nightDepartureMultiplier: number; // 21:00 to 04:00
  lastMinuteDistressDiscountPercent: number; // Applied if occupancy < 50% within 2 hours of departure
  activeHolidays: HolidayPeakDate[];
}

export interface YieldOptimizationResult {
  baseFare: number;
  occupancyMultiplier: number;
  dayOfWeekMultiplier: number;
  timeOfDayMultiplier: number;
  holidayMultiplier: number;
  distressDiscount: number;
  finalDynamicFare: number;
  surgeFactorsApplied: string[];
  projectedTripRevenue: number;
}
