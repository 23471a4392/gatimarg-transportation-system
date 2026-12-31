import { sendJson } from './securityMiddleware.mjs';

export function handleFleetRoutes(pathname, method, url, store, res) {
  if (method === 'GET' && pathname === '/api/corridors') {
    sendJson(res, 200, { corridors: store.getCorridors() });
    return true;
  }

  if (method === 'GET' && pathname === '/api/fleet') {
    const fuelFilter = (url.searchParams.get('fuelType') || '').toUpperCase();
    const statusFilter = (url.searchParams.get('status') || '').toUpperCase();
    const items = store.getFleet().filter((bus) => {
      if (fuelFilter && bus.fuelType !== fuelFilter) return false;
      if (statusFilter && bus.status !== statusFilter) return false;
      return true;
    });
    sendJson(res, 200, { fleet: items, total: items.length });
    return true;
  }

  if (method === 'GET' && pathname === '/api/trips') {
    const corridor = (url.searchParams.get('corridor') || '').toUpperCase();
    const trips = store.getTrips().filter((t) => (!corridor ? true : t.corridor === corridor));
    sendJson(res, 200, { trips, total: trips.length });
    return true;
  }

  return false;
}
