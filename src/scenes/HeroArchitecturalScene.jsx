import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { StudioEnvironment } from './StudioEnvironment';
import {
  createBoardFormedConcreteTexture,
  createOakTimberTexture,
  createTravertineTexture,
} from './materials/proceduralTextures';

function ArchitecturalPavilion({ isDusk }) {
  const interiorEmissive = isDusk ? '#f0be7a' : '#252b32';
  const interiorIntensity = isDusk ? 0.85 : 0.06;

  const concreteTex = useMemo(() => createBoardFormedConcreteTexture(), []);
  const travertineTex = useMemo(() => createTravertineTexture(), []);
  const oakTex = useMemo(() => createOakTimberTexture(), []);

  const concreteMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: concreteTex,
        color: '#d4d0c7',
        roughness: 0.82,
        metalness: 0.04,
      }),
    [concreteTex]
  );

  const travertineMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: travertineTex,
        color: '#e5dfd2',
        roughness: 0.62,
        metalness: 0.04,
      }),
    [travertineTex]
  );

  const timberMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: oakTex,
        color: '#a97e57',
        roughness: 0.68,
        metalness: 0.02,
      }),
    [oakTex]
  );

  const steelMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1b2026',
        roughness: 0.34,
        metalness: 0.85,
      }),
    []
  );

  const cobaltSteelMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1f4e6c',
        roughness: 0.42,
        metalness: 0.62,
      }),
    []
  );

  const glassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#a6c0ce',
        roughness: 0.06,
        metalness: 0.08,
        transmission: 0.72,
        transparent: true,
        opacity: 0.76,
        ior: 1.5,
      }),
    []
  );

  useEffect(() => {
    return () => {
      concreteTex?.dispose();
      travertineTex?.dispose();
      oakTex?.dispose();
      concreteMat.dispose();
      travertineMat.dispose();
      timberMat.dispose();
      steelMat.dispose();
      cobaltSteelMat.dispose();
      glassMat.dispose();
    };
  }, [
    concreteTex,
    travertineTex,
    oakTex,
    concreteMat,
    travertineMat,
    timberMat,
    steelMat,
    cobaltSteelMat,
    glassMat,
  ]);

  return (
    <group position={[0, -0.65, 0]}>
      {/* Stepped Topographic Site Plinth */}
      <mesh receiveShadow position={[0, 0.08, 0]} material={travertineMat}>
        <boxGeometry args={[14, 0.16, 10.6]} />
      </mesh>
      <mesh receiveShadow position={[-0.4, 0.24, -0.3]} material={concreteMat}>
        <boxGeometry args={[11.6, 0.18, 8.6]} />
      </mesh>

      {/* Architectural Reflecting Basin */}
      <mesh receiveShadow position={[2.6, 0.34, 2.15]}>
        <boxGeometry args={[5.2, 0.04, 3.3]} />
        <meshStandardMaterial color="#1d2c35" roughness={0.08} metalness={0.6} />
      </mesh>

      {/* Ground Level Core & Structural Shear Wall */}
      <mesh castShadow receiveShadow position={[-1.6, 1.45, -0.7]} material={concreteMat}>
        <boxGeometry args={[5.6, 2.25, 4.5]} />
      </mesh>

      {/* Ground Level Glazed Pavilion + Mullions */}
      <mesh position={[1.45, 1.4, -0.4]}>
        <boxGeometry args={[3.5, 2.05, 3.5]} />
        <meshStandardMaterial
          color="#d9ceb8"
          emissive={interiorEmissive}
          emissiveIntensity={interiorIntensity}
          roughness={0.65}
        />
      </mesh>
      <mesh position={[1.5, 1.4, -0.4]} material={glassMat}>
        <boxGeometry args={[3.6, 2.12, 3.65]} />
      </mesh>
      {[-0.2, 0.95, 2.1, 3.25].map((x) => (
        <mesh key={`gm-${x}`} castShadow position={[x, 1.4, 1.43]} material={steelMat}>
          <boxGeometry args={[0.06, 2.15, 0.08]} />
        </mesh>
      ))}

      {/* Perimeter Structural Steel Columns */}
      {[-4.2, -1.6, 1.0, 3.8].map((x) => (
        <mesh key={`col-${x}`} castShadow position={[x, 1.45, 2.1]} material={steelMat}>
          <boxGeometry args={[0.16, 2.3, 0.16]} />
        </mesh>
      ))}

      {/* Cantilevered Floor Slab + Timber Soffit */}
      <mesh castShadow receiveShadow position={[0.1, 2.72, 0.15]} material={concreteMat}>
        <boxGeometry args={[10.4, 0.28, 6.5]} />
      </mesh>
      <mesh position={[0.1, 2.56, 0.15]} material={timberMat}>
        <boxGeometry args={[10.1, 0.05, 6.2]} />
      </mesh>

      {/* Upper Level Architectural Volume */}
      <mesh castShadow receiveShadow position={[-1.0, 3.9, -0.35]} material={travertineMat}>
        <boxGeometry args={[6.4, 2.1, 4.3]} />
      </mesh>
      <mesh position={[2.25, 3.9, -0.15]}>
        <boxGeometry args={[2.9, 1.9, 3.6]} />
        <meshStandardMaterial
          color="#dfd4be"
          emissive={interiorEmissive}
          emissiveIntensity={interiorIntensity}
          roughness={0.55}
        />
      </mesh>
      <mesh position={[2.3, 3.9, -0.15]} material={glassMat}>
        <boxGeometry args={[3.0, 1.96, 3.7]} />
      </mesh>

      {/* Brise-Soleil Vertical Fins */}
      {[-2.8, -2.2, -1.6, -1.0, -0.4, 0.2].map((x, idx) => (
        <mesh key={`fin-${idx}`} castShadow position={[x, 3.9, 1.9]} material={cobaltSteelMat}>
          <boxGeometry args={[0.07, 2.05, 0.32]} />
        </mesh>
      ))}

      {/* Roof Canopy, Clerestory Monitor & Fascia */}
      <mesh castShadow receiveShadow position={[0.05, 5.08, 0.05]} material={steelMat}>
        <boxGeometry args={[9.8, 0.2, 5.6]} />
      </mesh>
      <mesh castShadow position={[-0.6, 5.36, -0.2]} material={concreteMat}>
        <boxGeometry args={[4.4, 0.38, 2.2]} />
      </mesh>
    </group>
  );
}

