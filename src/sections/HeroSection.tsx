import React from 'react';

export const HeroSection: React.FC = () => {
  return (
    <section style={{ textAlign: 'center', padding: '4rem 0' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>NASA Astronomy Picture of the Day</h1>
      <p style={{ fontSize: '1.2rem', color: '#ccc' }}>Discover the cosmos! Each day a different image or photograph of our fascinating universe is featured.</p>
    </section>
  );
};
