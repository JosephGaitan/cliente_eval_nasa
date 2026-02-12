import React, { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { useInfiniteGallery } from '../hooks/useInfiniteGallery';
import { ApodCard } from '../components/ApodCard';
import { ApodResponse } from '../types/nasa';
import { GalleryHeader } from '../components/GalleryHeader';
import { Loader } from '../components/Loader';

export const GallerySection: React.FC = () => {
  const { ref, inView } = useInView();
  
  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    status,
    resetGallery
  } = useInfiniteGallery();

  useEffect(() => {
    if (inView && !isFetching) {
      fetchNextPage();
    }
  }, [inView, isFetching, fetchNextPage]);

  if (status === 'pending') {
    return <Loader message="Loading beautiful space images..." fullScreen />;
  }

  if (status === 'error') {
    return <div style={{ textAlign: 'center', color: '#ff4444', padding: '2rem' }}>Error: {(error as Error).message}</div>;
  }

  return (
    <section>
      <GalleryHeader 
        title="Infinite Discoveries" 
        onRefresh={resetGallery} 
        isRefreshing={isFetching && !isFetchingNextPage} 
      />

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem' }}>
        {data?.pages.map((group, i) => (
          <React.Fragment key={i}>
            {group.map((item: ApodResponse) => (
              <ApodCard key={`${item.date}-${i}`} data={item} />
            ))}
          </React.Fragment>
        ))}
      </div>

      <div ref={ref} style={{ textAlign: 'center', padding: '2rem', width: '100%', display: 'flex', justifyContent: 'center' }}>
        {isFetchingNextPage ? (
          <Loader message="Loading more..." />
        ) : hasNextPage ? (
          <span style={{ color: '#444' }}>Scroll for more</span>
        ) : (
          <span>Nothing more to see here</span>
        )}
      </div>
    </section>
  );
};
