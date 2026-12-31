import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import {
  INITIAL_DISRUPTION_INCIDENTS,
  buildPassengerAdvisoryBundle,
  createDisruptionIncident,
  evaluateDisruptionImpact,
  getDetoursForCorridor,
  summarizeNetworkDisruptions,
} from '../src/services/routeDisruptionPlaybookService';
import {
  SAMPLE_CREW_POOL,
  SAMPLE_DUTY_SLOTS,
  computeCrewFairnessScore,
  evaluateCrewSlotEligibility,
  generateBalancedRoster,
} from '../src/services/crewRosterOptimizer';
import { RouteDisruptionCommandPanel } from '../src/components/dispatch/RouteDisruptionCommandPanel';

describe('routeDisruptionPlaybookService & crewRosterOptimizer', () => {
  it('evaluates detour cost, delay, and multilingual advisory text', () => {
    const incident = INITIAL_DISRUPTION_INCIDENTS[0];
    const detours = getDetoursForCorridor('HYD-VJA', true);
    expect(detours.length).toBeGreaterThanOrEqual(2);

    const impact = evaluateDisruptionImpact(incident);
    expect(impact.estimatedDelayMinutes).toBeGreaterThan(40);
    expect(impact.totalEstimatedCostInr).toBeGreaterThan(0);
    expect(impact.escalationTier).toBe(2);

    const advisories = buildPassengerAdvisoryBundle(incident, impact.estimatedDelayMinutes);
    expect(advisories.en).toContain('HYD-VJA');
    expect(advisories.te).toContain('HYD-VJA');
    expect(advisories.hi).toContain('HYD-VJA');
  });

  it('creates validated disruption incidents and summarizes active metrics', () => {
    expect(() =>
      createDisruptionIncident(INITIAL_DISRUPTION_INCIDENTS, {
        corridorCode: 'HYD-VJA',
        highwayRef: 'NH-65',
        category: 'dense_fog',
        severity: 'low',
        headline: '   ',
        affectedKmMarker: 'KM 10',
        expectedClearMinutes: 20,
        affectedTripsCount: 1,
        activeDetourId: null,
        reportedBy: 'Tester',
      })
    ).toThrow();

    const created = createDisruptionIncident(INITIAL_DISRUPTION_INCIDENTS, {
      corridorCode: 'HYD-BLR',
      highwayRef: 'NH-44',
      category: 'vehicle_pileup',
      severity: 'critical',
      headline: 'Multi-vehicle lane block near Jadcherla',
      affectedKmMarker: 'KM 82',
      expectedClearMinutes: 120,
      affectedTripsCount: 6,
      activeDetourId: 'DET-HYD-BLR-01',
      reportedBy: 'Tester',
    });
    const summary = summarizeNetworkDisruptions([...INITIAL_DISRUPTION_INCIDENTS, created]);
    expect(summary.activeCount).toBe(4);
    expect(summary.criticalCount).toBe(2);
    expect(summary.totalAffectedTrips).toBeGreaterThanOrEqual(20);
  });

  it('checks MTWA eligibility and produces balanced crew assignments', () => {
    const fatigued = SAMPLE_CREW_POOL.find((c) => c.id === 'DRV-103')!;
    const nightSlot = SAMPLE_DUTY_SLOTS.find((s) => s.slotId === 'SL-03')!;
    const violations = evaluateCrewSlotEligibility(fatigued, nightSlot);
    expect(violations.length).toBeGreaterThanOrEqual(2);

    expect(computeCrewFairnessScore([30, 30, 30])).toBe(100);
    expect(computeCrewFairnessScore([10, 48, 12])).toBeLessThan(80);

    const roster = generateBalancedRoster(SAMPLE_CREW_POOL, SAMPLE_DUTY_SLOTS);
    expect(roster.assignedCount).toBe(SAMPLE_DUTY_SLOTS.length);
    expect(roster.fairnessScore).toBeGreaterThan(0);
  });

  it('renders interactive RouteDisruptionCommandPanel and switches advisory language', () => {
    render(<RouteDisruptionCommandPanel />);
    expect(screen.getByText(/Route Disruption Playbook/i)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'te' }));
    expect(screen.getByText(/గతిమార్గ్ హెచ్చరిక/)).toBeTruthy();

    fireEvent.change(screen.getByPlaceholderText('Incident summary...'), {
      target: { value: 'NH-65 diversion near Suryapet' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Add Alert to Feed' }));
    expect(screen.getAllByText('NH-65 diversion near Suryapet').length).toBeGreaterThanOrEqual(1);
  });
});
