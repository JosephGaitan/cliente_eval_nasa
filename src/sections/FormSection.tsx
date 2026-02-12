import React from 'react';
import { useApodSearch } from '../hooks/useApodSearch';
import { ApodCard } from '../components/ApodCard';
import { SearchForm } from '../components/SearchForm';

export const FormSection: React.FC = () => {
  const { result, loading, error, searchApod } = useApodSearch();

  return (
    <section style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Search by Date</h2>
      <SearchForm onSearch={searchApod} loading={loading} error={error} />

      {result && (
        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center' }}>
          <ApodCard data={result} />
        </div>
      )}
    </section>
  );
};
