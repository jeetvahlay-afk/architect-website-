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

function ConstructionModel({ stage }) {
  const concreteTex = useMemo(() => createBoardFormedConcreteTexture(), []);
  const travertineTex = useMemo(() => createTravertineTexture(), []);
  const oakTex = useMemo(() => createOakTimberTexture(), []);

  const concreteMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: concreteTex,
        color: '#b7b3aa',
        roughness: 0.86,
        metalness: 0.05,
      }),
    [concreteTex]
  );
  const steelMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#20262d',
        roughness: 0.35,
        metalness: 0.85,
      }),
    []
  );
  const envelopeMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#dcd7cc',
        roughness: 0.78,
        metalness: 0.04,
      }),
    []
  );
  const travertineMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: travertineTex,
        color: '#e0d9ca',
        roughness: 0.58,
        metalness: 0.05,
      }),
    [travertineTex]
  );
  const timberMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: oakTex,
        color: '#a37750',
        roughness: 0.65,
      }),
    [oakTex]
  );
  const glassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#9db7c4',
        roughness: 0.08,
        metalness: 0.08,
        transmission: 0.68,
        transparent: true,
        opacity: 0.76,
      }),
    []
  );

  useEffect(() => {
    return () => {
      concreteTex?.dispose();
      travertineTex?.dispose();
      oakTex?.dispose();
      concreteMat.dispose();
      steelMat.dispose();
      envelopeMat.dispose();
      travertineMat.dispose();
      timberMat.dispose();
      glassMat.dispose();
    };
  }, [
    concreteTex,
    travertineTex,
    oakTex,
    concreteMat,
    steelMat,
    envelopeMat,
    travertineMat,
    timberMat,
    glassMat,
  ]);

  const colPositions = [
    [-3.2, -2.1],
    [0, -2.1],
    [3.2, -2.1],
    [-3.2, 2.1],
    [0, 2.1],
    [3.2, 2.1],
  ];

  return (
    <group position={[0, -0.55, 0]}>
      {/* STAGE 1: Foundation & Substructure */}
      <mesh receiveShadow position={[0, 0.08, 0]}>
        <boxGeometry args={[11, 0.16, 8]} />
        <meshStandardMaterial color="#3c4045" roughness={0.95} />
      </mesh>
      <mesh receiveShadow position={[0, 0.24, 0]} material={concreteMat}>
        <boxGeometry args={[9.4, 0.2, 6.6]} />
      </mesh>
      {colPositions.map(([x, z], i) => (
        <group key={`footing-${i}`} position={[x, 0.44, z]}>
          <mesh castShadow material={concreteMat}>
            <boxGeometry args={[0.88, 0.24, 0.88]} />
          </mesh>
          <mesh position={[0, 0.22, 0]} material={steelMat}>
            <boxGeometry args={[0.42, 0.08, 0.42]} />
          </mesh>
        </group>
      ))}
      {/* Perimeter Grade Beams */}
      <mesh castShadow position={[0, 0.38, -2.1]} material={concreteMat}>
        <boxGeometry args={[6.6, 0.22, 0.26]} />
      </mesh>
      <mesh castShadow position={[0, 0.38, 2.1]} material={concreteMat}>
        <boxGeometry args={[6.6, 0.22, 0.26]} />
      </mesh>

      {/* STAGE 2: Structural Framework */}
      {stage >= 2 && (
        <group>
          {colPositions.map(([x, z], i) => (
            <mesh key={`col-${i}`} castShadow position={[x, 2.35, z]} material={steelMat}>
              <boxGeometry args={[0.24, 3.7, 0.24]} />
            </mesh>
          ))}
          {/* Level 1 & Level 2 Slabs */}
          <mesh castShadow receiveShadow position={[0, 2.25, 0]} material={concreteMat}>
            <boxGeometry args={[7.4, 0.24, 5.1]} />
          </mesh>
          <mesh castShadow receiveShadow position={[0, 4.15, 0]} material={concreteMat}>
            <boxGeometry args={[7.6, 0.24, 5.3]} />
          </mesh>
          {/* Shear Core Shaft */}
          <mesh castShadow position={[-2.2, 2.35, -0.8]} material={concreteMat}>
            <boxGeometry args={[1.6, 4.0, 1.9]} />
          </mesh>
          {/* Steel Primary Roof Beams */}
          {[-3.2, 0, 3.2].map((x, idx) => (
            <mesh key={`beam-${idx}`} castShadow position={[x, 4.35, 0]} material={steelMat}>
              <boxGeometry args={[0.18, 0.2, 5.3]} />
            </mesh>
          ))}
        </group>
      )}

      {/* STAGE 3: Building Envelope & Roofing */}
      {stage >= 3 && (
        <group>
          <mesh castShadow receiveShadow position={[-1.4, 1.3, -2.35]} material={envelopeMat}>
            <boxGeometry args={[4.2, 1.85, 0.22]} />
          </mesh>
          <mesh castShadow receiveShadow position={[-1.4, 3.2, -2.35]} material={envelopeMat}>
            <boxGeometry args={[4.2, 1.75, 0.22]} />
          </mesh>
          <mesh castShadow receiveShadow position={[-3.45, 2.25, -0.2]} material={envelopeMat}>
            <boxGeometry args={[0.22, 3.65, 4.3]} />
          </mesh>
          <mesh castShadow receiveShadow position={[0, 4.42, 0]} material={steelMat}>
            <boxGeometry args={[7.8, 0.16, 5.5]} />
          </mesh>
        </group>
      )}

      {/* STAGE 4: Exterior & Interior Finishing */}
      {stage >= 4 && (
        <group>
          <mesh position={[1.4, 1.3, 0.05]} material={glassMat}>
            <boxGeometry args={[3.9, 1.8, 4.6]} />
          </mesh>
          <mesh position={[1.4, 3.2, 0.05]} material={glassMat}>
            <boxGeometry args={[3.9, 1.7, 4.6]} />
          </mesh>
          <mesh position={[0, 2.1, 0]} material={timberMat}>
            <boxGeometry args={[7.2, 0.05, 4.9]} />
          </mesh>
          {[-2.8, -2.2, -1.6, -1.0].map((x, idx) => (
            <mesh key={`fin-${idx}`} castShadow position={[x, 3.2, 2.58]} material={travertineMat}>
              <boxGeometry args={[0.12, 1.8, 0.28]} />
            </mesh>
          ))}
        </group>
      )}

      {/* STAGE 5: Completed Structure & Handover */}
      {stage >= 5 && (
        <group>
          <mesh receiveShadow position={[0, 0.12, 4.5]} material={travertineMat}>
            <boxGeometry args={[11, 0.1, 2.6]} />
          </mesh>
          <mesh position={[2.2, 0.19, 4.5]}>
            <boxGeometry args={[3.8, 0.06, 1.6]} />
            <meshStandardMaterial color="#1d2c35" roughness={0.1} metalness={0.55} />
          </mesh>
          <pointLight position={[1.4, 3.1, 0]} intensity={1.9} distance={8} color="#f2c48d" />
        </group>
      )}
    </group>
  );
}

