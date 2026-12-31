export type FleetComputeTask = 'corridor-pnl' | 'fuel-variance' | 'gst-sac9964';

export interface FleetWorkerRequest<T = unknown> {
  id: string;
  task: FleetComputeTask;
  payload: T;
}

export type FleetWorkerResponse<T = unknown> =
  | { id: string; ok: true; result: T }
  | { id: string; ok: false; error: string };

export interface CorridorPnlInput {
  revenueInr: number;
  fuelCostInr: number;
  tollCostInr: number;
  crewAllowanceInr: number;
  maintenanceCostInr: number;
}

export interface CorridorPnlOutput {
  totalExpenseInr: number;
  netProfitInr: number;
  operatingMarginPct: number;
}
