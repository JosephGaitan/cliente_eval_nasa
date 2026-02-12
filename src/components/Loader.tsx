import React from 'react';
import { Loader2 } from 'lucide-react';

interface Props {
  message?: string;
  fullScreen?: boolean;
}

export const Loader: React.FC<Props> = ({ message = 'Loading...', fullScreen = false }) => {
  const content = (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', color: '#888' }}>
      <Loader2 size={32} style={{ animation: 'spin 1s linear infinite' }} />
      <span>{message}</span>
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

  if (fullScreen) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', minHeight: '50vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {content}
      </div>
    );
  }

  return content;
};
