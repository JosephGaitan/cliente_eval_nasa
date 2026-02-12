import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApodDetails } from '../hooks/useApodDetails';

import { CommentForm } from '../components/CommentForm';
import { CommentList } from '../components/CommentList';
import { MediaViewer } from '../components/MediaViewer';
import { FavoriteButton } from '../components/FavoriteButton';
import { ApodExplanation } from '../components/ApodExplanation';
import { Loader } from '../components/Loader';

export const DetailsSection: React.FC = () => {
  const { date } = useParams<{ date: string }>();
  const navigate = useNavigate();
  
  const { data, isLoading, isError } = useApodDetails(date);

  if (isLoading) return <Loader fullScreen />;
  if (isError || !data) return <div style={{ padding: '2rem', textAlign: 'center' }}>Data not found</div>;

  return (
    <section style={{ maxWidth: '800px', margin: '0 auto', background: 'rgba(26,26,26,0.9)', padding: '2rem', borderRadius: '12px', border: '1px solid #333' }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: '1rem', background: 'transparent', border: '1px solid #666', color: 'white', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}>&larr; Back</button>
      
      <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{data.title}</h1>
      <p style={{ color: '#aaa', marginBottom: '1.5rem' }}>{data.date}</p>
      
      <MediaViewer data={data} />

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <FavoriteButton data={data} />
      </div>

      <ApodExplanation explanation={data.explanation} copyright={data.copyright} />
      
      <div style={{ marginTop: '3rem', borderTop: '1px solid #444', paddingTop: '2rem' }}>
        <h2 style={{ marginBottom: '1rem' }}>Community Opinions</h2>
        <CommentList apodDate={data.date} />
        <CommentForm apodDate={data.date} />
      </div>
    </section>
  );
};
