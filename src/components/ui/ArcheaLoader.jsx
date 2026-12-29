import { useEffect, useRef, useState } from 'react';
import { STUDIO_INFO } from '../../data/studio.js';

let hasSessionLoaded = false;

/**
 * Full-screen architectural blueprint shutter preloader shown once per session.
 */
export function ArcheaLoader() {
  const [isTextExiting, setIsTextExiting] = useState(false);
  const [isCurtainExiting, setIsCurtainExiting] = useState(false);
  const [isFinished, setIsFinished] = useState(hasSessionLoaded);

  const isExitingRef = useRef(false);

  useEffect(() => {
    if (hasSessionLoaded) {
      return undefined;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timers = [];

    const startExitSequence = () => {
      if (isExitingRef.current) return;
      isExitingRef.current = true;

      setIsTextExiting(true);

      timers.push(
        window.setTimeout(() => {
          setIsCurtainExiting(true);
          document.body.style.overflow = originalOverflow || '';
          hasSessionLoaded = true;

          timers.push(
            window.setTimeout(() => {
              window.dispatchEvent(new CustomEvent('korda-curtain-lifted'));
            }, 320)
          );

          timers.push(
            window.setTimeout(() => {
              setIsFinished(true);
            }, 680)
          );
        }, 180)
      );
    };

    const handleReady = () => {
      timers.push(window.setTimeout(startExitSequence, 850));
    };

    window.addEventListener('korda-video-ready', handleReady, { once: true });
    timers.push(window.setTimeout(startExitSequence, 1050));

    return () => {
      window.removeEventListener('korda-video-ready', handleReady);
      timers.forEach((id) => window.clearTimeout(id));
      document.body.style.overflow = originalOverflow || '';
    };
  }, []);

  if (isFinished) return null;

  return (
    <aside
      className={`archea-loader-overlay ${isTextExiting ? 'is-text-exiting' : ''} ${
        isCurtainExiting ? 'is-curtain-exiting' : ''
      }`}
      aria-label="Loading site"
      aria-live="polite"
    >
      <div className="archea-loader-center">
        <div className="archea-loader-title-mask">
          <p className="archea-loader-title" aria-label={STUDIO_INFO.brand}>
            {Array.from(STUDIO_INFO.brand).map((ch, idx) => (
              <span
                key={`${ch}-${idx}`}
                className="archea-loader-char"
                style={{ '--char-i': idx }}
                aria-hidden="true"
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </p>
        </div>
        <div className="archea-loader-sub-mask">
          <p className="archea-loader-subtitle">
            ARCHITECTURE <span className="slash">/</span> INTERIORS{' '}
            <span className="slash">/</span> CONSTRUCTION
          </p>
        </div>
      </div>
    </aside>
  );
}
