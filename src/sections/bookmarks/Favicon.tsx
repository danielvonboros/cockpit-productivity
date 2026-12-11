import { useState } from 'react';
import { faviconSources } from '../../lib/links';
import './favicon.css';

interface FaviconProps {
  url: string;
  title: string;
  size?: 'md' | 'sm';
}

// Icon der Seite mit einem Buchstaben als Ersatz; probiert die Quellen aus faviconSources der Reihe nach
export function Favicon({ url, title, size = 'md' }: FaviconProps) {
  const sources = faviconSources(url);
  const [attempt, setAttempt] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const failed = attempt >= sources.length;
  const state = loaded ? 'ok' : failed ? 'failed' : 'loading';
  const letter = (title || new URL(url).hostname).trim().charAt(0).toUpperCase();
  const tryNext = () => setAttempt((current) => current + 1);

  return (
    <span className={`fav fav--${size} is-${state}`} aria-hidden="true">
      {!loaded && <span className="fav__letter">{letter}</span>}
      {!failed && (
        <img
          key={attempt}
          src={sources[attempt].src}
          alt=""
          loading="lazy"
          draggable={false}
          referrerPolicy="no-referrer"
          onLoad={(event) => (event.currentTarget.naturalWidth >= sources[attempt].minWidth ? setLoaded(true) : tryNext())}
          onError={tryNext}
        />
      )}
    </span>
  );
}
