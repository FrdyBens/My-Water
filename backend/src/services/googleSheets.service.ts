import { GoogleAuth } from 'google-auth-library';
import { google, sheets_v4 } from 'googleapis';
import env from '../config/env';
import { BillingRecord, CustomerRecord, PaymentRecord } from '../types/billing';

class GoogleSheetsService {
  private spreadsheetId = env.googleSpreadsheetId;
  private sheetName = env.googleSheetName;
  private auth = new GoogleAuth({
    credentials: {
      client_email: env.googleClientEmail,
      private_key: env.googlePrivateKey,
      project_id: env.googleProjectId
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets']
  });

  private async getSheetsClient(): Promise<sheets_v4.Sheets> {
    await this.auth.getClient();
    return google.sheets({ version: 'v4', auth: this.auth });
  }

  async getBillingRecords(): Promise<BillingRecord[]> {
    const sheets = await this.getSheetsClient();
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: this.spreadsheetId,
      range: `${this.sheetName}!A2:H`
    });

    const rows = (response.data.values ?? []) as string[][];
    return rows.map((row) => {
      const rawStatus = (row[7] ?? 'pending').toLowerCase();
      const status: BillingRecord['status'] = ['paid', 'pending', 'overdue'].includes(rawStatus)
        ? (rawStatus as BillingRecord['status'])
        : 'pending';
      return {
        customerId: row[0] ?? '',
        customerName: row[1] ?? '',
        serviceAddress: row[2] ?? '',
        meterNumber: row[3] ?? '',
        billingMonth: row[4] ?? '',
        amountDue: Number(row[5] ?? 0),
        dueDate: row[6] ?? '',
        status
      };
    });
  }

  async upsertBillingRecord(record: BillingRecord): Promise<void> {
    const sheets = await this.getSheetsClient();
    await sheets.spreadsheets.values.append({
      spreadsheetId: this.spreadsheetId,
      range: `${this.sheetName}!A:H`,
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[
          record.customerId,
          record.customerName,
          record.serviceAddress,
          record.meterNumber,
          record.billingMonth,
          record.amountDue,
          record.dueDate,
          record.status
        ]]
      }
    });
  }

  async logPayment(payment: PaymentRecord): Promise<void> {
    const sheets = await this.getSheetsClient();
    await sheets.spreadsheets.values.append({
      spreadsheetId: this.spreadsheetId,
      range: `${this.sheetName}!J:L`,
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[payment.customerId, payment.amountPaid, payment.reference]]
      }
    });
  }

  async getCustomers(): Promise<CustomerRecord[]> {
    const sheets = await this.getSheetsClient();
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: this.spreadsheetId,
      range: `${this.sheetName}!A2:C`
    });
    const rows = (response.data.values ?? []) as string[][];
    return rows.map((row) => ({
      customerId: row[0] ?? '',
      customerName: row[1] ?? '',
      serviceAddress: row[2] ?? ''
    }));
  }
}

export default new GoogleSheetsService();
