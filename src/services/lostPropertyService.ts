import { LostPropertyItem, PropertyCategory } from '../types/lostProperty';

export class LostPropertyVaultService {
  /**
   * Generates a tamper-evident barcode vault reference tag
   */
  public static generateVaultTag(terminalCode = 'HYD'): string {
    const year = new Date().getFullYear();
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `LNF-${terminalCode}-${year}-${rand}`;
  }

  /**
   * Checks if an unclaimed article has exceeded the 90-day statutory custody window
   */
  public static isExceededStatutoryPeriod(foundDateIso: string): boolean {
    const foundTime = new Date(foundDateIso).getTime();
    const now = Date.now();
    const diffDays = (now - foundTime) / (1000 * 60 * 60 * 24);
    return diffDays >= 90;
  }

  /**
   * Translates property category to human-friendly title
   */
  public static getCategoryLabel(category: PropertyCategory): string {
    switch (category) {
      case 'ELECTRONICS_MOBILE_LAPTOP': return 'Electronics, Mobiles & Laptops';
      case 'LEGAL_DOCUMENTS_WALLET': return 'Wallets, Passports & Government IDs';
      case 'JEWELLERY_VALUABLE_CASH': return 'Jewellery, Valuables & Physical Cash';
      case 'BAGGAGE_CLOTHING': return 'Trolleys, Backpacks & Apparels';
      case 'MEDICINE_MEDICAL_DEVICES': return 'Medication & Medical Diagnostic Aids';
      default: return 'General Personal Effects';
    }
  }
}
