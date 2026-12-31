import { HighwayBreakdownIncident, BreakdownCause } from '../types/rescue';

export class HighwayRescueService {
  /**
   * Finds nearest standby depot along NH-65 corridor
   */
  public static findNearestDepot(chainageKm: number): {
    depotName: string;
    distanceKm: number;
    estimatedResponseEtaMins: number;
  } {
    const depots = [
      { name: 'Hyderabad Central Depot (MGBS)', km: 0 },
      { name: 'Suryapet Highway Rapid Support Hub', km: 135 },
      { name: 'Vijayawada Terminal Depot (PNBS)', km: 275 },
    ];

    let nearest = depots[0];
    let minDistance = Math.abs(chainageKm - depots[0].km);

    for (const d of depots) {
      const dist = Math.abs(chainageKm - d.km);
      if (dist < minDistance) {
        minDistance = dist;
        nearest = d;
      }
    }

    // Average 60 km/h speed + 15 min muster time
    const etaMins = Math.round((minDistance / 60) * 60) + 15;

    return {
      depotName: nearest.name,
      distanceKm: Math.round(minDistance),
      estimatedResponseEtaMins: etaMins,
    };
  }

  /**
   * Human friendly labels for breakdown root causes
   */
  public static getCauseLabel(cause: BreakdownCause): string {
    switch (cause) {
      case 'ENGINE_COOLANT_OVERHEATING': return 'Radiator Burst / Engine Overheating';
      case 'TRANSMISSION_CLUTCH_FAILURE': return 'Heavy Clutch Slippage / Gearbox Seizure';
      case 'DUAL_TYRE_BLOWOUT': return 'Drive Axle Dual Tyre Puncture / Blowout';
      case 'AIR_SUSPENSION_BELLOW_COLLAPSE': return 'Pneumatic Air Suspension Bellow Rupture';
      case 'ELECTRICAL_ALTERNATOR_FAILURE': return 'Alternator Belt Snapped / Complete Blackout';
      case 'ACCIDENTAL_COLLISION_DAMAGE': return 'Highway Fender Collision / Obstacle Impact';
      default: return 'General Mechanical Breakdown';
    }
  }
}
