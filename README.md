# GatiMarg — Enterprise Intercity Bus Transportation Management System

**GatiMarg** is a comprehensive, multi-role intercity bus fleet, depot, dispatch, safety, cargo, finance, and passenger operations platform built with React, TypeScript, Vite, and Tailwind CSS — modeled around Indian interstate highway operations (MoRTH, AIS-140, Parivahan, FASTag/NETC, CIRT, CPCB, GST SAC 9964).

**Repository:** https://github.com/23471a4392/gatimarg-transportation-system

## Key Modules

- **Operations & Dispatch:** Live highway radar, weather & fog advisories, deadhead ferry optimization, toll VIP exemptions, accident blackspot geofencing, breakdown rescue & towing.
- **Safety, Compliance & Crew:** Crew roster, CIRT 6-DOF training academy, fatigue risk (FRMS), biometric sleep/HRV kiosk, CCTV surveillance & SOS, RTO interstate border permits, motor insurance & PUC.
- **Workshop & Depot Sustainability:** Workshop job cards, oil spectrometry lab, wheel nut torque & ultrasonic NDT, scrap auction & EPR recycling, automated wash gantry, ETP & sludge toxicity, EV charging SCADA, rooftop solar sub-metering.
- **Cargo, Finance & Commercial:** Parcel/freight waybills, smart RFID luggage weighbridge, lost property vault & courier dispatch, conductor ETM simulator, cash drop vault & armored CIT transit, FASTag NPCI disputes, fleet asset depreciation & EMI, terminal concessionaires, GST & e-way bills, corporate charter quotations.
- **Passenger Experience:** Interactive seat/berth booking, live journey radar, e-ticket & GST invoice modals, GatiMiles loyalty portal, consumer grievance ombudsman, pet & guide-dog transit compliance.

## Dependencies

- **Runtime:** React 18.3, React DOM 18.3, React Router 6.30, Lucide React, `clsx`, `tailwind-merge`
- **Build & Tooling:** Vite 6.4, TypeScript 5.9, Tailwind CSS 3.4, PostCSS, Autoprefixer
- **Testing:** Vitest 3, Testing Library (`@testing-library/react`, `@testing-library/jest-dom`), `jsdom`, `@vitest/coverage-v8`
- **Backend API (local):** Zero-dependency Node.js HTTP REST server (`server/index.mjs`)

## Installation

```bash
git clone https://github.com/23471a4392/gatimarg-transportation-system.git
cd gatimarg-transportation-system
npm ci
```

## Build

```bash
npx tsc --noEmit
npm run build
```

## Run

```bash
# Development server (Vite)
npm run dev

# Production preview
npm run preview

# Local Node REST API server (in a separate terminal)
npm run api
```

### Run with Docker

```bash
docker build -t gatimarg-web .
docker run -p 8080:80 gatimarg-web

# Or via Docker Compose
docker compose up --build -d
```

## Testing & Coverage

```bash
npm test
npm run test:coverage
```

## Usage

1. Start the application with `npm run dev` (or `npm start`) and open `http://localhost:5173`.
2. Sign in with any role persona on the Login page (`CEO`, `Admin`, `Manager`, `Conductor`, `Driver`, `Receptionist`, `Operator`, or `Customer`).
3. Explore operational dashboards across dispatch, depot maintenance, safety audits, EV/solar SCADA, cargo, finance, compliance, and passenger booking flows.

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/API_AND_SECURITY.md](docs/API_AND_SECURITY.md), [docs/TESTING_STRATEGY.md](docs/TESTING_STRATEGY.md), and [GATIMARG_PROGRESS.md](GATIMARG_PROGRESS.md).
