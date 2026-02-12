import React from 'react';
import { useStore } from '../store/useStore';
import { ApodResponse } from '../types/nasa';

interface Props {
  data: ApodResponse;
}

export const FavoriteButton: React.FC<Props> = ({ data }) => {
  const { addFavorite, removeFavorite, favorites } = useStore();
  const isFavorite = favorites.some(f => f.date === data.date);

  return (
    <button 
      onClick={() => isFavorite ? removeFavorite(data.date) : addFavorite(data)}
      style={{ 
        padding: '0.75rem 1.5rem', 
        background: isFavorite ? '#ff4444' : '#646cff', 
        color: 'white', 
        border: 'none', 
        borderRadius: '4px', 
        cursor: 'pointer',
        fontWeight: 'bold'
      }}
    >
      {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
    </button>
  );
};