function HeroCameraRig({ resetTrigger, reducedMotion }) {
  const controlsRef = useRef();
  const { camera, pointer } = useThree();
  const targetPos = useMemo(() => new THREE.Vector3(11.8, 5.1, 11.8), []);

  useEffect(() => {
    camera.position.set(11.8, 5.1, 11.8);
    if (controlsRef.current) {
      controlsRef.current.target.set(0, 1.65, 0);
      controlsRef.current.update();
    }
  }, [resetTrigger, camera]);

  useFrame(() => {
    if (reducedMotion || !controlsRef.current) return;
    const scrollOffset = typeof window !== 'undefined' ? Math.min(window.scrollY / 900, 1) : 0;
    const desiredY = 5.1 - scrollOffset * 1.3 + pointer.y * 0.32;
    targetPos.set(11.8 + pointer.x * 0.5, desiredY, 11.8);
    camera.position.lerp(targetPos, 0.03);
    controlsRef.current.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      enableZoom={true}
      minDistance={7.5}
      maxDistance={21}
      maxPolarAngle={Math.PI / 2.1}
      minPolarAngle={Math.PI / 6}
      target={[0, 1.65, 0]}
    />
  );
}

export function HeroArchitecturalScene({
  lightingMode = 'day',
  resetTrigger = 0,
  reducedMotion = false,
}) {
  const isDusk = lightingMode === 'dusk';

  return (
    <>
      <color attach="background" args={[isDusk ? '#101419' : '#181e24']} />
      <fog attach="fog" args={[isDusk ? '#101419' : '#181e24', 20, 46]} />

      <StudioEnvironment isDusk={isDusk} />
      <ambientLight intensity={isDusk ? 0.25 : 0.48} />
      <hemisphereLight
        args={[isDusk ? '#6b829e' : '#f4f1ea', '#1e242b', isDusk ? 0.38 : 0.65]}
      />
      <directionalLight
        castShadow
        position={isDusk ? [-11, 8, 9] : [13, 17, 11]}
        intensity={isDusk ? 1.2 : 2.1}
        color={isDusk ? '#e8aa78' : '#fff9f0'}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={48}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-bias={-0.0004}
      />

      <ArchitecturalPavilion isDusk={isDusk} />
      <ContactShadows position={[0, -0.65, 0]} opacity={0.48} scale={28} blur={2.1} far={6} />
      <HeroCameraRig resetTrigger={resetTrigger} reducedMotion={reducedMotion} />
    </>
  );
}
