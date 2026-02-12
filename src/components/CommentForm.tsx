import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { Star } from 'lucide-react';

interface Props {
  apodDate: string;
}

export const CommentForm: React.FC<Props> = ({ apodDate }) => {
  const { addComment } = useStore();
  const [username, setUsername] = useState('');
  const [description, setDescription] = useState('');
  const [rating, setRating] = useState(0);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!username.trim()) newErrors.username = 'Username is required';
    if (!description.trim()) newErrors.description = 'Description is required';
    if (rating === 0) newErrors.rating = 'Rating is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      addComment({
        id: crypto.randomUUID(),
        apodDate,
        username,
        description,
        rating,
        timestamp: Date.now()
      });
      // Reset form
      setUsername('');
      setDescription('');
      setRating(0);
      setErrors({});
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ background: '#333', padding: '1.5rem', borderRadius: '8px', marginTop: '2rem' }}>
      <h3 style={{ marginBottom: '1rem' }}>Add a Review</h3>
      
      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Rating:</label>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={24}
              fill={star <= rating ? '#FFD700' : 'none'}
              color={star <= rating ? '#FFD700' : '#666'}
              onClick={() => setRating(star)}
              style={{ cursor: 'pointer' }}
            />
          ))}
        </div>
        {errors.rating && <p style={{ color: '#ff4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.rating}</p>}
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="username" style={{ display: 'block', marginBottom: '0.5rem' }}>Username:</label>
        <input
          type="text"
          id="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #555', background: '#222', color: 'white' }}
        />
        {errors.username && <p style={{ color: '#ff4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.username}</p>}
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="description" style={{ display: 'block', marginBottom: '0.5rem' }}>Comment:</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #555', background: '#222', color: 'white' }}
        />
        {errors.description && <p style={{ color: '#ff4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.description}</p>}
      </div>

      <button type="submit" style={{ padding: '0.75rem 1.5rem', background: '#646cff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
        Submit Review
      </button>
    </form>
  );
};
