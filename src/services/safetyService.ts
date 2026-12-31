import { DriverSafetyScorecard, DrivingBehaviorIncident, PreTripBreathalyzerLog } from '../types/safety';

export class DriverSafetyEngine {
  /**
   * Calculates overall safety score (0 to 100) based on telematics sensor telemetry
   */
  public static calculateSafetyScore(params: {
    totalKm: number;
    harshBrakingCount: number;
    rapidAccelCount: number;
    speedBreachCount: number;
    corneringExcessCount: number;
  }): {
    score: number;
    tier: 'Platinum Safe Captain' | 'Gold Compliant' | 'Silver Caution' | 'Training Required';
    bonusEligible: boolean;
  } {
    let deductions = 
      (params.harshBrakingCount * 2.5) +
      (params.rapidAccelCount * 1.5) +
      (params.speedBreachCount * 6.0) +
      (params.corneringExcessCount * 2.0);

    // Normalize per 1,000 km
    const kmFactor = Math.max(1, params.totalKm / 1000);
    const normalizedDeduction = deductions / kmFactor;

    const score = Math.max(0, Math.min(100, Math.round((100 - normalizedDeduction) * 10) / 10));

    let tier: 'Platinum Safe Captain' | 'Gold Compliant' | 'Silver Caution' | 'Training Required' = 'Gold Compliant';
    let bonusEligible = false;

    if (score >= 95) {
      tier = 'Platinum Safe Captain';
      bonusEligible = true;
    } else if (score >= 85) {
      tier = 'Gold Compliant';
      bonusEligible = true;
    } else if (score >= 70) {
      tier = 'Silver Caution';
      bonusEligible = false;
    } else {
      tier = 'Training Required';
      bonusEligible = false;
    }

    return { score, tier, bonusEligible };
  }

  /**
   * Evaluates mandatory pre-trip breathalyzer screening
   */
  public static evaluateBreathalyzer(
    bacReadingMg: number,
    faceMatchPercent: number
  ): {
    passed: boolean;
    result: 'passed' | 'failed_alcohol_detected' | 'refusal' | 'device_tamper';
    message: string;
  } {
    if (faceMatchPercent < 90) {
      return {
        passed: false,
        result: 'device_tamper',
        message: 'Biometric optical facial verification match failed (< 90%). Re-test required.',
      };
    }

    if (bacReadingMg > 0.0) {
      return {
        passed: false,
        result: 'failed_alcohol_detected',
        message: `ALCOHOL DETECTED (${bacReadingMg} mg/100ml)! Statutory Section 185 violation. Driver de-rostered immediately.`,
      };
    }

    return {
      passed: true,
      result: 'passed',
      message: 'Zero BAC verified (0.00 mg/100ml). Face verified. Gate pass departure authorized.',
    };
  }
}
