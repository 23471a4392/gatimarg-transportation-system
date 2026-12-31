import http from 'node:http';
import { applySecurityHeaders, createRateLimiter, sendJson } from './securityMiddleware.mjs';
import { FleetApiStore } from './store.mjs';
import { handleFleetRoutes } from './fleetRoutes.mjs';
import { handleBookingRoutes } from './bookingRoutes.mjs';
import { handleBackupRoutes } from './backupRoutes.mjs';

export function createGatiMargServer({
  store = new FleetApiStore(),
  rateLimitMaxPerMin = 120,
  allowedOrigins,
} = {}) {
  const checkRate = createRateLimiter({ maxRequests: rateLimitMaxPerMin, windowMs: 60_000 });

  const server = http.createServer(async (req, res) => {
    const origin = req.headers.origin;
    applySecurityHeaders(res, origin, allowedOrigins);

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }

    const clientIp = req.socket?.remoteAddress || 'local';
    const limit = checkRate(clientIp);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSec));
      sendJson(res, 429, { error: 'Rate limit exceeded', retryAfterSec: limit.retryAfterSec });
      return;
    }

    const url = new URL(req.url || '/', 'http://localhost');
    const pathname = url.pathname;
    const method = (req.method || 'GET').toUpperCase();

    try {
      if (await handleBackupRoutes(pathname, method, req, store, res)) return;
      if (handleFleetRoutes(pathname, method, url, store, res)) return;
      if (await handleBookingRoutes(pathname, method, req, store, res)) return;
      sendJson(res, 404, { error: 'Route not found', path: pathname });
    } catch (err) {
      const code = err?.statusCode || 500;
      sendJson(res, code, { error: err?.message || 'Internal server error' });
    }
  });

  return { server, store };
}
