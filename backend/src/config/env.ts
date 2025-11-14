import dotenv from 'dotenv';
import path from 'path';

const envFile = process.env.NODE_ENV === 'test' ? '.env.test' : '.env';
dotenv.config({ path: path.resolve(process.cwd(), envFile) });

type EnvConfig = {
  port: number;
  nodeEnv: string;
  appBaseUrl: string;
  sessionSecret: string;
  googleProjectId: string;
  googleClientEmail: string;
  googlePrivateKey: string;
  googleSpreadsheetId: string;
  googleSheetName: string;
  googleSheetTimezone: string;
  payheroApiKey: string;
  payheroBaseUrl: string;
  payheroShortcode: string;
  payheroCallbackUrl: string;
};

const requiredEnv = [
  'PORT',
  'NODE_ENV',
  'APP_BASE_URL',
  'SESSION_SECRET',
  'GOOGLE_PROJECT_ID',
  'GOOGLE_CLIENT_EMAIL',
  'GOOGLE_PRIVATE_KEY',
  'GOOGLE_SPREADSHEET_ID',
  'GOOGLE_SHEET_NAME',
  'GOOGLE_SHEET_TIMEZONE',
  'PAYHERO_API_KEY',
  'PAYHERO_BASE_URL',
  'PAYHERO_SHORTCODE',
  'PAYHERO_CALLBACK_URL'
] as const;

for (const key of requiredEnv) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

const env: EnvConfig = {
  port: Number(process.env.PORT ?? '3000'),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  appBaseUrl: process.env.APP_BASE_URL ?? 'http://localhost:3000',
  sessionSecret: process.env.SESSION_SECRET ?? 'change_me',
  googleProjectId: process.env.GOOGLE_PROJECT_ID ?? '',
  googleClientEmail: process.env.GOOGLE_CLIENT_EMAIL ?? '',
  googlePrivateKey: (process.env.GOOGLE_PRIVATE_KEY ?? '').replace(/\\n/g, '\n'),
  googleSpreadsheetId: process.env.GOOGLE_SPREADSHEET_ID ?? '',
  googleSheetName: process.env.GOOGLE_SHEET_NAME ?? 'Billing',
  googleSheetTimezone: process.env.GOOGLE_SHEET_TIMEZONE ?? 'UTC',
  payheroApiKey: process.env.PAYHERO_API_KEY ?? '',
  payheroBaseUrl: process.env.PAYHERO_BASE_URL ?? 'https://api.payhero.co.ke',
  payheroShortcode: process.env.PAYHERO_SHORTCODE ?? '',
  payheroCallbackUrl: process.env.PAYHERO_CALLBACK_URL ?? ''
};

export default env;
