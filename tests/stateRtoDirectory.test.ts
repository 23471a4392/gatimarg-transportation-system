import { describe, expect, it } from 'vitest';
import { STATE_RTO_DIRECTORY, estimateInterstatePermitTax, lookupStateRto } from '../src/services/stateRtoDirectory';

describe('StateRtoDirectory', () => {
  it('looks up state metadata and computes interstate AITP tax', () => {
    expect(STATE_RTO_DIRECTORY.length).toBe(10);
    expect(lookupStateRto('TS')?.capitalRto).toBe('TS09');
    expect(lookupStateRto('Karnataka')?.stateCode).toBe('KA');
    expect(estimateInterstatePermitTax(['TS', 'AP'], 2)).toBe(5500);
  });
});
