import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useProgress } from '@react-three/drei';
import * as THREE from 'three';
import { useWebGLSupport } from '../hooks/useWebGLSupport';
import { SceneErrorBoundary } from '../components/SceneErrorBoundary';
import './SceneViewport.css';

function LoaderOverlay() {
  const { progress, active } = useProgress();
  if (!active) return null;

  return (
    <div className="scene-loader" role="status" aria-live="polite">
      <span>Initializing 3D Scene ({Math.round(progress)}%)</span>
      <div className="scene-loader__bar">
        <div className="scene-loader__fill" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}

export function SceneViewport({
  children,
  camera = { position: [12, 6, 12], fov: 40 },
  fallbackTitle = 'Architectural 3D Visualization',
  fallbackDescription = 'Interactive 3D view requires WebGL support. Technical specifications remain accessible below.',
  fallbackImage = null,
  className = '',
  ariaLabel = 'Interactive 3D architectural scene',
}) {
  const webglSupported = useWebGLSupport();
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fallbackElement = (
    <div className={`scene-fallback ${className}`} role="region" aria-label={fallbackTitle}>
      {fallbackImage && (
        <img
          src={fallbackImage}
          alt={fallbackTitle}
          className="scene-fallback__image"
          width={1200}
          height={800}
        />
      )}
      <div className="scene-fallback__content">
        <span className="spec-label">Architectural Reference View</span>
        <h3 className="display-title" style={{ fontSize: '1.65rem', marginBottom: '0.5rem' }}>
          {fallbackTitle}
        </h3>
        <p style={{ margin: 0, maxWidth: '52ch', color: 'var(--color-ink-inverse-muted)' }}>
          {fallbackDescription}
        </p>
      </div>
    </div>
  );

  if (!webglSupported) {
    return fallbackElement;
  }

  return (
    <SceneErrorBoundary fallback={fallbackElement}>
      <div
        ref={containerRef}
        className={`scene-viewport ${className}`}
        role="region"
        aria-label={ariaLabel}
      >
        <LoaderOverlay />
        <Canvas
          shadows
          frameloop={isVisible ? 'always' : 'demand'}
          dpr={[1, 1.5]}
          camera={{ position: camera.position, fov: camera.fov, near: 0.1, far: 120 }}
          gl={{
            antialias: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05,
          }}
        >
          <Suspense fallback={null}>{children}</Suspense>
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
