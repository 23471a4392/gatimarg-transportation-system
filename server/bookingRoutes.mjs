import { readJsonBody, sendJson } from './securityMiddleware.mjs';
import {
  validateBookingPayload,
  validateIncidentPayload,
  validateRemittancePayload,
} from './validation.mjs';

export async function handleBookingRoutes(pathname, method, req, store, res) {
  if (pathname === '/api/bookings' && method === 'GET') {
    sendJson(res, 200, { bookings: store.getBookings() });
    return true;
  }

  if (pathname === '/api/bookings' && method === 'POST') {
    const body = await readJsonBody(req);
    const check = validateBookingPayload(body);
    if (!check.ok) {
      sendJson(res, 400, { error: check.error });
      return true;
    }
    const created = store.addBooking(check.value);
    sendJson(res, 201, { booking: created });
    return true;
  }

  if (pathname === '/api/remittances' && method === 'GET') {
    sendJson(res, 200, { remittances: store.getRemittances() });
    return true;
  }

  if (pathname === '/api/remittances' && method === 'POST') {
    const body = await readJsonBody(req);
    const check = validateRemittancePayload(body);
    if (!check.ok) {
      sendJson(res, 400, { error: check.error });
      return true;
    }
    const created = store.addRemittance(check.value);
    sendJson(res, 201, { remittance: created });
    return true;
  }

  if (pathname === '/api/incidents' && method === 'GET') {
    sendJson(res, 200, { incidents: store.getIncidents() });
    return true;
  }

  if (pathname === '/api/incidents' && method === 'POST') {
    const body = await readJsonBody(req);
    const check = validateIncidentPayload(body);
    if (!check.ok) {
      sendJson(res, 400, { error: check.error });
      return true;
    }
    const created = store.addIncident(check.value);
    sendJson(res, 201, { incident: created });
    return true;
  }

  return false;
}
