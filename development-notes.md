# Development Notes

The repository is split into two workspaces: `backend/` (Node.js + Express + TypeScript) and `frontend/` (React + Vite + TypeScript). Each workspace has its own `package.json` and tooling. Run all commands from within the relevant folder.

## Prerequisites

- Node.js 20+
- pnpm, npm, or yarn (examples below use `npm`).
- A Google Cloud service account with access to the billing spreadsheet.
- A PayHero sandbox account if you want to exercise payment flows.

## Backend workflow

```bash
cd backend
npm install
npm run dev
```

The development server listens on the port defined by the `PORT` environment variable (defaults to 3000). The entry point is [`src/index.ts`](backend/src/index.ts) which wires global middleware, health check, and feature routers.

Code organisation:

- `src/config` – environment bootstrap and future configuration helpers.
- `src/services` – integrations with Google Sheets and PayHero.
- `src/controllers` – request validation and orchestration logic.
- `src/routes` – Express routers grouped by feature.
- `src/types` – shared TypeScript definitions.

`npm run build` compiles TypeScript to `dist/` and `npm start` runs the compiled output. `npm run lint` executes ESLint for static analysis.

## Frontend workflow

```bash
cd frontend
npm install
npm run dev
```

Vite serves the React application on http://localhost:5173 and proxies API calls to the backend. The UI uses React Query for data fetching, and the component library lives inside `src/components`.

Run `npm run build` to produce an optimised production bundle in `frontend/dist` and `npm run preview` to test the compiled build locally.

## Testing strategy

Automated tests are not included in this initial scaffold. The recommended approach is to add Jest + React Testing Library for the frontend and Vitest or Jest for the backend. For backend integration tests, consider using the [@google-cloud/local-auth](https://www.npmjs.com/package/@google-cloud/local-auth) package with a mock spreadsheet or stub the Google Sheets service.

## Git hooks and formatting

No commit hooks are configured by default. Feel free to add Prettier or Husky if consistent formatting is required for your workflow. The TypeScript configuration enforces `strict` type-checking, so TypeScript compilation will surface most common issues.
