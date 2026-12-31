import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NationalNetworkCommandHub } from '../src/components/dispatch/NationalNetworkCommandHub';
import { PassengerSupportToolsPanel } from '../src/components/passengers/PassengerSupportToolsPanel';

describe('NetworkCommandHub & PassengerSupportToolsPanel UI', () => {
  it('switches tabs across corridors, depots, compliance, and pricing', () => {
    render(<NationalNetworkCommandHub />);
    expect(screen.getByText(/National Intercity Network/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /depots/i }));
    expect(screen.getByText(/Approved Intercity Coach Catalog/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /compliance/i }));
    expect(screen.getByText(/Emergency Helplines/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /pricing/i }));
    expect(screen.getByText(/Dynamic Seasonal Fare Calculator/i)).toBeTruthy();
  });

  it('switches EN/TE/HI locale and displays cancellation refund estimate', () => {
    render(<PassengerSupportToolsPanel />);
    expect(screen.getByText(/Cancellation Refund Estimator/i)).toBeTruthy();
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'te' } });
    expect(screen.getByText(/గతిమార్గ్/)).toBeTruthy();
  });
});
