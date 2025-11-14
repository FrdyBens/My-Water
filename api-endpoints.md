# API Endpoints

The backend exposes REST endpoints under the `/api` namespace. All responses are JSON. Errors follow the shape `{ "message": string, "details"?: any }`.

## Health check

- `GET /health`
  - Returns `{ status: "ok", environment: string }` when the server is running.

## Billing

- `GET /api/billing`
  - Fetches billing records from Google Sheets.
  - Response
    ```json
    {
      "records": [
        {
          "customerId": "C001",
          "customerName": "Jane Doe",
          "serviceAddress": "Kasarani, Nairobi",
          "meterNumber": "A1234",
          "billingMonth": "May 2024",
          "amountDue": 1200,
          "dueDate": "2024-05-31",
          "status": "pending"
        }
      ]
    }
    ```

- `POST /api/billing`
  - Creates a new billing record in Google Sheets. The record is appended to the sheet.
  - Request body
    ```json
    {
      "customerId": "C001",
      "customerName": "Jane Doe",
      "serviceAddress": "Kasarani, Nairobi",
      "meterNumber": "A1234",
      "billingMonth": "May 2024",
      "amountDue": 1200,
      "dueDate": "2024-05-31",
      "status": "pending"
    }
    ```

- `GET /api/billing/customers`
  - Returns a simplified customer list that can be used to populate dropdowns when logging payments.

## Payments

- `POST /api/payments`
  - Records a payment in the Google Sheet. When `paymentMethod` is `mpesa`, the backend also initiates a PayHero STK push.
  - Request body
    ```json
    {
      "customerId": "C001",
      "amountPaid": 1200,
      "reference": "254700123456",
      "paymentMethod": "mpesa",
      "paidAt": "2024-05-17T12:30:00.000Z",
      "billingMonth": "May 2024"
    }
    ```
  - Response when M-PESA is used: `{ "message": "Payment initiated", "response": { ...PayHero response... } }`
  - Response for other methods: `{ "message": "Payment recorded" }`

- `POST /api/payments/callback`
  - Endpoint to receive PayHero callbacks. The payload is logged to the sheet and `{ "message": "Callback received" }` is returned.

## Error handling

Any unhandled error returns HTTP 500 with the error message. Validation errors respond with HTTP 400.
