export type BillingStatus = 'pending' | 'paid' | 'overdue';

export interface BillingRecord {
  customerId: string;
  customerName: string;
  serviceAddress: string;
  meterNumber: string;
  billingMonth: string;
  amountDue: number;
  dueDate: string;
  status: BillingStatus;
}

export interface BillingResponse {
  records: BillingRecord[];
}

export interface CustomerRecord {
  customerId: string;
  customerName: string;
  serviceAddress: string;
}

export interface PaymentPayload {
  customerId: string;
  amountPaid: number;
  reference: string;
  paymentMethod: 'mpesa' | 'cash' | 'bank';
  paidAt: string;
  billingMonth?: string;
}
