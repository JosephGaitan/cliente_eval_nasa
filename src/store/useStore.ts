import { create } from 'zustand';
import { ApodResponse, Comment } from '../types/nasa';

interface AppState {
  favorites: ApodResponse[];
  lastVisitedDate: string | null;
  comments: Comment[];
  dashboardData: ApodResponse[]; // Cache for dashboard images
  addFavorite: (apod: ApodResponse) => void;
  removeFavorite: (date: string) => void;
  setLastVisitedDate: (date: string) => void;
  addComment: (comment: Comment) => void;
  removeComment: (id: string) => void;
  setDashboardData: (data: ApodResponse[]) => void;
}

export const useStore = create<AppState>((set) => ({
  favorites: JSON.parse(localStorage.getItem('nasa_favorites') || '[]'),
  lastVisitedDate: localStorage.getItem('nasa_last_visited') || null,
  comments: JSON.parse(localStorage.getItem('nasa_comments') || '[]'),
  dashboardData: [], // Estado inicial vacío
  
  addFavorite: (apod) => set((state) => {
    // Evitar duplicados
    if (state.favorites.some(f => f.date === apod.date)) return {};
    
    const newFavorites = [...state.favorites, apod];
    localStorage.setItem('nasa_favorites', JSON.stringify(newFavorites));
    return { favorites: newFavorites };
  }),
  
  removeFavorite: (date) => set((state) => {
    const newFavorites = state.favorites.filter(f => f.date !== date);
    localStorage.setItem('nasa_favorites', JSON.stringify(newFavorites));
    return { favorites: newFavorites };
  }),
  
  setLastVisitedDate: (date) => {
    localStorage.setItem('nasa_last_visited', date);
    return { lastVisitedDate: date };
  },

  addComment: (comment) => set((state) => {
    const newComments = [...state.comments, comment];
    localStorage.setItem('nasa_comments', JSON.stringify(newComments));
    return { comments: newComments };
  }),

  removeComment: (id) => set((state) => {
    const newComments = state.comments.filter(c => c.id !== id);
    localStorage.setItem('nasa_comments', JSON.stringify(newComments));
    return { comments: newComments };
  }),

  setDashboardData: (data) => set({ dashboardData: data })
}));
