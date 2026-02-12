import React from 'react';
import { Link } from 'react-router-dom';

export const NotFound: React.FC = () => {
  return (
    <div style={{ textAlign: 'center', paddingTop: '4rem' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>404 - Lost in Space</h1>
      <p style={{ fontSize: '1.2rem', color: '#aaa' }}>The page you are looking for does not exist.</p>
      <Link to="/" style={{ color: '#646cff', marginTop: '2rem', display: 'inline-block', fontSize: '1.1rem' }}>Return to Earth (Dashboard)</Link>
    </div>
  );
};
