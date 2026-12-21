import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function ConstructionModel({ stage }) {
  const concreteMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#9c9a94', roughness: 0.88, metalness: 0.05 }),
    []
  );
  const steelMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#2b2e33', roughness: 0.4, metalness: 0.8 }),
    []
  );
  const envelopeMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#dcd6ca', roughness: 0.78, metalness: 0.05 }),
    []
  );
  const claddingMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#9c6644', roughness: 0.42, metalness: 0.55 }),
    []
  );
  const glassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#8da6b2',
        roughness: 0.1,
        metalness: 0.1,
        transmission: 0.65,
        transparent: true,
        opacity: 0.76,
      }),
    []
  );

  useEffect(() => {
    return () => {
      concreteMat.dispose();
      steelMat.dispose();
      envelopeMat.dispose();
      claddingMat.dispose();
      glassMat.dispose();
    };
  }, [concreteMat, steelMat, envelopeMat, claddingMat, glassMat]);

  const colPositions = [
    [-3, -2],
    [0, -2],
    [3, -2],
    [-3, 2],
    [0, 2],
    [3, 2],
  ];

  return (
    <group position={[0, -0.5, 0]}>
      {/* STAGE 1: Foundation & Substructure */}
      <mesh receiveShadow position={[0, 0.15, 0]} material={concreteMat}>
        <boxGeometry args={[9.5, 0.3, 6.8]} />
      </mesh>
      {colPositions.map(([x, z], i) => (
        <mesh key={`footing-${i}`} castShadow position={[x, 0.38, z]} material={concreteMat}>
          <boxGeometry args={[0.75, 0.25, 0.75]} />
        </mesh>
      ))}

      {/* STAGE 2: Structural Framework */}
      {stage >= 2 && (
        <group>
          {colPositions.map(([x, z], i) => (
            <mesh key={`col-${i}`} castShadow position={[x, 2.3, z]} material={steelMat}>
              <boxGeometry args={[0.26, 3.6, 0.26]} />
            </mesh>
          ))}
          {/* Level 1 & Level 2 Slabs */}
          <mesh castShadow receiveShadow position={[0, 2.2, 0]} material={concreteMat}>
            <boxGeometry args={[7.2, 0.24, 5.0]} />
          </mesh>
          <mesh castShadow receiveShadow position={[0, 4.1, 0]} material={concreteMat}>
            <boxGeometry args={[7.4, 0.24, 5.2]} />
          </mesh>
          {/* Core Shaft */}
          <mesh castShadow position={[-2.1, 2.3, -0.8]} material={concreteMat}>
            <boxGeometry args={[1.6, 4.0, 1.8]} />
          </mesh>
        </group>
      )}

      {/* STAGE 3: Building Envelope & Roofing */}
      {stage >= 3 && (
        <group>
          <mesh castShadow receiveShadow position={[-1.4, 1.25, -2.35]} material={envelopeMat}>
            <boxGeometry args={[4.2, 1.85, 0.22]} />
          </mesh>
          <mesh castShadow receiveShadow position={[-1.4, 3.15, -2.35]} material={envelopeMat}>
            <boxGeometry args={[4.2, 1.75, 0.22]} />
          </mesh>
          <mesh castShadow receiveShadow position={[0, 4.3, 0]} material={steelMat}>
            <boxGeometry args={[7.6, 0.18, 5.4]} />
          </mesh>
        </group>
      )}

      {/* STAGE 4: Exterior & Interior Finishing */}
      {stage >= 4 && (
        <group>
          <mesh position={[1.4, 1.25, 0.1]} material={glassMat}>
            <boxGeometry args={[3.9, 1.8, 4.6]} />
          </mesh>
          <mesh position={[1.4, 3.15, 0.1]} material={glassMat}>
            <boxGeometry args={[3.9, 1.7, 4.6]} />
          </mesh>
          {[-2.8, -2.2, -1.6, -1.0].map((x, idx) => (
            <mesh key={`fin-${idx}`} castShadow position={[x, 3.15, 2.55]} material={claddingMat}>
              <boxGeometry args={[0.1, 1.75, 0.24]} />
            </mesh>
          ))}
        </group>
      )}

      {/* STAGE 5: Completed Structure & Handover */}
      {stage >= 5 && (
        <group>
          <mesh receiveShadow position={[0, 0.02, 4.6]} material={envelopeMat}>
            <boxGeometry args={[10.5, 0.06, 2.4]} />
          </mesh>
          <mesh position={[2.2, 0.08, 4.6]}>
            <boxGeometry args={[3.6, 0.08, 1.6]} />
            <meshStandardMaterial color="#273238" roughness={0.15} metalness={0.4} />
          </mesh>
          <pointLight position={[1.4, 3.1, 0]} intensity={1.8} distance={8} color="#f2c48d" />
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
      <color attach="background" args={['#17191b']} />
      <ambientLight intensity={0.6} />
      <hemisphereLight args={['#f4f1ea', '#242628', 0.75]} />
      <directionalLight
        castShadow
        position={[11, 15, 9]}
        intensity={2.0}
        color="#fff6e9"
        shadow-mapSize={[1024, 1024]}
      />
      <ConstructionModel stage={stage} />
      <ContactShadows position={[0, -0.5, 0]} opacity={0.4} scale={22} blur={2} far={5} />
      <StageCameraRig
        cameraPosition={cameraPosition}
        cameraTarget={cameraTarget}
        resetTrigger={resetTrigger}
      />
    </>
  );
}
