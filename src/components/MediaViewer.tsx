import React from 'react';
import { ApodResponse } from '../types/nasa';

interface Props {
  data: ApodResponse;
}

export const MediaViewer: React.FC<Props> = ({ data }) => {
  return (
    <div style={{ marginBottom: '1.5rem', overflow: 'hidden', borderRadius: '8px' }}>
      {data.media_type === 'image' ? (
        <img src={data.hdurl || data.url} alt={data.title} style={{ width: '100%', display: 'block' }} />
      ) : (
        <iframe 
          src={data.url} 
          title={data.title} 
          width="100%" 
          height="400px" 
          frameBorder="0" 
          allowFullScreen 
          style={{ borderRadius: '8px' }}
        />
      )}
    </div>
  );
};
