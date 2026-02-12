import React from 'react';
import { RefreshCw } from 'lucide-react';

interface Props {
  title: string;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export const GalleryHeader: React.FC<Props> = ({ title, onRefresh, isRefreshing }) => {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '2rem', borderBottom: '1px solid #333', paddingBottom: '1rem', position: 'relative' }}>
      <h2 style={{ margin: 0 }}>{title}</h2>
      <button 
        onClick={onRefresh} 
        disabled={isRefreshing}
        style={{ 
          position: 'absolute',
          right: 0,
          background: 'transparent', 
          border: 'none', 
          color: isRefreshing ? '#666' : '#646cff', 
          cursor: isRefreshing ? 'default' : 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.5rem'
        }}
        title="Reset and Shuffle"
      >
        <RefreshCw size={20} style={{ animation: isRefreshing ? 'spin 1s linear infinite' : 'none' }} />
        <span style={{ fontSize: '0.9rem' }}>{isRefreshing ? 'Refreshing...' : 'Reset'}</span>
      </button>
      <style>
        {`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};
