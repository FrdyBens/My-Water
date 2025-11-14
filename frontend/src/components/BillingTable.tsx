import { BillingRecord } from '../types';
import StatusBadge from './StatusBadge';

interface BillingTableProps {
  records: BillingRecord[];
  isLoading: boolean;
}

const BillingTable = ({ records, isLoading }: BillingTableProps) => {
  if (isLoading) {
    return <p>Loading billing records…</p>;
  }

  if (!records.length) {
    return <p>No billing records found.</p>;
  }

  return (
    <table className="table" role="grid">
      <thead>
        <tr>
          <th>Customer</th>
          <th>Meter No.</th>
          <th>Billing Month</th>
          <th>Amount Due</th>
          <th>Due Date</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {records.map((record) => (
          <tr key={`${record.customerId}-${record.billingMonth}`}>
            <td>
              <div>
                <strong>{record.customerName}</strong>
                <div style={{ fontSize: '0.85rem', color: '#475569' }}>{record.serviceAddress}</div>
              </div>
            </td>
            <td>{record.meterNumber}</td>
            <td>{record.billingMonth}</td>
            <td>KES {record.amountDue.toLocaleString()}</td>
            <td>{record.dueDate}</td>
            <td>
              <StatusBadge status={record.status} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default BillingTable;
