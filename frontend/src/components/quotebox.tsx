import { useState } from 'react';

export interface QuoteBoxProps {
  username: string;
  quote: string;
  imageLink: string;
}

function hasImageLink(imageLink: string) {
  if (imageLink.length > 0) {
    return (
      <p style={{ margin: 0 }}>
        |{'\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0'}
        <a href={imageLink} target="_blank" rel="noreferrer">
          <strong>Image</strong>
        </a>
      </p>
    );
  }

  return null;
}

export default function QuoteBox({ username, quote, imageLink }: QuoteBoxProps) {
  const [score, setScore] = useState(0);

  return (
    <article
      style={{
        border: '1px solid #d1d5db',
        borderRadius: '12px',
        padding: '1rem',
        display: 'grid',
        gap: '0.75rem',
        minWidth: '700px',
        margin: '5%'
      }}
    >
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flex: 1, minWidth: 0 }}>
        <p style={{ margin: '1%' }}>{username}</p>
        |
        <p style={{ margin: '1%', flex: 1, minWidth: 0 }}>{quote}</p>
      </div>
      {hasImageLink(imageLink)}
    </div>
    
      
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <button type="button" onClick={() => setScore((prev) => prev + 1)} aria-label="Upvote">
          ⬆️
        </button>
        <button type="button" onClick={() => setScore((prev) => prev - 1)} aria-label="Downvote">
          ⬇️
        </button>
        <span>Score: {score}</span>
      </div>
    </article>
  );
}
