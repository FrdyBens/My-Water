# UI Guide

The frontend is a Vite + React + TypeScript application. The design aims to be lightweight and tablet-friendly for field agents while still providing quick access to billing data.

## Layout

- `App.tsx` – top-level page that orchestrates data fetching and renders the dashboard.
- The layout is a single-page dashboard with a header, summary cards, and a billing table.
- Global styles are defined in [`src/styles.css`](frontend/src/styles.css) and use CSS variables for basic branding.

## Data fetching

- `hooks/useBillingData.ts` uses React Query to fetch billing records from `GET /api/billing`.
- Customer data for the payment form is loaded lazily when the Payments drawer opens.
- React Query caches responses for 60 seconds to avoid hitting Google Sheets on every navigation.

## Components

| Component | Responsibility |
| --- | --- |
| `BillingTable` | Renders the billing records in a responsive table with status badges. |
| `StatusBadge` | Displays pill-shaped badges for `pending`, `paid`, or `overdue` statuses. |
| `SummaryCards` | Shows aggregated totals for total billed, paid, pending, and overdue. |
| `PaymentsDrawer` | A slide-over panel used to log payments and trigger PayHero STK pushes. |

## Payments flow

1. The user clicks **Log payment**, opening the drawer.
2. The drawer fetches customer names from `/api/billing/customers` and populates a dropdown.
3. On submission the form posts to `/api/payments`, converting the `datetime-local` value to an ISO timestamp expected by the backend.
4. The drawer closes automatically once the backend acknowledges the request.

## Accessibility considerations

- Semantic table markup is used with `<table role="grid">` for screen-reader support.
- The payment drawer uses `role="dialog"` and `aria-modal="true"` attributes.
- Buttons use descriptive text (no icons without labels).

## Styling

The design uses custom CSS instead of a component framework to keep the dependency footprint minimal. For production usage consider integrating Tailwind or another design system that matches your organisation's branding.
