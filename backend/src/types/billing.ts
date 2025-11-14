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

export interface CustomerRecord {
  customerId: string;
  customerName: string;
  serviceAddress: string;
}

export interface PaymentRecord {
  customerId: string;
  amountPaid: number;
  reference: string;
  paymentMethod: string;
  paidAt: string;
  billingMonth?: string;
}

export interface PayheroResponse {
  requestId: string;
  status: string;
  message: string;
}
