# DriveLedger
**A student FinTech prototype for vehicle emissions and financial scenario analysis**

DriveLedger is a team project from FAST-NUCES that explores how vehicle usage can be translated into estimated carbon emissions and potential cost differences. The goal is to make the relationship between mobility, environmental impact and financial decisions easier to understand.

## Interactive demo

[Open DriveLedger](https://driveledger-kh.netlify.app/) · [Direct production URL](https://preeminent-crumble-e5213d.netlify.app/)

The public demo includes a mileage-based simulator comparing petrol and electric vehicles. Changing annual mileage lets a reviewer explore the effect of assumptions on estimated CO₂ emissions and scenario-based costs. The guest dashboard supports vehicle scenarios, charts and downloadable PDF reports without creating an account.

## What the project demonstrates

- Translating vehicle and usage inputs into a financial and environmental comparison.
- Presenting numerical outputs through an interactive web dashboard.
- Exploring the intersection of sustainable finance, data analysis and product design.

## Interpretation and limitations

DriveLedger is an educational prototype, not a commercial tax or compliance service. The current production demo no longer displays unverified adoption, impact or savings counters. The simulator uses illustrative emission factors (petrol: 0.192 kg/km; EV: 0.05 kg/km) and a hypothetical PKR 500 per tonne carbon price. At 15,000 km, modeled petrol and EV emissions are 2.88 and 0.75 tonnes, respectively, giving a hypothetical cost difference of PKR 1,065. Outputs are estimates, not tax advice or independently validated compliance reports.

## Team

The prototype is a collaborative student project. Kamran Haider contributed to the project's strategy and vision as part of the founding team, alongside Muhammad Zikria and Hashir Ali. Individual technical contributions are not claimed here.

## Run locally

Use Node.js 24 with npm. From the repository root, install the locked dependencies and start the development server.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. At the default 15,000 km, the simulator should show a modeled annual cost difference of PKR 1,065. Choose **Explore demo** to try the guest dashboard. Refreshing the page clears the session.

## Check and build

After installing dependencies, run these commands in a second terminal or stop the development server first.

```sh
npm run lint
npm run build
npm run preview
```

Vite writes the static site to `dist/`. The preview command serves that build locally.

## Source and project context

This checkout includes the React application recovered from the original Netlify deployment and updated for the portfolio demo. The entry point is [src/main.jsx](src/main.jsx). The [carbon model](src/utils/carbonEngine.js) defines the vehicle data, emission factors and cost calculation.

The [project portfolio profile](RESUME.md) provides the current context for Kamran's work.
