import { GstTaxRateRule, EWayBillRecord, Gstr1SummaryPeriod } from '../types/gst';

export const GATIMARG_GSTIN = '36AABCG1234F1Z0';
export const GATIMARG_STATE_CODE = '36'; // Telangana

export class GstComplianceService {
  /**
   * Computes GST tax split based on Origin & Destination state codes
   */
  public static calculateGstSplit(params: {
    taxableAmountInr: number;
    sacCode: '9964' | '9965';
    originStateCode: string;
    destinationStateCode: string;
  }): {
    ratePercent: number;
    isInterstate: boolean;
    cgstAmountInr: number;
    sgstAmountInr: number;
    igstAmountInr: number;
    totalGstInr: number;
    totalInvoiceAmountInr: number;
  } {
    const isInterstate = params.originStateCode !== params.destinationStateCode;
    // SAC 9964 (AC passenger) = 5%, SAC 9965 (Goods transport) = 18%
    const ratePercent = params.sacCode === '9964' ? 5 : 18;
    const totalGstInr = Math.round((params.taxableAmountInr * (ratePercent / 100)) * 100) / 100;

    let cgstAmountInr = 0;
    let sgstAmountInr = 0;
    let igstAmountInr = 0;

    if (isInterstate) {
      igstAmountInr = totalGstInr;
    } else {
      cgstAmountInr = Math.round((totalGstInr / 2) * 100) / 100;
      sgstAmountInr = Math.round((totalGstInr / 2) * 100) / 100;
    }

    return {
      ratePercent,
      isInterstate,
      cgstAmountInr,
      sgstAmountInr,
      igstAmountInr,
      totalGstInr,
      totalInvoiceAmountInr: params.taxableAmountInr + totalGstInr,
    };
  }

  /**
   * Validates if a cargo parcel consignment requires a statutory E-Way Bill (> 50,000 INR)
   */
  public static isEWayBillMandatory(declaredValueInr: number): boolean {
    return declaredValueInr >= 50000;
  }

  /**
   * Generates a realistic 12-digit E-Way Bill record under Rule 138 of CGST Rules
   */
  public static generateEWayBill(params: {
    consignorGstin: string;
    consignorName: string;
    consigneeGstin: string;
    consigneeName: string;
    destinationState: string;
    destinationPincode: string;
    consignmentValueInr: number;
    hsnCode: string;
    itemDescription: string;
    busVehicleNumber: string;
    distanceKm: number;
  }): EWayBillRecord {
    const random12 = `24${Math.floor(1000000000 + Math.random() * 9000000000)}`;
    const now = new Date();
    // Rule 138: 1 day per 200 km
    const validityDays = Math.max(1, Math.ceil(params.distanceKm / 200));
    const validUntilDate = new Date(now.getTime() + validityDays * 24 * 60 * 60 * 1000);

    return {
      id: `ewb-${Date.now()}`,
      ewayBillNumber: random12,
      generatedAt: now.toISOString(),
      validUntil: validUntilDate.toISOString().split('T')[0] + ' 23:59:59',
      consignorGstin: params.consignorGstin,
      consignorTradeName: params.consignorName,
      consigneeGstin: params.consigneeGstin,
      consigneeTradeName: params.consigneeName,
      placeOfDeliveryState: params.destinationState,
      placeOfDeliveryPincode: params.destinationPincode,
      consignmentValueInr: params.consignmentValueInr,
      hsnCode: params.hsnCode,
      itemDescription: params.itemDescription,
      transporterGstin: GATIMARG_GSTIN,
      transporterName: 'GatiMarg Transways Logistics Division',
      busVehicleNumber: params.busVehicleNumber,
      transportMode: 'ROAD_BUS_CARGO_HOLD',
      distanceKm: params.distanceKm,
      partAStatus: 'VALID_ACTIVE',
      partBStatus: 'VEHICLE_UPDATED',
      qrCodeDigest: `EWB:${random12}|GSTIN:${params.consignorGstin}|BUS:${params.busVehicleNumber}|VAL:${params.consignmentValueInr}`,
    };
  }
}
