import { useMemo } from 'react';
import BillingTable from './components/BillingTable';
import SummaryCards from './components/SummaryCards';
import PaymentsDrawer from './components/PaymentsDrawer';
import { BillingRecord } from './types';
import useBillingData from './hooks/useBillingData';

function App() {
  const { data, isLoading, refetch } = useBillingData();

  const summary = useMemo(() => {
    if (!data) {
      return { total: 0, paid: 0, pending: 0, overdue: 0 };
    }
    const totals = data.records.reduce(
      (acc, record) => {
        acc.total += record.amountDue;
        acc[record.status] += record.amountDue;
        return acc;
      },
      { total: 0, paid: 0, pending: 0, overdue: 0 } as Record<string, number>
    );
    return totals;
  }, [data]);

  return (
    <div className="app-shell">
      <header>
        <div>
          <h1>Billing Portal</h1>
          <p>Track household water usage and reconcile collections in real time.</p>
        </div>
        <div className="actions">
          <button className="primary" onClick={() => refetch()}>
            Refresh data
          </button>
          <PaymentsDrawer onSuccess={refetch} />
        </div>
      </header>

      <SummaryCards summary={summary} />
      <BillingTable isLoading={isLoading} records={(data?.records ?? []) as BillingRecord[]} />
    </div>
  );
}

export default App;
