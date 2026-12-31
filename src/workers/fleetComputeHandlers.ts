import type {
  CorridorPnlInput,
  CorridorPnlOutput,
  FleetWorkerRequest,
  FleetWorkerResponse,
} from './fleetWorkerProtocol';

export function computeCorridorPnl(input: CorridorPnlInput): CorridorPnlOutput {
  const totalExpenseInr =
    input.fuelCostInr + input.tollCostInr + input.crewAllowanceInr + input.maintenanceCostInr;
  const netProfitInr = input.revenueInr - totalExpenseInr;
  const operatingMarginPct =
    input.revenueInr > 0 ? Math.round((netProfitInr / input.revenueInr) * 1000) / 10 : 0;
  return { totalExpenseInr, netProfitInr, operatingMarginPct };
}

export function computeFuelVariance(expectedLitres: number, actualLitres: number, rateInr = 98) {
  const varianceLitres = Math.round((actualLitres - expectedLitres) * 100) / 100;
  return {
    varianceLitres,
    costImpactInr: Math.round(varianceLitres * rateInr),
    flagAlert: varianceLitres > 8,
  };
}

export function computeGstSac9964(baseFareInr: number, isInterstate = true) {
  const safeBase = Math.max(0, baseFareInr);
  const totalGst = Math.round(safeBase * 0.05 * 100) / 100;
  return {
    sacCode: '9964',
    baseFareInr: safeBase,
    cgstInr: isInterstate ? 0 : Math.round((totalGst / 2) * 100) / 100,
    sgstInr: isInterstate ? 0 : Math.round((totalGst / 2) * 100) / 100,
    igstInr: isInterstate ? totalGst : 0,
    grandTotalInr: Math.round((safeBase + totalGst) * 100) / 100,
  };
}

export function handleFleetWorkerRequest(req: FleetWorkerRequest): FleetWorkerResponse {
  try {
    if (req.task === 'corridor-pnl') {
      return { id: req.id, ok: true, result: computeCorridorPnl(req.payload as CorridorPnlInput) };
    }
    if (req.task === 'fuel-variance') {
      const p = req.payload as { expectedLitres: number; actualLitres: number; rateInr?: number };
      return { id: req.id, ok: true, result: computeFuelVariance(p.expectedLitres, p.actualLitres, p.rateInr) };
    }
    if (req.task === 'gst-sac9964') {
      const p = req.payload as { baseFareInr: number; isInterstate?: boolean };
      return { id: req.id, ok: true, result: computeGstSac9964(p.baseFareInr, p.isInterstate) };
    }
    return { id: req.id, ok: false, error: `Unknown task: ${String(req.task)}` };
  } catch (err) {
    return { id: req.id, ok: false, error: err instanceof Error ? err.message : 'Worker error' };
  }
}
