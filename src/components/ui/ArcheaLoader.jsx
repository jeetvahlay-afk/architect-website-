import { useEffect, useRef, useState } from 'react';
import { STUDIO_INFO } from '../../data/studio.js';

let hasSessionLoaded = false;

/**
 * Full-screen architectural blueprint shutter preloader shown once per session.
 */
export function ArcheaLoader() {
  const [progress, setProgress] = useState(0);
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
      setProgress(100);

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
        setProgress(100);
        startExitSequence();
        return;
      }

      setProgress(Math.floor(current));
      requestRef.current = window.requestAnimationFrame(animateProgress);
    };

    requestRef.current = window.requestAnimationFrame(animateProgress);

    const safetyTimer = window.setTimeout(() => {
      startExitSequence();
    }, 2500);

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
      <span className="archea-loader-reticle reticle-tl" aria-hidden="true" />
      <span className="archea-loader-reticle reticle-tr" aria-hidden="true" />
      <span className="archea-loader-reticle reticle-bl" aria-hidden="true" />
      <span className="archea-loader-reticle reticle-br" aria-hidden="true" />

      <div className="archea-loader-top">
        <div className="archea-loader-meta">
          <span className="archea-loader-dot" aria-hidden="true" />
          <span>{STUDIO_INFO.brand} // DESIGN &amp; BUILD</span>
        </div>
        <div className="archea-loader-coords">
          <span>ARCHITECTURE · INTERIORS · CONSTRUCTION</span>
        </div>
      </div>

      <div className="archea-loader-center">
        <div className="archea-loader-title-mask">
          <h1 className="archea-loader-title">{STUDIO_INFO.brand}</h1>
        </div>
        <div className="archea-loader-sub-mask">
          <p className="archea-loader-subtitle">
            ARCHITECTURE <span className="slash">/</span> INTERIORS{' '}
            <span className="slash">/</span> CONSTRUCTION
          </p>
        </div>
      </div>

      <div className="archea-loader-bottom">
        <div className="archea-loader-tag">
          <span>{progress < 100 ? 'LOADING' : 'READY'}</span>
        </div>

        <div className="archea-loader-progress-track">
          <div
            className="archea-loader-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="archea-loader-counter">
          <span className="archea-counter-num">
            {String(progress).padStart(2, '0')}
          </span>
          <span className="archea-counter-sym">%</span>
        </div>
      </div>
    </aside>
  );
}
