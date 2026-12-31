# GatiMarg System Architecture

## Application Layers

1. **Role-Based Dashboards (`src/components/`)** — Dedicated consoles for `CEO`, `Admin`, `Manager`, `Conductor`, `Driver`, `Receptionist`, `Operator`, and `Customer`.
2. **Domain Services & Types (`src/services/`, `src/types/`)** — 70+ specialized Indian transit modules covering dispatch, safety, compliance, workshop, EV/solar SCADA, cargo, finance, HR, charters, and passenger journeys.
3. **Analytics & Workers (`src/analytics/`, `src/workers/`)** — Pure KPI engines (EPKM, CPKM, OR, break-even occupancy, fuel/EV efficiency, SLA grading, fare elasticity) and off-main-thread compute handlers.
4. **Platform Resilience (`src/security/`, `src/auth/`, `src/pwa/`, `src/perf/`, `src/a11y/`, `src/i18n/`)** — WebCrypto PBKDF2-SHA256 vault, sanitizer & signed envelopes, Service Worker & offline sync queue, LRU/pool/scheduler utilities, WCAG 2.1 AA helpers, and EN/TE/HI localization.
5. **Local REST API (`server/`)** — Zero-dependency Node.js HTTP server (`npm run api`) with sliding-window rate limiting, payload validators, and backup/restore snapshots.
