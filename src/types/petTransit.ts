export type PetSpeciesType = 'DOG_CANINE' | 'CAT_FELINE' | 'CERTIFIED_SERVICE_GUIDE_DOG';

export type PetTransitApprovalStatus = 'APPROVED_FIT_TO_TRAVEL' | 'QUARANTINE_VACCINATION_PENDING' | 'REFUNDED_TRIP_COMPLETED';

export interface PetTransitBooking {
  petManifestId: string; // e.g. PET-TR-2026-0810
  ownerPassengerName: string;
  ownerContactPhone: string;
  bookingPnrNumber: string;
  tripCode: string;
  assignedSeatBerth: string;
  species: PetSpeciesType;
  petBreed: string;
  petName: string;
  petWeightKg: number;
  veterinaryDoctorName: string;
  rabiesVaccinationCertificateNumber: string;
  vaccinationExpiryDate: string;
  crateDimensionsCm: string; // e.g. 60x45x45 cm
  petSurchargeFeeInr: number;
  sanitizationDepositInr: number;
  approvalStatus: PetTransitApprovalStatus;
  depotSanitationOfficerSignoff: string;
}
