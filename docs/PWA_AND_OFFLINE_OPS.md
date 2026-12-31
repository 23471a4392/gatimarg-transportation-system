# GatiMarg PWA, Offline Depot Operations & Fleet Workers

- **`public/manifest.webmanifest` & `src/pwa/installPrompt.ts`** — Installable depot tablet & conductor web app with launch shortcuts (`/manager`, `/conductor`, `/customer`).
- **`public/sw.js` & `src/pwa/serviceWorkerManager.ts`** — Versioned cache (`gatimarg-v1.0.0`), network-first `/api/` caching with offline `503` fallback, and cache-first app-shell assets.
- **`src/pwa/offlineQueue.ts` & `src/pwa/connectivityMonitor.ts`** — Idempotent offline sync queue for bookings, cash remittances, incidents, and inspections plus online/offline reactivity.
- **`src/workers/`** — Off-main-thread calculations for corridor P&L margins, fuel variance alerts, and GST SAC 9964 tax splits (CGST/SGST vs IGST).
