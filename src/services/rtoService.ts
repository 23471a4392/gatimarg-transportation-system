import { Ais140DeviceTelemetry, InterstateTaxChallan, InterstateTaxState } from '../types/rto';

export class RtoComplianceEngine {
  /**
   * Computes statutory interstate passenger entry tax per state RTO notification
   */
  public static calculateInterstateTax(params: {
    state: InterstateTaxState;
    seatingCapacity: number;
    permitDuration: 'single_entry_7_days' | 'quarterly_90_days';
  }): {
    taxRatePerSeatInr: number;
    basicTaxInr: number;
    cessInr: number;
    totalPayableInr: number;
    statutoryRuleRef: string;
  } {
    const { state, seatingCapacity, permitDuration } = params;
    let ratePerSeat = 60; // Single entry default

    if (permitDuration === 'quarterly_90_days') {
      if (state === 'Andhra Pradesh') ratePerSeat = 350;
      else if (state === 'Karnataka') ratePerSeat = 400;
      else if (state === 'Maharashtra') ratePerSeat = 380;
      else ratePerSeat = 350;
    } else {
      if (state === 'Andhra Pradesh') ratePerSeat = 60;
      else if (state === 'Karnataka') ratePerSeat = 75;
      else ratePerSeat = 60;
    }

    const basicTaxInr = seatingCapacity * ratePerSeat;
    const cessInr = Math.round(basicTaxInr * 0.05); // 5% Road Safety Cess
    const totalPayableInr = basicTaxInr + cessInr;

    return {
      taxRatePerSeatInr: ratePerSeat,
      basicTaxInr,
      cessInr,
      totalPayableInr,
      statutoryRuleRef: `${state} Motor Vehicles Taxation Act Section 3 & Rule 5`,
    };
  }

  /**
   * Audits AIS-140 health heartbeat
   */
  public static auditAis140Health(device: Ais140DeviceTelemetry): {
    isRoadworthy: boolean;
    complianceSummary: string;
    defects: string[];
  } {
    const defects: string[] = [];

    if (device.gnssFixQuality === 'NO_FIX') {
      defects.push('GNSS Fix Lost (No satellite lock). AIS-140 packet stream stalled.');
    }

    if (device.panicButtonLoopContinuity !== 'NORMAL_CLOSED_CIRCUIT') {
      defects.push(`Panic Button Circuit Fault: ${device.panicButtonLoopContinuity}`);
    }

    if (device.cellularSignalDbm < -95) {
      defects.push(`Poor 4G/GSM M2M Cellular Signal (${device.cellularSignalDbm} dBm). Risk of buffer overflow.`);
    }

    if (device.morthServerFeedStatus !== 'STREAMING_ACK') {
      defects.push(`State Command Center VLT-PVMS Push Failed (${device.morthServerFeedStatus}).`);
    }

    return {
      isRoadworthy: defects.length === 0,
      complianceSummary: defects.length === 0 
        ? 'Fully Compliant with MoRTH AIS-140 Stage Carriage Telematics Standards'
        : 'Statutory non-compliance detected. Dispatch hold recommended until sensor reset.',
      defects,
    };
  }
}
