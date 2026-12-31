# GatiMarg Performance & Fleet Analytics

- **`src/perf/`** — `LruCache` (TTL + hit/miss/eviction metrics), bounded `ObjectPool<T>`, and priority-ordered `BudgetedTaskScheduler`.
- **`src/analytics/`** — `fleetKpiEngine` (Load Factor, EPKM, CPKM, Utilization, Operating Ratio), `corridorProfitability` (break-even occupancy & rankings), `fuelEfficiencyAudit` (diesel km/L + EV kWh/km + CO2 savings), `slaComplianceTracker` (punctuality grades), and `fareElasticity` (surge/discount simulation).
- **UI Panels** — `FleetAnalyticsLab.tsx` and `FareElasticitySimulator.tsx`.
