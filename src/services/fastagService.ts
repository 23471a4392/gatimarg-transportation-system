import { FastagWalletAccount, TollPlazaTransitRecord } from '../types/fastag';

export interface Nh65TollPlazaRate {
  plazaName: string;
  chainageKm: number;
  concessionaire: string;
  vc4TwoAxleSingleInr: number;
  vc4TwoAxleReturnInr: number;
  vc20MultiAxleSingleInr: number;
  vc20MultiAxleReturnInr: number;
}

export const NH65_TOLL_PLAZAS: Nh65TollPlazaRate[] = [
  {
    plazaName: 'Panthangi Toll Plaza (Choutuppal)',
    chainageKm: 53.8,
    concessionaire: 'GMR Hyderabad Vijayawada Expressways Ltd',
    vc4TwoAxleSingleInr: 345,
    vc4TwoAxleReturnInr: 175,
    vc20MultiAxleSingleInr: 540,
    vc20MultiAxleReturnInr: 270,
  },
  {
    plazaName: 'Korlapahad Toll Plaza (Nakrekal)',
    chainageKm: 118.2,
    concessionaire: 'GMR Expressways Tollways Division',
    vc4TwoAxleSingleInr: 310,
    vc4TwoAxleReturnInr: 155,
    vc20MultiAxleSingleInr: 490,
    vc20MultiAxleReturnInr: 245,
  },
  {
    plazaName: 'Madhavaram Toll Plaza (Suryapet)',
    chainageKm: 167.5,
    concessionaire: 'NHAI BOT Toll Management',
    vc4TwoAxleSingleInr: 290,
    vc4TwoAxleReturnInr: 145,
    vc20MultiAxleSingleInr: 460,
    vc20MultiAxleReturnInr: 230,
  },
  {
    plazaName: 'Chillakallu Toll Plaza (Jaggayyapet / AP Border)',
    chainageKm: 228.0,
    concessionaire: 'GMR Hyderabad Vijayawada Expressways Ltd',
    vc4TwoAxleSingleInr: 360,
    vc4TwoAxleReturnInr: 180,
    vc20MultiAxleSingleInr: 560,
    vc20MultiAxleReturnInr: 280,
  },
  {
    plazaName: 'Keesara Toll Plaza (Kanchikacherla)',
    chainageKm: 245.5,
    concessionaire: 'Andhra Pradesh Road Development Corp',
    vc4TwoAxleSingleInr: 220,
    vc4TwoAxleReturnInr: 110,
    vc20MultiAxleSingleInr: 350,
    vc20MultiAxleReturnInr: 175,
  },
];

export class FastagTollService {
  /**
   * Calculates round-trip toll expense along the full Hyderabad -> Vijayawada corridor
   */
  public static calculateTotalCorridorToll(vehicleClass: 'VC4_COMMERCIAL_BUS_2AXLE' | 'VC20_MULTI_AXLE_COACH', isRoundTrip: boolean): number {
    const isMulti = vehicleClass === 'VC20_MULTI_AXLE_COACH';
    let total = 0;

    for (const plaza of NH65_TOLL_PLAZAS) {
      if (isMulti) {
        total += plaza.vc20MultiAxleSingleInr;
        if (isRoundTrip) total += plaza.vc20MultiAxleReturnInr;
      } else {
        total += plaza.vc4TwoAxleSingleInr;
        if (isRoundTrip) total += plaza.vc4TwoAxleReturnInr;
      }
    }

    return total;
  }

  /**
   * Simulates an automatic wallet top-up when balance drops below safety margin
   */
  public static evaluateWalletHealth(account: FastagWalletAccount): {
    needsRecharge: boolean;
    recommendedRechargeAmountInr: number;
    sufficientForFullTrip: boolean;
  } {
    const fullTripCost = this.calculateTotalCorridorToll(account.vehicleClass, false);
    const needsRecharge = account.walletBalanceInr < account.minBalanceThresholdInr;
    const sufficientForFullTrip = account.walletBalanceInr >= fullTripCost;
    const recommendedRechargeAmountInr = needsRecharge ? 5000 : 0;

    return {
      needsRecharge,
      recommendedRechargeAmountInr,
      sufficientForFullTrip,
    };
  }
}
