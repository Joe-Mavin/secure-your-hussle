import type { MpesaStkResponse } from '../payments.types.js';

export interface MpesaConfig {
  environment: 'sandbox' | 'production';
  consumerKey: string;
  consumerSecret: string;
  shortCode: string;
  passkey: string;
  callbackUrl: string;
}

export interface MpesaStkInput {
  amountCents: number;
  phoneNumber: string;
  accountReference: string;
  description: string;
}

export interface MpesaGateway {
  initiateStkPush(input: MpesaStkInput): Promise<MpesaStkResponse>;
}

export class MpesaClient implements MpesaGateway {
  private readonly baseUrl: string;

  constructor(private readonly config: MpesaConfig) {
    this.baseUrl =
      config.environment === 'production' ? 'https://api.safaricom.co.ke' : 'https://sandbox.safaricom.co.ke';
  }

  async initiateStkPush(input: MpesaStkInput): Promise<MpesaStkResponse> {
    const accessToken = await this.getAccessToken();
    const timestamp = createTimestamp();
    const password = Buffer.from(`${this.config.shortCode}${this.config.passkey}${timestamp}`).toString('base64');

    const response = await fetch(`${this.baseUrl}/mpesa/stkpush/v1/processrequest`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        BusinessShortCode: this.config.shortCode,
        Password: password,
        Timestamp: timestamp,
        TransactionType: 'CustomerPayBillOnline',
        Amount: Math.round(input.amountCents / 100),
        PartyA: normalizeMsisdn(input.phoneNumber),
        PartyB: this.config.shortCode,
        PhoneNumber: normalizeMsisdn(input.phoneNumber),
        CallBackURL: this.config.callbackUrl,
        AccountReference: input.accountReference,
        TransactionDesc: input.description,
      }),
    });

    return (await response.json()) as MpesaStkResponse;
  }

  private async getAccessToken(): Promise<string> {
    const credentials = Buffer.from(`${this.config.consumerKey}:${this.config.consumerSecret}`).toString('base64');
    const response = await fetch(`${this.baseUrl}/oauth/v1/generate?grant_type=client_credentials`, {
      headers: {
        Authorization: `Basic ${credentials}`,
      },
    });
    const body = (await response.json()) as { access_token?: string };
    if (!body.access_token) {
      throw new Error('Unable to authenticate with M-Pesa');
    }
    return body.access_token;
  }
}

function createTimestamp(date = new Date()): string {
  const pad = (value: number) => value.toString().padStart(2, '0');
  return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}${pad(date.getHours())}${pad(
    date.getMinutes(),
  )}${pad(date.getSeconds())}`;
}

function normalizeMsisdn(value: string): string {
  return value.replace(/^\+/, '');
}

