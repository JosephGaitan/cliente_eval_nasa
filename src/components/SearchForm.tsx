import React, { useState } from 'react';

interface Props {
  onSearch: (date: string) => void;
  loading: boolean;
  error?: string;
}

export const SearchForm: React.FC<Props> = ({ onSearch, loading, error }) => {
  const [date, setDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (date) onSearch(date);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', background: '#333', padding: '2rem', borderRadius: '8px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <label htmlFor="date">Select Date:</label>
        <input 
          type="date" 
          id="date" 
          value={date} 
          onChange={(e) => setDate(e.target.value)} 
          max={new Date().toISOString().split('T')[0]}
          style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #555', background: '#222', color: 'white' }}
        />
      </div>
      {error && <p style={{ color: '#ff4444' }}>{error}</p>}
      <button type="submit" disabled={loading} style={{ padding: '0.75rem', background: '#646cff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', opacity: loading ? 0.7 : 1 }}>
        {loading ? 'Searching...' : 'Search'}
      </button>
    </form>
  );
};
