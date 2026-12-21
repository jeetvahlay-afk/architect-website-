import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function ArchitecturalBuilding({ isDusk }) {
  const interiorEmissive = isDusk ? '#e8b878' : '#2c2f33';
  const interiorIntensity = isDusk ? 0.65 : 0.05;

  const concreteMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#c8c3b8',
        roughness: 0.85,
        metalness: 0.05,
      }),
    []
  );

  const darkSteelMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1e2022',
        roughness: 0.38,
        metalness: 0.78,
      }),
    []
  );

  const copperMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#9c6644',
        roughness: 0.35,
        metalness: 0.65,
      }),
    []
  );

  const glassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#88a0ab',
        roughness: 0.08,
        metalness: 0.1,
        transmission: 0.68,
        transparent: true,
        opacity: 0.78,
      }),
    []
  );

  useEffect(() => {
    return () => {
      concreteMat.dispose();
      darkSteelMat.dispose();
      copperMat.dispose();
      glassMat.dispose();
    };
  }, [concreteMat, darkSteelMat, copperMat, glassMat]);

  return (
    <group position={[0, -0.5, 0]}>
      {/* Site Podium & Plinth */}
      <mesh receiveShadow position={[0, 0.15, 0]} material={concreteMat}>
        <boxGeometry args={[12, 0.3, 9]} />
      </mesh>

      {/* Reflecting Basin */}
      <mesh receiveShadow position={[2.8, 0.31, 2.2]}>
        <boxGeometry args={[4.8, 0.04, 3.2]} />
        <meshStandardMaterial color="#273238" roughness={0.12} metalness={0.45} />
      </mesh>

      {/* Ground Floor Core & Interior Glow */}
      <mesh castShadow receiveShadow position={[-1.4, 1.4, -0.6]} material={concreteMat}>
        <boxGeometry args={[5.8, 2.2, 4.6]} />
      </mesh>
      <mesh position={[1.4, 1.35, -0.4]}>
        <boxGeometry args={[3.4, 2.0, 3.6]} />
        <meshStandardMaterial
          color="#d9c6a5"
          emissive={interiorEmissive}
          emissiveIntensity={interiorIntensity}
          roughness={0.6}
        />
      </mesh>
      <mesh position={[1.45, 1.35, -0.4]} material={glassMat}>
        <boxGeometry args={[3.5, 2.05, 3.7]} />
      </mesh>

      {/* Structural Steel Columns */}
      {[-3.8, -1.2, 1.4, 3.8].map((x) => (
        <mesh key={`col-front-${x}`} castShadow position={[x, 1.4, 2.0]} material={darkSteelMat}>
          <boxGeometry args={[0.18, 2.3, 0.18]} />
        </mesh>
      ))}

      {/* Cantilevered Upper Floor Slab */}
      <mesh castShadow receiveShadow position={[0.2, 2.65, 0.2]} material={concreteMat}>
        <boxGeometry args={[9.8, 0.32, 6.2]} />
      </mesh>

      {/* Upper Level Volume */}
      <mesh castShadow receiveShadow position={[-0.8, 3.85, -0.3]} material={concreteMat}>
        <boxGeometry args={[6.4, 2.1, 4.2]} />
      </mesh>
      <mesh position={[2.2, 3.85, -0.1]}>
        <boxGeometry args={[2.6, 1.9, 3.5]} />
        <meshStandardMaterial
          color="#dfd1b8"
          emissive={interiorEmissive}
          emissiveIntensity={interiorIntensity}
          roughness={0.5}
        />
      </mesh>
      <mesh position={[2.22, 3.85, -0.1]} material={glassMat}>
        <boxGeometry args={[2.7, 1.98, 3.6]} />
      </mesh>

      {/* Architectural Copper Louvers */}
      {[-2.2, -1.6, -1.0, -0.4, 0.2].map((x, idx) => (
        <mesh
          key={`louver-${idx}`}
          castShadow
          position={[x, 3.85, 1.92]}
          material={copperMat}
        >
          <boxGeometry args={[0.08, 2.05, 0.28]} />
        </mesh>
      ))}

      {/* Roof Canopy & Parapet */}
      <mesh castShadow receiveShadow position={[0.1, 5.05, 0]} material={darkSteelMat}>
        <boxGeometry args={[9.2, 0.22, 5.4]} />
      </mesh>
    </group>
  );
}

function HeroCameraRig({ resetTrigger, reducedMotion }) {
  const controlsRef = useRef();
  const { camera, pointer } = useThree();
  const targetPos = useMemo(() => new THREE.Vector3(11.5, 5.2, 11.5), []);

  useEffect(() => {
    camera.position.set(11.5, 5.2, 11.5);
    if (controlsRef.current) {
      controlsRef.current.target.set(0, 1.6, 0);
      controlsRef.current.update();
    }
  }, [resetTrigger, camera]);

  useFrame(() => {
    if (reducedMotion || !controlsRef.current) return;
    const scrollOffset = typeof window !== 'undefined' ? Math.min(window.scrollY / 900, 1) : 0;
    const desiredY = 5.2 - scrollOffset * 1.4 + pointer.y * 0.35;
    targetPos.set(11.5 + pointer.x * 0.55, desiredY, 11.5);
    camera.position.lerp(targetPos, 0.03);
    controlsRef.current.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      enableZoom={true}
      minDistance={7}
      maxDistance={20}
      maxPolarAngle={Math.PI / 2.1}
      minPolarAngle={Math.PI / 6}
      target={[0, 1.6, 0]}
    />
  );
}

export function HeroArchitecturalScene({ lightingMode = 'day', resetTrigger = 0, reducedMotion = false }) {
  const isDusk = lightingMode === 'dusk';

  return (
    <>
      <color attach="background" args={[isDusk ? '#12151a' : '#1b1d1f']} />
      <fog attach="fog" args={[isDusk ? '#12151a' : '#1b1d1f', 18, 42]} />

      <ambientLight intensity={isDusk ? 0.35 : 0.65} />
      <hemisphereLight
        args={[isDusk ? '#6b7e99' : '#f4f1ea', '#252627', isDusk ? 0.45 : 0.8]}
      />
      <directionalLight
        castShadow
        position={isDusk ? [-10, 8, 8] : [12, 16, 10]}
        intensity={isDusk ? 1.15 : 2.1}
        color={isDusk ? '#e8a472' : '#fff8ec'}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={45}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-bias={-0.0005}
      />

      <ArchitecturalBuilding isDusk={isDusk} />
      <ContactShadows position={[0, -0.5, 0]} opacity={0.45} scale={26} blur={2.2} far={6} />
      <HeroCameraRig resetTrigger={resetTrigger} reducedMotion={reducedMotion} />
    </>
  );
}
