# GatiMarg REST API & Security Architecture

## Local REST API (`server/`)

Run locally with `npm run api` (defaults to `http://localhost:4000`).

| Method | Path | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service liveness check |
| `GET` | `/api/stats` | Fleet, trip, booking, remittance & open incident KPIs |
| `GET` | `/api/corridors` | Highway corridor master records |
| `GET` | `/api/fleet` | Fleet registry with optional `fuelType` and `status` filters |
| `GET` | `/api/trips` | Scheduled trips with optional `corridor` filter |
| `GET` / `POST` | `/api/bookings` | List / create validated passenger seat bookings |
| `GET` / `POST` | `/api/remittances` | List / submit conductor ETM cash remittances with fraud cap |
| `GET` / `POST` | `/api/incidents` | List / report highway incidents |
| `GET` | `/api/backup` | Export full JSON snapshot |
| `POST` | `/api/restore` | Restore validated JSON snapshot |

## Security Controls

- **Sliding-window IP rate limiter** (`429 Too Many Requests` + `Retry-After`)
- **Strict CORS allowlist** & security response headers (`X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`)
- **Prototype-pollution-safe JSON parsing** and body byte-size limits (`64 KB` standard, `512 KB` restore)
- **Domain validators**: Indian bus registration format (`TS 09 UA 7788`), GSTIN, PNR, remittance variance cap (`₹50,000`)
- **Client resilience**: `AbortController` timeouts, exponential retry backoff, and offline mutation queue (`src/api/gatimargClient.ts`)
