import React from 'react';
import { CommentList } from '../components/CommentList';

export const CommentsPage: React.FC = () => {
  return (
    <div style={{ paddingTop: '2rem' }}>
      <section style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>Community Activity</h1>
        <p style={{ textAlign: 'center', color: '#aaa', marginBottom: '2rem' }}>See what others are saying about the cosmos.</p>
        <CommentList />
      </section>
    </div>
  );
};
