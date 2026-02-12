import { useQuery } from '@tanstack/react-query';
import { fetchApod } from '../api/nasa';

export const useApodDetails = (date?: string) => {
  return useQuery({
    queryKey: ['apodDetails', date],
    queryFn: async () => {
      if (!date) throw new Error('Date is required');
      const result = await fetchApod({ date });
      return Array.isArray(result) ? result[0] : result;
    },
    enabled: !!date,
    staleTime: 1000 * 60 * 60,
  });
};
