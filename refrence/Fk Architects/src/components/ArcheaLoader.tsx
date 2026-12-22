import { useEffect, useState, useRef } from "react";

// Track session initial load so navigation NEVER re-triggers the loader
let hasSessionLoaded = false;

export default function ArcheaLoader() {
  const [progress, setProgress] = useState(0);
  const [isTextExiting, setIsTextExiting] = useState(false);
  const [isCurtainExiting, setIsCurtainExiting] = useState(false);
  const [isFinished, setIsFinished] = useState(hasSessionLoaded);

  const requestRef = useRef<number | null>(null);
  const isVideoReadyRef = useRef(false);
  const isExitingRef = useRef(false);

  useEffect(() => {
    const handleVideoReady = () => {
      isVideoReadyRef.current = true;
    };
    window.addEventListener("korda-video-ready", handleVideoReady, { once: true });
    return () => window.removeEventListener("korda-video-ready", handleVideoReady);
  }, []);

  useEffect(() => {
    // If already loaded during this session, do not show again
    if (hasSessionLoaded) {
      setIsFinished(true);
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let current = 0;

    const startExitSequence = () => {
      if (isExitingRef.current) return;
      isExitingRef.current = true;
      setProgress(100);

      // Stage 1: Font smoothly slides up into top mask
      window.setTimeout(() => {
        setIsTextExiting(true);

        // Stage 2: Curtain lifts smoothly upward (0.82s cubic-bezier)
        window.setTimeout(() => {
          setIsCurtainExiting(true);
          document.body.style.overflow = originalOverflow || "";
          hasSessionLoaded = true;
          // Trigger hero split-curtain reveal once the preloader curtain has mostly cleared
          window.setTimeout(() => {
            window.dispatchEvent(new CustomEvent("korda-curtain-lifted"));
          }, 520);

          // Stage 3: Complete and unmount from DOM cleanly
          window.setTimeout(() => {
            setIsFinished(true);
          }, 820);
        }, 220);
      }, 160);
    };

    const animateProgress = () => {
      if (isExitingRef.current) return;

      if (isVideoReadyRef.current) {
        // Accelerate smoothly into 100% when video is ready
        current += Math.max((100 - current) * 0.22, 3.2);
      } else {
        // Smoothly approach 88% while initial video data buffers
        if (current < 88) {
          current += Math.max((88 - current) * 0.08, 0.7);
        }
      }

      if (current >= 100) {
        current = 100;
        setProgress(100);
        startExitSequence();
        return;
      }

      setProgress(Math.floor(current));
      requestRef.current = requestAnimationFrame(animateProgress);
    };

    requestRef.current = requestAnimationFrame(animateProgress);

    // Guaranteed failsafe safety timer: never permanently lock the UI
    const safetyTimer = window.setTimeout(() => {
      startExitSequence();
    }, 2500);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      clearTimeout(safetyTimer);
      document.body.style.overflow = originalOverflow || "";
    };
  }, []);

  if (isFinished) return null;

  return (
    <aside
      className={`archea-loader-overlay ${
        isTextExiting ? "is-text-exiting" : ""
      } ${isCurtainExiting ? "is-curtain-exiting" : ""}`}
      aria-label="Loading site"
      aria-live="polite"
    >
      {/* Precision CAD drafting corner reticles */}
      <span className="archea-loader-reticle reticle-tl" aria-hidden="true" />
      <span className="archea-loader-reticle reticle-tr" aria-hidden="true" />
      <span className="archea-loader-reticle reticle-bl" aria-hidden="true" />
      <span className="archea-loader-reticle reticle-br" aria-hidden="true" />

      {/* Top Editorial Row */}
      <div className="archea-loader-top">
        <div className="archea-loader-meta">
          <span className="archea-loader-dot" aria-hidden="true" />
          <span>FK ARCHITECTS // DESIGN &amp; BUILD</span>
        </div>
        <div className="archea-loader-coords">
          <span>ARCHITECTURE · INTERIORS · CONSTRUCTION</span>
        </div>
      </div>

      {/* Centerpiece Typographic Reveal (Smooth Arrive & Smooth Go-In) */}
      <div className="archea-loader-center">
        <div className="archea-loader-title-mask">
          <h1 className="archea-loader-title">FK ARCHITECTS</h1>
        </div>
        <div className="archea-loader-sub-mask">
          <p className="archea-loader-subtitle">
            ARCHITECTURE <span className="slash">/</span> INTERIORS{" "}
            <span className="slash">/</span> CONSTRUCTION
          </p>
        </div>
      </div>

      {/* Bottom Architectural Progress Track & Smooth Numeric 100% Counter */}
      <div className="archea-loader-bottom">
        <div className="archea-loader-tag">
          <span>{progress < 100 ? "LOADING" : "READY"}</span>
        </div>

        {/* Minimal hairline progress track */}
        <div className="archea-loader-progress-track">
          <div className="archea-loader-progress-fill" style={{ width: `${progress}%` }} />
        </div>

        {/* Numeric 00-100% Counter */}
        <div className="archea-loader-counter">
          <span className="archea-counter-num">{progress.toString().padStart(2, "0")}</span>
          <span className="archea-counter-sym">%</span>
        </div>
      </div>
    </aside>
  );
}
