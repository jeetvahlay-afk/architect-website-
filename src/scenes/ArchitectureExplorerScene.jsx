import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { ARCHITECTURE_FLOORS } from '../data/architectureData';
import { StudioEnvironment } from './StudioEnvironment';
import { createTravertineTexture } from './materials/proceduralTextures';

function FloorCameraRig({ selectedFloor, resetTrigger }) {
  const controlsRef = useRef();
  const { camera } = useThree();
  const active = ARCHITECTURE_FLOORS.find((f) => f.id === selectedFloor);
  const desiredPos = useMemo(
    () => new THREE.Vector3(...(active ? active.cameraPosition : [12, 6, 12])),
    [active]
  );
  const desiredTarget = useMemo(
    () => new THREE.Vector3(...(active ? active.cameraTarget : [0, 2.5, 0])),
    [active]
  );

  useEffect(() => {
    desiredPos.set(...(active ? active.cameraPosition : [12, 6, 12]));
    desiredTarget.set(...(active ? active.cameraTarget : [0, 2.5, 0]));
  }, [active, resetTrigger, desiredPos, desiredTarget]);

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

export function ArchitectureExplorerScene({
  selectedFloor = null,
  onSelectFloor,
  lightingMode = 'day',
  resetTrigger = 0,
}) {
  const isDusk = lightingMode === 'dusk';
  const travertineTex = useMemo(() => createTravertineTexture(), []);

  useEffect(() => {
    return () => {
      travertineTex?.dispose();
    };
  }, [travertineTex]);

  return (
    <>
      <color attach="background" args={[isDusk ? '#101419' : '#181e24']} />
      <StudioEnvironment isDusk={isDusk} />
      <ambientLight intensity={isDusk ? 0.25 : 0.5} />
      <directionalLight
        castShadow
        position={isDusk ? [-9, 9, 8] : [11, 14, 10]}
        intensity={isDusk ? 1.15 : 1.95}
        color={isDusk ? '#e8aa78' : '#fff8ed'}
      />

      <group position={[0, -0.8, 0]}>
        <mesh receiveShadow position={[0, -0.2, 0]}>
          <boxGeometry args={[12.5, 0.3, 9.4]} />
          <meshStandardMaterial color="#2c333b" roughness={0.88} />
        </mesh>

        {/* Central Vertical Core */}
        <mesh castShadow position={[-1.8, 2.7, -0.6]}>
          <boxGeometry args={[1.4, 5.6, 1.8]} />
          <meshStandardMaterial color="#1f252c" roughness={0.6} metalness={0.4} />
        </mesh>

        {ARCHITECTURE_FLOORS.map((floor) => {
          const isSelected = selectedFloor === floor.id;
          return (
            <mesh
              key={floor.id}
              castShadow
              receiveShadow
              position={[0, floor.yCenter, 0]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectFloor?.(floor.id);
              }}
              onPointerOver={() => {
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'auto';
              }}
            >
              <boxGeometry args={floor.size} />
              <meshStandardMaterial
                map={travertineTex}
                color={isSelected ? '#457b9d' : '#dcd6ca'}
                emissive={isSelected ? '#1f4e6c' : '#000000'}
                emissiveIntensity={isSelected ? 0.4 : 0}
                roughness={0.55}
                metalness={0.14}
              />
            </mesh>
          );
        })}
      </group>

      <ContactShadows position={[0, -0.95, 0]} opacity={0.45} scale={22} blur={2} far={5} />
      <FloorCameraRig selectedFloor={selectedFloor} resetTrigger={resetTrigger} />
    </>
  );
}
