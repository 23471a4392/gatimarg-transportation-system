import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DepotSludgeToxicityConsole } from '../src/components/workshop/DepotSludgeToxicityConsole';
import { LabourComplianceRegister } from '../src/components/staff/LabourComplianceRegister';

describe('SludgeToxicity & LabourCompliance UI', () => {
  it('filters sludge assay reports and toggles new assay form', () => {
    render(<DepotSludgeToxicityConsole />);
    expect(screen.getByText(/ETP Sludge Toxicity Assay/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /log sludge assay/i }));
    expect(screen.getByText(/Heavy Metals Assay/i)).toBeTruthy();
  });

  it('renders muster roll table and switches to add entry form', () => {
    render(<LabourComplianceRegister />);
    expect(screen.getByText(/Form T Muster Roll/i)).toBeTruthy();
    expect(screen.getByText('R. Anjaneyulu')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /add entry/i }));
    expect(screen.getByRole('button', { name: /record statutory muster entry/i })).toBeTruthy();
  });
});
