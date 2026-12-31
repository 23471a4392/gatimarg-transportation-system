# GatiMarg Deployment & Operations Runbook

## Local Setup

```bash
npm ci
npm run dev       # Vite dev server on http://localhost:5173
npm run api       # Optional REST API on http://localhost:4000
```

## Production Verification

```bash
npx tsc --noEmit
npm test
npm run build
npm run preview
```

## Docker Deployment

```bash
docker compose up --build -d
```

- Web UI served by hardened Nginx on `http://localhost:8080` with CSP, `X-Frame-Options: DENY`, `nosniff`, and `/api/` reverse proxy.
- REST API container listens on `http://localhost:4000`.
