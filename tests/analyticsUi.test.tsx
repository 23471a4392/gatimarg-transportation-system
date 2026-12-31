import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FleetAnalyticsLab } from '../src/components/ceo/FleetAnalyticsLab';
import { FareElasticitySimulator } from '../src/components/pricing/FareElasticitySimulator';

describe('Executive Analytics & Pricing UI Components', () => {
  it('renders FleetAnalyticsLab KPIs and corridor rankings', () => {
    render(<FleetAnalyticsLab />);
    expect(screen.getByText(/Executive Fleet KPI/i)).toBeTruthy();
    expect(screen.getByText(/NH-65/)).toBeTruthy();
    expect(screen.getByText(/Powertrain Efficiency Audit/i)).toBeTruthy();
  });

  it('renders FareElasticitySimulator with interactive pricing controls', () => {
    render(<FareElasticitySimulator />);
    expect(screen.getByText(/Dynamic Fare Elasticity/i)).toBeTruthy();
    expect(screen.getByText(/Adjusted Fare/i)).toBeTruthy();
  });
});
