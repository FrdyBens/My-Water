import { useState } from 'react';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import { CustomerRecord, PaymentPayload } from '../types';

interface PaymentsDrawerProps {
  onSuccess: () => void;
}

const fetchCustomers = async () => {
  const response = await axios.get<{ customers: CustomerRecord[] }>('/api/billing/customers');
  return response.data.customers;
};

const PaymentsDrawer = ({ onSuccess }: PaymentsDrawerProps) => {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<PaymentPayload>({
    customerId: '',
    amountPaid: 0,
    reference: '',
    paymentMethod: 'mpesa',
    paidAt: new Date().toISOString().slice(0, 16),
    billingMonth: ''
  });
  const [status, setStatus] = useState<string | null>(null);

  const { data: customers } = useQuery({
    queryKey: ['customers'],
    queryFn: fetchCustomers,
    enabled: open
  });

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      const payload = {
        ...form,
        paidAt: new Date(form.paidAt).toISOString()
      };
      await axios.post('/api/payments', payload);
      setStatus('Payment request sent');
      onSuccess();
      setTimeout(() => {
        setOpen(false);
        setStatus(null);
        setForm({
          customerId: '',
          amountPaid: 0,
          reference: '',
          paymentMethod: 'mpesa',
          paidAt: new Date().toISOString().slice(0, 16),
          billingMonth: ''
        });
      }, 1000);
    } catch (error) {
      setStatus('Failed to submit payment');
      console.error(error);
    }
  };

  return (
    <>
      <button className="secondary" onClick={() => setOpen(true)}>
        Log payment
      </button>
      {open && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.35)',
            display: 'flex',
            justifyContent: 'flex-end'
          }}
          onClick={() => setOpen(false)}
        >
          <aside
            style={{
              width: '380px',
              background: '#fff',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              boxShadow: '-16px 0 32px rgba(15, 23, 42, 0.15)'
            }}
            role="dialog"
            aria-modal="true"
            onClick={(event) => event.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0 }}>Record a payment</h2>
              <button className="secondary" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <label>
                <span>Customer</span>
                <select
                  value={form.customerId}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, customerId: event.target.value }))
                  }
                  required
                >
                  <option value="">Select customer</option>
                  {(customers ?? []).map((customer) => (
                    <option key={customer.customerId} value={customer.customerId}>
                      {customer.customerName}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span>Amount paid (KES)</span>
                <input
                  type="number"
                  min="0"
                  value={form.amountPaid}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, amountPaid: Number(event.target.value) }))
                  }
                  required
                />
              </label>
              <label>
                <span>Payment method</span>
                <select
                  value={form.paymentMethod}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, paymentMethod: event.target.value as PaymentPayload['paymentMethod'] }))
                  }
                >
                  <option value="mpesa">M-PESA</option>
                  <option value="cash">Cash</option>
                  <option value="bank">Bank Transfer</option>
                </select>
              </label>
              <label>
                <span>Reference</span>
                <input
                  type="text"
                  value={form.reference}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, reference: event.target.value }))
                  }
                  placeholder="Phone number or receipt"
                  required
                />
              </label>
              <label>
                <span>Paid at</span>
                <input
                  type="datetime-local"
                  value={form.paidAt}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, paidAt: event.target.value }))
                  }
                  required
                />
              </label>
              <label>
                <span>Billing month</span>
                <input
                  type="text"
                  value={form.billingMonth}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, billingMonth: event.target.value }))
                  }
                  placeholder="e.g. May 2024"
                />
              </label>
              <button className="primary" type="submit">
                Submit
              </button>
              {status && <p>{status}</p>}
            </form>
          </aside>
        </div>
      )}
    </>
  );
};

export default PaymentsDrawer;
