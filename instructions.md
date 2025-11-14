# Billing Portal – Instructions

This repository contains the source code for **My Water Billing Portal**, a full-stack application built with Node.js, Express, Google Sheets, and a modern React front end. The system centralises monthly billing information for a water utility, allowing staff to review customer balances, capture payments, and push mobile money collection requests through the PayHero API.

The backend exposes a simple REST API that reads and writes from a Google Sheet. Billing data is treated as the source of truth and updates are appended back to the sheet so that non-technical staff can continue to work from Google Sheets if needed. The frontend consumes the API and provides a dashboard where agents can monitor key totals, review household balances, and log customer payments.

Key capabilities:

- Synchronise billing records from Google Sheets into the portal dashboard.
- Capture one-off billing entries directly from the portal (written back to the sheet).
- Initiate payment collection requests through PayHero, with callbacks recorded in the sheet for reconciliation.
- Provide a fast React-based UI optimised for laptops and tablets used by field officers.

To get started quickly refer to the following guides:

1. [Configuration Guide](configuration.md) – describes all environment variables, secrets, and external services.
2. [Development Notes](development-notes.md) – outlines local development workflows, project structure, and quality tooling.
3. [API Endpoints](api-endpoints.md) – documents the Express routes exposed by the backend.
4. [UI Guide](ui-guide.md) – explains the main components and flows implemented in the React app.

The repository also contains an [.env.example](.env.example) file to help you set up local credentials. Copy it to `.env` in the backend and provide your real values before running the server.
