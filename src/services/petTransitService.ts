import {
  PetTransitBooking,
  PetSpeciesType,
  PetTransitApprovalStatus,
} from '../types/petTransit';

export const INITIAL_PET_BOOKINGS: PetTransitBooking[] = [
  {
    petManifestId: 'PET-TR-2026-0810',
    ownerPassengerName: 'Dr. G. Harshavardhan',
    ownerContactPhone: '+91 98480 88201',
    bookingPnrNumber: 'PNR-2026-9041',
    tripCode: 'HYD-VJA-EXP-01',
    assignedSeatBerth: 'L-01 (Single Lower Berth)',
    species: 'CERTIFIED_SERVICE_GUIDE_DOG',
    petBreed: 'Golden Retriever (Certified RPwD Guide Dog)',
    petName: 'Bruno',
    petWeightKg: 28,
    veterinaryDoctorName: 'Dr. K. Srinivas (Government Veterinary Hospital Hyderabad)',
    rabiesVaccinationCertificateNumber: 'VET-ARV-2026-00412',
    vaccinationExpiryDate: '2027-04-15',
    crateDimensionsCm: 'Muzzle & Harness Trained (Co-seated under RPwD Act)',
    petSurchargeFeeInr: 0, // Exemption for certified guide dogs
    sanitizationDepositInr: 0,
    approvalStatus: 'APPROVED_FIT_TO_TRAVEL',
    depotSanitationOfficerSignoff: 'V. Prabhakar (Conductor)',
  },
  {
    petManifestId: 'PET-TR-2026-0811',
    ownerPassengerName: 'S. Divya Bharathi',
    ownerContactPhone: '+91 98480 22091',
    bookingPnrNumber: 'PNR-2026-9048',
    tripCode: 'VJA-HYD-DLX-02',
    assignedSeatBerth: 'Seat 35 (Rear Saloon Window)',
    species: 'CAT_FELINE',
    petBreed: 'Persian Cat',
    petName: 'Mimi',
    petWeightKg: 3.8,
    veterinaryDoctorName: 'Dr. P. Anitha (Vijayawada Pet Clinic)',
    rabiesVaccinationCertificateNumber: 'VET-ARV-2026-99014',
    vaccinationExpiryDate: '2027-01-20',
    crateDimensionsCm: '50x35x35 cm Hard Shell IATA Crate',
    petSurchargeFeeInr: 350,
    sanitizationDepositInr: 500, // Refundable
    approvalStatus: 'APPROVED_FIT_TO_TRAVEL',
    depotSanitationOfficerSignoff: 'K. Somalingam (Conductor)',
  },
];

export class PetTransitService {
  /**
   * Computes pet transit ticket and cleaning deposit
   */
  public static calculateFees(species: PetSpeciesType, weightKg: number): { surcharge: number; deposit: number } {
    if (species === 'CERTIFIED_SERVICE_GUIDE_DOG') {
      return { surcharge: 0, deposit: 0 };
    }
    const surcharge = weightKg > 10 ? 600 : 350;
    const deposit = 500;
    return { surcharge, deposit };
  }
}
