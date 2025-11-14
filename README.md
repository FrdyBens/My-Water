# My Water Billing Portal

A full-stack billing portal for water utilities. The backend uses Node.js, Express, and Google Sheets for persistence, while the frontend is a React dashboard built with Vite. Agents can review monthly bills, log payments, and trigger PayHero STK pushes.

## Project structure

```
My-Water/
├── backend/        # Express + TypeScript API server
├── frontend/       # React + Vite single-page application
├── api-endpoints.md
├── configuration.md
├── development-notes.md
├── instructions.md
└── ui-guide.md
```

## Getting started

1. Install dependencies for each workspace:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```
2. Configure environment variables for the backend (`cp .env.example backend/.env` and fill in secrets).
3. Start the backend server:
   ```bash
   cd backend
   npm run dev
   ```
4. In a separate terminal, start the frontend:
   ```bash
   cd frontend
   npm run dev
   ```
5. Open http://localhost:5173 to access the dashboard.

## Documentation

- [Configuration Guide](configuration.md)
- [Development Notes](development-notes.md)
- [API Endpoints](api-endpoints.md)
- [UI Guide](ui-guide.md)

## License

This project is provided as-is for demonstration purposes. Adapt it to your organisation's policies before deploying to production.
