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

  const requestRef = useRef(null);
  const isVideoReadyRef = useRef(false);
  const isExitingRef = useRef(false);

  useEffect(() => {
    const handleReady = () => {
      isVideoReadyRef.current = true;
    };
    window.addEventListener('korda-video-ready', handleReady, { once: true });
    return () => window.removeEventListener('korda-video-ready', handleReady);
  }, []);

  useEffect(() => {
    if (hasSessionLoaded) {
      return undefined;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    let current = 0;

    const startExitSequence = () => {
      if (isExitingRef.current) return;
      isExitingRef.current = true;

      window.setTimeout(() => {
        setIsTextExiting(true);

        window.setTimeout(() => {
          setIsCurtainExiting(true);
          document.body.style.overflow = originalOverflow || '';
          hasSessionLoaded = true;

          window.setTimeout(() => {
            window.dispatchEvent(new CustomEvent('korda-curtain-lifted'));
          }, 520);

          window.setTimeout(() => {
            setIsFinished(true);
          }, 820);
        }, 220);
      }, 160);
    };

    const animateProgress = () => {
      if (isExitingRef.current) return;

      if (isVideoReadyRef.current) {
        current += Math.max((100 - current) * 0.22, 3.2);
      } else if (current < 88) {
        current += Math.max((88 - current) * 0.08, 0.7);
      }

      if (current >= 100) {
        current = 100;
        startExitSequence();
        return;
      }

      requestRef.current = window.requestAnimationFrame(animateProgress);
    };

    requestRef.current = window.requestAnimationFrame(animateProgress);

    const safetyTimer = window.setTimeout(() => {
      startExitSequence();
    }, 1200);

    return () => {
      if (requestRef.current) window.cancelAnimationFrame(requestRef.current);
      window.clearTimeout(safetyTimer);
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
          <h1 className="archea-loader-title" aria-label={STUDIO_INFO.brand}>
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
          </h1>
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
