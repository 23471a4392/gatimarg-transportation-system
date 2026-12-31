import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ParcelFranchiseNetworkManager } from '../src/components/cargo/ParcelFranchiseNetworkManager';
import { CrewKitInventoryManager } from '../src/components/inventory/CrewKitInventoryManager';

describe('ParcelFranchise & CrewKitInventory UI', () => {
  it('displays franchise agents, settles pending NEFT payout, and views manifests', () => {
    render(<ParcelFranchiseNetworkManager />);
    expect(screen.getByText(/Parcel Franchise Network/i)).toBeTruthy();
    const settleBtns = screen.getAllByRole('button', { name: /approve neft payout/i });
    fireEvent.click(settleBtns[0]);
    fireEvent.click(screen.getByRole('button', { name: /manifests/i }));
    expect(screen.getByText(/HPM-2026-8841/)).toBeTruthy();
  });

  it('issues stock items and displays low-stock alerts', () => {
    render(<CrewKitInventoryManager />);
    expect(screen.getByText(/RFID Sleeper Linen Store/i)).toBeTruthy();
    fireEvent.click(screen.getAllByRole('button', { name: /issue 1/i })[0]);
    expect(screen.getByText(/139/)).toBeTruthy();
  });
});
