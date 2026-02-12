import React from 'react';
import { ApodResponse } from '../types/nasa';
import { Link } from 'react-router-dom';

interface Props {
  data: ApodResponse;
}

export const ApodCard: React.FC<Props> = ({ data }) => {
  return (
    <div style={{ 
      border: '1px solid #333', 
      borderRadius: '12px', 
      overflow: 'hidden', 
      width: '300px', 
      background: 'rgba(26, 26, 26, 0.8)', 
      backdropFilter: 'blur(5px)',
      display: 'flex',
      flexDirection: 'column',
      transition: 'transform 0.2s'
    }}
    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
    >
      <div style={{ height: '200px', width: '100%', overflow: 'hidden' }}>
        {data.media_type === 'image' ? (
          <img src={data.url} alt={data.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000' }}>
            Video Content
          </div>
        )}
      </div>
      <div style={{ padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={data.title}>{data.title}</h3>
        <p style={{ fontSize: '0.8rem', color: '#aaa' }}>{data.date}</p>
        <div style={{ marginTop: 'auto', paddingTop: '1rem' }}>
          <Link to={`/details/${data.date}`} style={{ 
            display: 'block', 
            textAlign: 'center',
            background: '#646cff', 
            color: 'white', 
            textDecoration: 'none', 
            padding: '0.5rem', 
            borderRadius: '4px' 
          }}>View Details</Link>
        </div>
      </div>
    </div>
  );
};
