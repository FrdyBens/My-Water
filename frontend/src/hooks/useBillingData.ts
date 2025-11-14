import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { BillingResponse } from '../types';

const fetchBilling = async () => {
  const response = await axios.get<BillingResponse>('/api/billing');
  return response.data;
};

const useBillingData = () => {
  return useQuery({
    queryKey: ['billing'],
    queryFn: fetchBilling,
    staleTime: 60_000
  });
};

export default useBillingData;
