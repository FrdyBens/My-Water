import axios from 'axios';
import env from '../config/env';
import { PayheroResponse, PaymentRecord } from '../types/billing';

class PayheroService {
  private client = axios.create({
    baseURL: env.payheroBaseUrl,
    headers: {
      Authorization: `Bearer ${env.payheroApiKey}`,
      'Content-Type': 'application/json'
    },
    timeout: 10000
  });

  async initiateSTKPush(payment: PaymentRecord): Promise<PayheroResponse> {
    const payload = {
      shortcode: env.payheroShortcode,
      phone_number: payment.reference,
      amount: payment.amountPaid,
      reference: payment.customerId,
      callback_url: env.payheroCallbackUrl,
      description: `Water bill for ${payment.billingMonth ?? ''}`
    } as Record<string, unknown>;

    const response = await this.client.post('/stkpush/initiate', payload);
    return response.data as PayheroResponse;
  }
}

export default new PayheroService();
