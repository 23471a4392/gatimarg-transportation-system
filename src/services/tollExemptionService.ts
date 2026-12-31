import {
  TollExemptionOrder,
  TollExemptionCategory,
} from '../types/tollExemption';

export const INITIAL_TOLL_EXEMPTIONS: TollExemptionOrder[] = [
  {
    exemptionOrderId: 'TOL-EXM-2026-0810',
    busVehicleNumber: 'TS 09 UA 7788',
    convoyLeaderVehicleNumber: 'TS 09 P 100 (Telangana Highway Patrol)',
    exemptionCategory: 'STATE_DISASTER_RELIEF_CONVOY',
    governmentAuthorityOrderRef: 'G.O. Rt. No. 118 / Rev-DM / 2026',
    sanctioningOfficer: 'Principal Secretary (Revenue & Disaster Management)',
    highwayCorridor: 'NH-65 (Hyderabad - Suryapet - Vijayawada)',
    exemptPlazasList: ['Panthangi Toll Plaza', 'Korlapahad Toll Plaza', 'Chillakallu Toll Plaza', 'Keesara Toll Plaza'],
    fastagZeroRateWhitelistToken: 'NHAI-NETC-ZERO-RATE-881290',
    authorizedFromDate: '2026-09-02',
    authorizedUntilDate: '2026-09-06',
    policeEscortWirelessChannel: 'VHF Ch 14 (Highway Corridor Command)',
    status: 'ACTIVE_EXEMPTION_WHITELISTED',
  },
  {
    exemptionOrderId: 'TOL-EXM-2026-0811',
    busVehicleNumber: 'AP 16 TE 5503',
    exemptionCategory: 'ELECTION_COMMISSION_OFFICIAL_DUTY',
    governmentAuthorityOrderRef: 'ECI-ORD-TEL-2026-9904',
    sanctioningOfficer: 'Chief Electoral Officer (Telangana)',
    highwayCorridor: 'NH-65',
    exemptPlazasList: ['Panthangi Toll Plaza', 'Korlapahad Toll Plaza'],
    fastagZeroRateWhitelistToken: 'NHAI-NETC-ZERO-RATE-441208',
    authorizedFromDate: '2026-09-01',
    authorizedUntilDate: '2026-09-05',
    status: 'ACTIVE_EXEMPTION_WHITELISTED',
  },
];

export class TollExemptionService {
  /**
   * Checks if an exemption token is active
   */
  public static isExemptionValid(order: TollExemptionOrder): boolean {
    const today = new Date().toISOString().substring(0, 10);
    return today <= order.authorizedUntilDate && order.status === 'ACTIVE_EXEMPTION_WHITELISTED';
  }
}
