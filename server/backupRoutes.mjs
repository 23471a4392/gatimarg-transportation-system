import { readJsonBody, sendJson } from './securityMiddleware.mjs';

export async function handleBackupRoutes(pathname, method, req, store, res) {
  if (method === 'GET' && pathname === '/api/health') {
    sendJson(res, 200, { status: 'ok', service: 'gatimarg-api', timestamp: new Date().toISOString() });
    return true;
  }

  if (method === 'GET' && pathname === '/api/stats') {
    sendJson(res, 200, { stats: store.getStats() });
    return true;
  }

  if (method === 'GET' && pathname === '/api/backup') {
    sendJson(res, 200, store.exportSnapshot());
    return true;
  }

  if (method === 'POST' && pathname === '/api/restore') {
    const body = await readJsonBody(req, 512 * 1024);
    try {
      const stats = store.restoreSnapshot(body.snapshot || body);
      sendJson(res, 200, { restored: true, stats });
    } catch (err) {
      sendJson(res, 400, { error: err.message });
    }
    return true;
  }

  return false;
}
