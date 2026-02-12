import { useInfiniteQuery, useQueryClient } from '@tanstack/react-query';
import { fetchApod } from '../api/nasa';

export const useInfiniteGallery = () => {
  const queryClient = useQueryClient();

  const query = useInfiniteQuery({
    queryKey: ['apodInfinite'],
    queryFn: async () => {
      // Pido 6 imágenes aleatorias por página
      const result = await fetchApod({ count: 6, thumbs: true });
      return Array.isArray(result) ? result : [result];
    },
    initialPageParam: 0,
    getNextPageParam: (_lastPage, allPages) => {
      // Como la API es aleatoria, no tiene fin real, solo incremento el índice
      return allPages.length; 
    },
    staleTime: Infinity, // Mantengo la caché para siempre a menos que el usuario refresque
  });

  const resetGallery = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    queryClient.resetQueries({ queryKey: ['apodInfinite'] });
  };

  return { ...query, resetGallery };
};
