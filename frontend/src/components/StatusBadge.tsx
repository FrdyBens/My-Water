import clsx from 'clsx';
import { BillingStatus } from '../types';

interface StatusBadgeProps {
  status: BillingStatus;
}

const labels: Record<BillingStatus, string> = {
  pending: 'Pending',
  paid: 'Paid',
  overdue: 'Overdue'
};

const StatusBadge = ({ status }: StatusBadgeProps) => {
  return <span className={clsx('badge', status)}>{labels[status]}</span>;
};

export default StatusBadge;
