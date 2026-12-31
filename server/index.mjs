import { createGatiMargServer } from './apiServer.mjs';

const PORT = Number(process.env.PORT || 4000);
const HOST = process.env.HOST || '0.0.0.0';
const RATE_LIMIT = Number(process.env.RATE_LIMIT_MAX_PER_MIN || 120);
const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? new Set(process.env.ALLOWED_ORIGINS.split(',').map((s) => s.trim()).filter(Boolean))
  : undefined;

const { server } = createGatiMargServer({
  rateLimitMaxPerMin: RATE_LIMIT,
  allowedOrigins,
});

server.listen(PORT, HOST, () => {
  console.log(`[gatimarg-api] Listening on http://${HOST}:${PORT}`);
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    console.log(`[gatimarg-api] Shutting down on ${signal}...`);
    server.close(() => process.exit(0));
  });
}