function StageCameraRig({ cameraPosition, cameraTarget, resetTrigger }) {
  const controlsRef = useRef();
  const { camera } = useThree();
  const desiredPos = useMemo(() => new THREE.Vector3(...cameraPosition), [cameraPosition]);
  const desiredTarget = useMemo(() => new THREE.Vector3(...cameraTarget), [cameraTarget]);

  useEffect(() => {
    desiredPos.set(...cameraPosition);
    desiredTarget.set(...cameraTarget);
  }, [cameraPosition, cameraTarget, resetTrigger, desiredPos, desiredTarget]);

  useFrame(() => {
    if (!controlsRef.current) return;
    camera.position.lerp(desiredPos, 0.06);
    controlsRef.current.target.lerp(desiredTarget, 0.06);
    controlsRef.current.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      minDistance={6}
      maxDistance={22}
      maxPolarAngle={Math.PI / 2.05}
    />
  );
}

export function ConstructionStagesScene({
  stage = 1,
  cameraPosition = [9, 4.5, 9],
  cameraTarget = [0, 0.5, 0],
  resetTrigger = 0,
}) {
  return (
    <>
      <color attach="background" args={['#14191f']} />
      <StudioEnvironment isDusk={false} />
      <ambientLight intensity={0.45} />
      <hemisphereLight args={['#f5f3ee', '#1e242b', 0.65]} />
      <directionalLight
        castShadow
        position={[11, 15, 9]}
        intensity={2.0}
        color="#fff8ee"
        shadow-mapSize={[1024, 1024]}
      />
      <ConstructionModel stage={stage} />
      <ContactShadows position={[0, -0.55, 0]} opacity={0.42} scale={22} blur={2} far={5} />
      <StageCameraRig
        cameraPosition={cameraPosition}
        cameraTarget={cameraTarget}
        resetTrigger={resetTrigger}
      />
    </>
  );
}
