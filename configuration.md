# Configuration Guide

The billing portal relies on Google Cloud credentials, the PayHero API, and application-level secrets. All configuration is done through environment variables loaded via [`backend/src/config/env.ts`](backend/src/config/env.ts). Create a `.env` file in the `backend/` directory using the template below.

```
PORT=3000
NODE_ENV=development
APP_BASE_URL=http://localhost:3000
SESSION_SECRET=super_secret_value

ADMIN_DEFAULT_EMAIL=admin@example.com
ADMIN_DEFAULT_PASSWORD=change_me_now

GOOGLE_PROJECT_ID=your-google-project-id
GOOGLE_CLIENT_EMAIL=service@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n
GOOGLE_SPREADSHEET_ID=sheet-id
GOOGLE_SHEET_NAME=Billing
GOOGLE_SHEET_TIMEZONE=Africa/Nairobi

PAYHERO_API_KEY=payhero_api_key
PAYHERO_BASE_URL=https://api.payhero.co.ke
PAYHERO_SHORTCODE=123456
PAYHERO_CALLBACK_URL=https://your-domain.com/payhero/callback
```

## Variable reference

| Variable | Description |
| --- | --- |
| `PORT` | The port used by the Express server. |
| `NODE_ENV` | Execution environment (`development`, `production`, or `test`). |
| `APP_BASE_URL` | The base URL exposed to the frontend; used for CORS and external links. |
| `SESSION_SECRET` | Secret used to sign sessions or JWTs if required later. |
| `GOOGLE_PROJECT_ID` | Google Cloud project that hosts the Sheets API service account. |
| `GOOGLE_CLIENT_EMAIL` | Service account email with permissions to edit the billing sheet. |
| `GOOGLE_PRIVATE_KEY` | Service account private key; escape newlines with `\n`. |
| `GOOGLE_SPREADSHEET_ID` | ID of the spreadsheet that stores billing data. |
| `GOOGLE_SHEET_NAME` | Sheet tab used for billing information (default `Billing`). |
| `GOOGLE_SHEET_TIMEZONE` | Timezone for date/time conversions when writing back to Sheets. |
| `PAYHERO_API_KEY` | Bearer token used to authenticate requests to PayHero. |
| `PAYHERO_BASE_URL` | PayHero API base URL. |
| `PAYHERO_SHORTCODE` | PayHero shortcode to bill customers. |
| `PAYHERO_CALLBACK_URL` | Public endpoint where PayHero sends payment confirmations. |

The backend will throw an error on start-up if any of the required environment variables are missing. For testing, create a `.env.test` file with mock values.
