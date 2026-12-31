import { handleFleetWorkerRequest } from './fleetComputeHandlers';
import type { FleetWorkerRequest } from './fleetWorkerProtocol';

interface WorkerScopeLike {
  onmessage: ((event: { data: unknown }) => void) | null;
  postMessage: (msg: unknown) => void;
}

const scope = globalThis as unknown as WorkerScopeLike;
if (typeof scope.postMessage === 'function') {
  scope.onmessage = (event) => {
    const req = event.data as FleetWorkerRequest | null;
    if (!req || typeof req !== 'object' || typeof req.id !== 'string') return;
    scope.postMessage(handleFleetWorkerRequest(req));
  };
}
