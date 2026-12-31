import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  buildBoardingPassVerificationToken,
  createDefaultShiftHandoverChecklist,
  evaluateHandoverReadiness,
  renderPrintableBoardingPassText,
} from '../src/services/dispatchDocumentEngine';
import { ShiftHandoverChecklistPanel } from '../src/components/safety/ShiftHandoverChecklistPanel';

describe('ShiftHandoverChecklist & Printable Boarding Pass', () => {
  it('generates deterministic boarding pass tokens and evaluates mandatory readiness', () => {
    const sample = {
      pnr: 'PNR-2026-1111',
      passengerName: 'A. Rao',
      tripCode: 'HYD-VJA-01',
      busNumber: 'TS 09 UA 7788',
      origin: 'Hyderabad',
      destination: 'Vijayawada',
      seatNumber: 'U-02',
      departureClock: '21:30',
      reportingClock: '21:00',
      boardingPoint: 'MGBS',
      fareInr: 1000,
      gstInr: 50,
      totalInr: 1050,
      journeyDate: '2026-12-31',
    };
    const token = buildBoardingPassVerificationToken(sample);
    expect(token).toMatch(/^GM-BP-[0-9A-F]{8}$/);
    expect(renderPrintableBoardingPassText(sample)).toContain(token);

    const list = createDefaultShiftHandoverChecklist();
    expect(evaluateHandoverReadiness(list).readyForDispatch).toBe(false);
    const allDone = list.map((i) => ({ ...i, verified: true }));
    expect(evaluateHandoverReadiness(allDone).readyForDispatch).toBe(true);
  });

  it('toggles verification items and previews printable boarding pass', () => {
    render(<ShiftHandoverChecklistPanel />);
    expect(screen.getByText('HOLD')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /verify all/i }));
    expect(screen.getByText('CLEARED')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /preview pass/i }));
    expect(screen.getByText(/E-BOARDING PASS/)).toBeTruthy();
  });
});
