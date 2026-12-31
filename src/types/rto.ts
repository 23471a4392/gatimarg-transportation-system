export interface Ais140DeviceTelemetry {
  id: string;
  busNumber: string;
  imeiNumber: string;
  vltdMakeModel: string;
  primarySimIccid: string;
  secondarySimIccid: string;
  cellularSignalDbm: number;
  gnssFixQuality: '3D_FIX_EXCELLENT' | '2D_FIX_MARGINAL' | 'NO_FIX';
  visibleSatellitesCount: number;
  panicButtonLoopContinuity: 'NORMAL_CLOSED_CIRCUIT' | 'ALARM_DEPRESSED' | 'CIRCUIT_CUT';
  morthServerFeedStatus: 'STREAMING_ACK' | 'BUFFERED_OFFLINE' | 'AUTHENTICATION_ERROR';
  lastPingTimestamp: string;
  latitude: number;
  longitude: number;
  headingDegrees: number;
  speedKmph: number;
}

export type InterstateTaxState = 'Andhra Pradesh' | 'Telangana' | 'Karnataka' | 'Maharashtra' | 'Tamil Nadu';

export interface InterstateTaxChallan {
  id: string;
  challanNumber: string; // e.g. RTO-AP-TAX-2026-98124
  busNumber: string;
  stateJurisdiction: InterstateTaxState;
  rtoCheckpostName: string; // e.g. Garikapadu / Keesara Border Checkpost
  permitType: 'AITP_2023_RULE_5' | 'SPECIAL_PASSENGER_STAGE_CARRIAGE';
  passengerSeatingCapacity: number;
  taxRatePerSeatInr: number;
  totalTaxPaidInr: number;
  validFrom: string;
  validUntil: string;
  bankTransactionRef: string;
  rtoEChallanBarCode: string;
  verificationStatus: 'verified_active' | 'expiring_within_48h' | 'expired';
  rtoInspectingOfficer: string;
}
