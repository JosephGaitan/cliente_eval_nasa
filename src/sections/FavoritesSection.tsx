import React from 'react';
import { useStore } from '../store/useStore';
import { ApodCard } from '../components/ApodCard';

export const FavoritesSection: React.FC = () => {
  const { favorites } = useStore();

  if (favorites.length === 0) {
    return <div style={{ textAlign: 'center', padding: '4rem' }}>No favorites yet. Go explore and add some!</div>;
  }

  return (
    <section>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Your Favorites</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem' }}>
        {favorites.map((item) => (
          <ApodCard key={item.date} data={item} />
        ))}
      </div>
    </section>
  );
};
