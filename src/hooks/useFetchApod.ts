import { useState, useEffect } from 'react';
import { fetchApod } from '../api/nasa';
import { ApodResponse, ApodParams } from '../types/nasa';

export const useFetchApod = (params: ApodParams) => {
  const [data, setData] = useState<ApodResponse | ApodResponse[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const getData = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await fetchApod(params);
        if (mounted) setData(result);
      } catch (err) {
        if (mounted) setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        if (mounted) setLoading(false);
      }
    };

    getData();
    return () => { mounted = false; };
  }, [JSON.stringify(params)]);

  return { data, loading, error };
};
