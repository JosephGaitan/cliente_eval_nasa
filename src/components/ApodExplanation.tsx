import React from 'react';

interface Props {
  explanation: string;
  copyright?: string;
}

export const ApodExplanation: React.FC<Props> = ({ explanation, copyright }) => {
  return (
    <div>
      <h3 style={{ borderBottom: '1px solid #444', paddingBottom: '0.5rem' }}>Explanation</h3>
      <p style={{ lineHeight: '1.6', marginTop: '1rem', textAlign: 'justify' }}>{explanation}</p>
      {copyright && <p style={{ marginTop: '2rem', fontSize: '0.8rem', color: '#666' }}>Copyright: {copyright}</p>}
    </div>
  );
};
