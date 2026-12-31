# GatiMarg Testing Strategy

## Tooling

- **Vitest 3** (`vitest.config.ts`) + **Testing Library** (`@testing-library/react`, `@testing-library/jest-dom`) + **v8 coverage** (`@vitest/coverage-v8`).
- Run `npm test` for full suite execution and `npm run test:coverage` for coverage reports.

## Test Domains

- Security sanitizer, WebCrypto PBKDF2 auth, signed envelopes, session TTL/lockout
- Node REST API rate limiter, payload validation, store snapshots, retry client
- PWA manifest, install prompt, Service Worker manager, offline queue, connectivity monitor
- Fleet compute worker handlers, LRU cache, object pool, priority task scheduler
- Fleet KPI, profitability, fuel/EV efficiency, SLA compliance, fare elasticity engines
- WCAG 2.1 contrast, live announcer, focus trap, shortcut registry, EN/TE/HI parity
- Domain services & UI panels across cargo, HR, workshop, safety, routes, finance, and passenger tools
