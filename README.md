# StockPilot

**Small business, in stock.** StockPilot is a lightweight inventory dashboard for independent retailers who need a clear view of products, quantities, reorder thresholds and stock movement.

> **Demo status:** The app is populated with fictional sample products and illustrative chart/history entries. Changes are saved to this browser's `localStorage` only. There is no backend, supplier integration, order sync or account system.

## Features

- Inventory overview with live product count, unit count, below-minimum count and calculated demo retail value.
- Create products with unique SKU, category, quantity, minimum stock, price and location.
- Record stock-in and stock-out movements; quantities and movement history update together.
- Prevent duplicate SKUs and stock-outs greater than available quantity.
- Automatic low-stock alerts at or below each product's minimum; dedicated review view.
- Search by product/SKU/category, category filter, low-quantity sort and CSV export.
- Responsive dashboard, resettable demo data, empty states and movement history.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

For checks and a production build:

```bash
npm test
npm run build
npm run preview
```

## Technology

React, TypeScript, Vite, Recharts, Lucide icons, CSS and Vitest. Data is browser-local; records do not synchronize across users or devices. No paid API, server or service is required.

## Architecture

- `src/main.tsx`: browser entry point.
- `src/App.tsx`: product CRUD creation, inventory rules, movement log, filters, alert calculations and CSV export.
- `src/style.css`: responsive UI system.
- `public/manus-routes.json`: single-page route declaration.
- `vite.config.ts`: Vite + React and GitHub Pages path configuration.

## Demo and deployment

No hosted demo has been configured yet. The GitHub Pages workflow is in `.github/workflows/deploy.yml`. After push, enable **Settings → Pages → GitHub Actions**. Expected URL: `https://<owner>.github.io/stockpilot/`. This is not a live demo until a successful deployment is verified.

The Pages build publishes static `dist` files. `localStorage` is not a durable inventory database and does not provide audit-grade business records, access controls or backups.

## Privacy and security

Use fictional data in the public demo. The app does not request credentials or send inventory data to a server. `.env` files are ignored. This MVP does not implement authentication, authorization, multi-location controls or server-side validation.

## Screenshots

Screenshots will be added only after the running app has been captured; no mock screenshot is represented as a real demo.

## License

MIT. See [LICENSE](LICENSE).
