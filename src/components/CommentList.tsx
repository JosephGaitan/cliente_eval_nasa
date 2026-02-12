import React from 'react';
import { useStore } from '../store/useStore';
import { Star, Trash2, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Props {
  apodDate?: string;
}

export const CommentList: React.FC<Props> = ({ apodDate }) => {
  const { comments, removeComment } = useStore();
  
  const filteredComments = apodDate 
    ? comments.filter(c => c.apodDate === apodDate)
    : comments;
    
  const sortedComments = filteredComments.sort((a, b) => b.timestamp - a.timestamp);

  if (sortedComments.length === 0) {
    return <p style={{ color: '#aaa', marginTop: '1rem', fontStyle: 'italic' }}>No reviews yet. Be the first to share your thoughts!</p>;
  }

  return (
    <div style={{ marginTop: '2rem' }}>
      <h3 style={{ marginBottom: '1rem' }}>{apodDate ? `User Reviews (${sortedComments.length})` : `All Community Reviews (${sortedComments.length})`}</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {sortedComments.map((comment) => (
          <div key={comment.id} style={{ background: '#2a2a2a', padding: '1rem', borderRadius: '8px', border: '1px solid #444' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
              <div>
                <span style={{ fontWeight: 'bold', fontSize: '1.1rem', marginRight: '0.5rem' }}>{comment.username}</span>
                <span style={{ fontSize: '0.8rem', color: '#888' }}>{new Date(comment.timestamp).toLocaleDateString()}</span>
                {!apodDate && (
                  <Link to={`/details/${comment.apodDate}`} style={{ marginLeft: '1rem', fontSize: '0.8rem', color: '#646cff', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    on {comment.apodDate} <ExternalLink size={12} />
                  </Link>
                )}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ display: 'flex' }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={16}
                      fill={star <= comment.rating ? '#FFD700' : 'none'}
                      color={star <= comment.rating ? '#FFD700' : '#666'}
                    />
                  ))}
                </div>
                <button 
                  onClick={() => removeComment(comment.id)}
                  style={{ background: 'none', border: 'none', color: '#ff4444', cursor: 'pointer', padding: '4px' }}
                  title="Delete review"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <p style={{ color: '#ddd', whiteSpace: 'pre-wrap' }}>{comment.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
