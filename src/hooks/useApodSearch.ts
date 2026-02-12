import { useState } from 'react';
import { fetchApod } from '../api/nasa';
import { ApodResponse } from '../types/nasa';

export const useApodSearch = () => {
  const [result, setResult] = useState<ApodResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchApod = async (date: string) => {
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const data = await fetchApod({ date });
      if (Array.isArray(data)) {
        setResult(data[0]);
      } else {
        setResult(data);
      }
    } catch (err) {
      setError('Failed to fetch data. Please try another date.');
    } finally {
      setLoading(false);
    }
  };

  return { result, loading, error, searchApod };
};
