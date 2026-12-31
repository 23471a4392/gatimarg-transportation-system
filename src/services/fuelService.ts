import { UndergroundFuelTank, FuelDispensationIndent, TankerDecantationLog } from '../types/fuel';

export class FuelManagementService {
  /**
   * Evaluates fuel mileage for commercial multi-axle heavy coaches
   */
  public static evaluateMileage(
    distanceKm: number,
    litersConsumed: number
  ): {
    mileageKmpl: number;
    status: 'optimal' | 'acceptable' | 'abnormal_high_consumption' | 'unrealistic';
    message: string;
  } {
    if (litersConsumed <= 0 || distanceKm <= 0) {
      return { mileageKmpl: 0, status: 'unrealistic', message: 'Invalid odometer or fuel reading' };
    }

    const mileageKmpl = Math.round((distanceKm / litersConsumed) * 100) / 100;

    if (mileageKmpl < 2.8) {
      return {
        mileageKmpl,
        status: 'abnormal_high_consumption',
        message: 'Severe fuel overconsumption! Inspect injectors, turbocharger, or check for fuel siphoning.',
      };
    }

    if (mileageKmpl < 3.4) {
      return {
        mileageKmpl,
        status: 'acceptable',
        message: 'Slightly low mileage. May be caused by sustained ghat section climbing or AC full-load idle.',
      };
    }

    if (mileageKmpl <= 4.8) {
      return {
        mileageKmpl,
        status: 'optimal',
        message: 'Excellent highway cruise economy conforming to BS-VI multi-axle OEM standards.',
      };
    }

    return {
      mileageKmpl,
      status: 'unrealistic',
      message: 'Abnormally high mileage (> 4.8 km/l). Please verify odometer reading accuracy.',
    };
  }

  /**
   * Verifies tanker decantation quality per Ministry of Petroleum & Natural Gas standards
   */
  public static verifyDecantationDensity(
    reportedDensity: number,
    observedDensity: number,
    temperatureCelsius: number
  ): { passed: boolean; difference: number; remarks: string } {
    // Standard tolerance is +/- 3.0 kg/m3 between invoice and depot hydrometer test
    const difference = Math.abs(Math.round((reportedDensity - observedDensity) * 10) / 10);
    const passed = difference <= 3.0;

    return {
      passed,
      difference,
      remarks: passed
        ? 'Fuel density test passed within statutory tolerance (+/- 3.0 kg/m3). Safe to decant.'
        : `Density deviation of ${difference} kg/m3 exceeds statutory limit! Decantation hold recommended.`,
    };
  }
}
