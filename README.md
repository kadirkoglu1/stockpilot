# StockPilot

**Small business, in stock.** StockPilot is a lightweight inventory dashboard for independent retailers who need a clear view of products, quantities, reorder thresholds and movement.

> **Demo status:** The initial catalog and history are fictional illustrative data. Updates are stored in this browser's `localStorage`. There is no backend, supplier integration, order sync or account system.

![StockPilot inventory dashboard screenshot](screenshots/stockpilot-dashboard.png)

## Features

- Inventory overview with product count, units, below-minimum count and calculated demo retail value.
- Add products with SKU, category, quantity, minimum stock, price and location.
- Record stock-in and stock-out movements; quantities and movement history update together.
- Reject duplicate SKUs and stock-outs above available quantity.
- Low-stock warnings at or below the minimum quantity, plus a dedicated review view.
- Search by name/SKU/category, category filter, low-quantity sort and CSV export.
- Responsive dashboard, resettable demo data, empty states and stock-movement history.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm ci
npm run dev
```

```bash
npm test
npm run build
npm run preview
```

## Technology and architecture

React, TypeScript, Vite, Recharts, Lucide icons, CSS and Vitest. Data is browser-local; records do not synchronize across devices. No paid API, backend or external service is required.

- `src/main.tsx`: browser entry point.
- `src/App.tsx`: product creation, stock rules, movement log, filters, alerts and CSV export.
- `src/style.css`: responsive interface.
- `public/manus-routes.json`: single-page route declaration.
- `vite.config.ts`: Vite + React and Pages path configuration.
- `screenshots/`: capture from a local production preview.

## Demo and deployment

The GitHub Pages workflow is in `.github/workflows/deploy.yml`. Production build passed locally, but **the live deployment is pending because GitHub Pages has not been enabled on this repository**. The first workflow reached `deploy-pages` and received a 404 for an unenabled Pages site. Enable it at **Settings → Pages → Build and deployment → GitHub Actions**; subsequent pushes to `main` publish `dist`. Expected URL: `https://kadirkoglu1.github.io/stockpilot/`. This is not yet a live-demo claim.

`localStorage` is not a durable inventory database and provides no audit-grade controls, access management or backups.

## Privacy and security

Use fictional data in the public demo. The app does not send inventory to a server or request credentials. `.env` files are ignored. Authentication, authorization and server-side validation are not implemented.

## License

MIT. See [LICENSE](LICENSE).
