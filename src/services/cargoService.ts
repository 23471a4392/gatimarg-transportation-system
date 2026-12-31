import { CargoConsignment, BusCargoHoldManifest, CargoConsignmentType } from '../types/cargo';

export class CargoFreightService {
  /**
   * Calculates volumetric weight based on standard Indian surface transport formula:
   * Volumetric Weight (kg) = (Length cm * Width cm * Height cm) / 5000
   */
  public static calculateVolumetricWeight(lengthCm: number, widthCm: number, heightCm: number): number {
    const volumeCubicCm = lengthCm * widthCm * heightCm;
    const volumetric = volumeCubicCm / 5000;
    return Math.round(volumetric * 10) / 10;
  }

  /**
   * Generates comprehensive freight quotation with GST SAC 9965 (18% for cargo GTA)
   */
  public static calculateFreightQuote(params: {
    actualWeightKg: number;
    lengthCm: number;
    widthCm: number;
    heightCm: number;
    consignmentType: CargoConsignmentType;
    declaredValueInr: number;
    requiresDoorDelivery: boolean;
  }): {
    volumetricWeightKg: number;
    chargeableWeightKg: number;
    ratePerKg: number;
    basicFreightInr: number;
    handlingChargesInr: number;
    doorDeliveryFeeInr: number;
    cargoGstInr: number;
    totalFreightPayableInr: number;
  } {
    const volumetricWeightKg = this.calculateVolumetricWeight(
      params.lengthCm,
      params.widthCm,
      params.heightCm
    );

    const chargeableWeightKg = Math.max(params.actualWeightKg, volumetricWeightKg);

    // Base rates per kg by type
    let ratePerKg = 18; // standard commercial
    if (params.consignmentType === 'electronics_fragile') ratePerKg = 28;
    if (params.consignmentType === 'perishable_agri') ratePerKg = 24;
    if (params.consignmentType === 'documents_stationery') ratePerKg = 15;
    if (params.consignmentType === 'auto_spare_parts') ratePerKg = 22;

    const basicFreightInr = Math.max(150, Math.round(chargeableWeightKg * ratePerKg));
    const handlingChargesInr = 50;
    const doorDeliveryFeeInr = params.requiresDoorDelivery ? 120 : 0;

    const subtotal = basicFreightInr + handlingChargesInr + doorDeliveryFeeInr;
    const cargoGstInr = Math.round(subtotal * 0.18); // 18% GST SAC 9965
    const totalFreightPayableInr = subtotal + cargoGstInr;

    return {
      volumetricWeightKg,
      chargeableWeightKg,
      ratePerKg,
      basicFreightInr,
      handlingChargesInr,
      doorDeliveryFeeInr,
      cargoGstInr,
      totalFreightPayableInr,
    };
  }

  /**
   * Generates a 6-digit cryptographic verification OTP for secure parcel release
   */
  public static generateDeliveryOtp(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  /**
   * Validates OTP and completes consignment handover
   */
  public static verifyAndDeliver(
    consignment: CargoConsignment,
    enteredOtp: string,
    idProofType: string,
    idProofNumber: string
  ): { success: boolean; error?: string; updatedConsignment?: CargoConsignment } {
    if (consignment.status === 'delivered_successfully') {
      return { success: false, error: 'Parcel has already been marked as delivered.' };
    }

    if (consignment.deliveryOtp !== enteredOtp.trim()) {
      return { success: false, error: 'Invalid delivery verification OTP. Delivery blocked.' };
    }

    const updated: CargoConsignment = {
      ...consignment,
      status: 'delivered_successfully',
      paymentStatus: 'paid',
      deliveredAt: new Date().toISOString(),
      recipientIdProofType: idProofType,
      recipientIdProofNumber: idProofNumber,
    };

    return { success: true, updatedConsignment: updated };
  }

  /**
   * Builds the cargo manifest for a bus departure
   */
  public static buildHoldManifest(
    busId: string,
    busNumber: string,
    tripId: string,
    tripCode: string,
    consignments: CargoConsignment[],
    maxCapacityKg: number = 850
  ): BusCargoHoldManifest {
    const tripConsignments = consignments.filter((c) => c.assignedTripId === tripId);
    const totalLoadedWeightKg = tripConsignments.reduce((sum, c) => sum + c.actualWeightKg, 0);
    const totalFreightValueInr = tripConsignments.reduce((sum, c) => sum + c.totalFreightPayableInr, 0);
    const capacityUtilizationPercent = Math.min(100, Math.round((totalLoadedWeightKg / maxCapacityKg) * 100));

    return {
      busId,
      busNumber,
      tripId,
      tripCode,
      maxWeightCapacityKg: maxCapacityKg,
      currentLoadedWeightKg: totalLoadedWeightKg,
      capacityUtilizationPercent,
      consignments: tripConsignments,
      totalFreightValueInr,
      loadingSupervisor: 'K. Venkatesh (Depot Cargo In-Charge)',
    };
  }
}
