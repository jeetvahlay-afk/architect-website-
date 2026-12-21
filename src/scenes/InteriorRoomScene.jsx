import { useEffect, useMemo, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import { StudioEnvironment } from './StudioEnvironment';
import {
  createBoardFormedConcreteTexture,
  createOakTimberTexture,
  createTravertineTexture,
} from './materials/proceduralTextures';

const WALL_COLORS = {
  ivory: '#efeae0',
  concrete: '#a8a7a1',
  sandstone: '#d2bfa6',
};

const LIGHTING_PRESETS = {
  daylight: { bg: '#1b2026', ambient: 0.65, dirColor: '#fff9ef', dirIntensity: 1.85, lamp: 0.2 },
  evening: { bg: '#101318', ambient: 0.24, dirColor: '#e8a472', dirIntensity: 0.7, lamp: 2.3 },
  studio: { bg: '#171b20', ambient: 0.85, dirColor: '#ffffff', dirIntensity: 1.4, lamp: 0.85 },
};

function RoomCameraRig({ resetTrigger }) {
  const controlsRef = useRef();
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(5.4, 2.8, 5.4);
    if (controlsRef.current) {
      controlsRef.current.target.set(0, 1.1, 0);
      controlsRef.current.update();
    }
  }, [resetTrigger, camera]);

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      minDistance={3.2}
      maxDistance={9.5}
      maxPolarAngle={Math.PI / 2.05}
      minPolarAngle={Math.PI / 6}
      target={[0, 1.1, 0]}
    />
  );
}

export function InteriorRoomScene({
  wallFinish = 'ivory',
  floorFinish = 'oak',
  lightingPreset = 'daylight',
  stylePreset = 'minimalist',
  resetTrigger = 0,
}) {
  const concreteTex = useMemo(() => createBoardFormedConcreteTexture(), []);
  const travertineTex = useMemo(() => createTravertineTexture(), []);
  const oakTex = useMemo(() => createOakTimberTexture(), []);

  useEffect(() => {
    return () => {
      concreteTex?.dispose();
      travertineTex?.dispose();
      oakTex?.dispose();
    };
  }, [concreteTex, travertineTex, oakTex]);

  const wallColor = WALL_COLORS[wallFinish] || WALL_COLORS.ivory;
  const light = LIGHTING_PRESETS[lightingPreset] || LIGHTING_PRESETS.daylight;

  const floorConfig =
    floorFinish === 'travertine'
      ? { map: travertineTex, color: '#dfd7c8', roughness: 0.44, metalness: 0.04 }
      : floorFinish === 'concrete'
        ? { map: concreteTex, color: '#8d9092', roughness: 0.34, metalness: 0.1 }
        : { map: oakTex, color: '#9c7450', roughness: 0.58, metalness: 0.04 };

  const sofaColor =
    stylePreset === 'luxury' ? '#3d352e' : stylePreset === 'contemporary' ? '#272c32' : '#d5cfc4';
  const accentMetal = stylePreset === 'luxury' ? '#9b8462' : '#1b2026';

  return (
    <>
      <color attach="background" args={[light.bg]} />
      <StudioEnvironment isDusk={lightingPreset === 'evening'} />
      <ambientLight intensity={light.ambient} />
      <directionalLight
        castShadow
        position={[6, 8, 5]}
        intensity={light.dirIntensity}
        color={light.dirColor}
      />
      <pointLight position={[-1.8, 2.4, -1.2]} intensity={light.lamp} distance={7} color="#f5ca93" />

      <group position={[0, -0.5, 0]}>
        {/* Architectural Floor Slab */}
        <mesh receiveShadow position={[0, 0, 0]}>
          <boxGeometry args={[7.2, 0.16, 6.2]} />
          <meshStandardMaterial
            map={floorConfig.map}
            color={floorConfig.color}
            roughness={floorConfig.roughness}
            metalness={floorConfig.metalness}
          />
        </mesh>

        {/* Back & Side Architectural Walls */}
        <mesh receiveShadow position={[0, 1.85, -3.02]}>
          <boxGeometry args={[7.2, 3.6, 0.16]} />
          <meshStandardMaterial
            map={wallFinish === 'concrete' ? concreteTex : travertineTex}
            color={wallColor}
            roughness={0.84}
          />
        </mesh>
        <mesh receiveShadow position={[-3.52, 1.85, 0]}>
          <boxGeometry args={[0.16, 3.6, 6.2]} />
          <meshStandardMaterial
            map={wallFinish === 'concrete' ? concreteTex : travertineTex}
            color={wallColor}
            roughness={0.84}
          />
        </mesh>

        {/* Architectural Feature Hearth / Credenza */}
        <mesh castShadow receiveShadow position={[0.4, 0.35, -2.5]}>
          <boxGeometry args={[3.4, 0.48, 0.55]} />
          <meshStandardMaterial map={travertineTex} color="#ddd6c8" roughness={0.5} />
        </mesh>

        {/* Low-Profile Lounge Sofa */}
        <mesh castShadow receiveShadow position={[-0.4, 0.35, -1.1]}>
          <boxGeometry args={[2.9, 0.44, 1.05]} />
          <meshStandardMaterial color={sofaColor} roughness={0.8} />
        </mesh>
        <mesh castShadow receiveShadow position={[-0.4, 0.72, -1.52]}>
          <boxGeometry args={[2.9, 0.42, 0.24]} />
          <meshStandardMaterial color={sofaColor} roughness={0.82} />
        </mesh>

        {/* Monolith Coffee Table */}
        <mesh castShadow receiveShadow position={[-0.4, 0.26, 0.4]}>
          <boxGeometry args={[1.6, 0.32, 0.88]} />
          <meshStandardMaterial color={accentMetal} roughness={0.32} metalness={0.62} />
        </mesh>

        {/* Sculptural Floor Lamp */}
        <mesh castShadow position={[-2.45, 1.15, -1.85]}>
          <cylinderGeometry args={[0.03, 0.03, 2.1, 16]} />
          <meshStandardMaterial color={accentMetal} roughness={0.28} metalness={0.78} />
        </mesh>
        <mesh position={[-2.45, 2.2, -1.85]}>
          <cylinderGeometry args={[0.24, 0.3, 0.32, 24]} />
          <meshStandardMaterial
            color="#f4efe6"
            emissive="#f5ca93"
            emissiveIntensity={light.lamp * 0.45}
            roughness={0.6}
          />
        </mesh>
      </group>

      <ContactShadows position={[0, -0.41, 0]} opacity={0.35} scale={12} blur={2} far={4} />
      <RoomCameraRig resetTrigger={resetTrigger} />
    </>
  );
}
