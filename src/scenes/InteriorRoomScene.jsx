import { useEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';

const WALL_COLORS = {
  ivory: '#efeae0',
  concrete: '#9f9e99',
  sandstone: '#d2bfa6',
};

const FLOOR_MATERIALS = {
  oak: { color: '#8f6949', roughness: 0.58, metalness: 0.05 },
  travertine: { color: '#ddd4c4', roughness: 0.42, metalness: 0.04 },
  concrete: { color: '#787a7b', roughness: 0.32, metalness: 0.1 },
};

const LIGHTING_PRESETS = {
  daylight: { bg: '#202224', ambient: 0.75, dirColor: '#fff9ef', dirIntensity: 1.85, lamp: 0.2 },
  evening: { bg: '#121316', ambient: 0.28, dirColor: '#e8a472', dirIntensity: 0.75, lamp: 2.2 },
  studio: { bg: '#1a1b1d', ambient: 0.9, dirColor: '#ffffff', dirIntensity: 1.4, lamp: 0.8 },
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
  const wallColor = WALL_COLORS[wallFinish] || WALL_COLORS.ivory;
  const floorMat = FLOOR_MATERIALS[floorFinish] || FLOOR_MATERIALS.oak;
  const light = LIGHTING_PRESETS[lightingPreset] || LIGHTING_PRESETS.daylight;

  const sofaColor =
    stylePreset === 'luxury' ? '#5c4333' : stylePreset === 'contemporary' ? '#2c2f33' : '#cbc5ba';
  const accentMetal = stylePreset === 'luxury' ? '#b0845c' : '#232527';

  return (
    <>
      <color attach="background" args={[light.bg]} />
      <ambientLight intensity={light.ambient} />
      <directionalLight
        castShadow
        position={[6, 8, 5]}
        intensity={light.dirIntensity}
        color={light.dirColor}
      />
      <pointLight position={[-1.8, 2.4, -1.2]} intensity={light.lamp} distance={7} color="#f5ca93" />

      <group position={[0, -0.5, 0]}>
        {/* Floor Slab */}
        <mesh receiveShadow position={[0, 0, 0]}>
          <boxGeometry args={[7, 0.16, 6]} />
          <meshStandardMaterial
            color={floorMat.color}
            roughness={floorMat.roughness}
            metalness={floorMat.metalness}
          />
        </mesh>

        {/* Back & Side Architectural Walls */}
        <mesh receiveShadow position={[0, 1.85, -2.92]}>
          <boxGeometry args={[7, 3.6, 0.16]} />
          <meshStandardMaterial color={wallColor} roughness={0.85} />
        </mesh>
        <mesh receiveShadow position={[-3.42, 1.85, 0]}>
          <boxGeometry args={[0.16, 3.6, 6]} />
          <meshStandardMaterial color={wallColor} roughness={0.85} />
        </mesh>

        {/* Architectural Sofa Base & Cushions */}
        <mesh castShadow receiveShadow position={[-0.4, 0.35, -1.2]}>
          <boxGeometry args={[2.8, 0.45, 1.05]} />
          <meshStandardMaterial color={sofaColor} roughness={0.78} />
        </mesh>
        <mesh castShadow receiveShadow position={[-0.4, 0.72, -1.62]}>
          <boxGeometry args={[2.8, 0.42, 0.24]} />
          <meshStandardMaterial color={sofaColor} roughness={0.8} />
        </mesh>

        {/* Low Monolith Coffee Table */}
        <mesh castShadow receiveShadow position={[-0.4, 0.26, 0.35]}>
          <boxGeometry args={[1.5, 0.32, 0.85]} />
          <meshStandardMaterial color={accentMetal} roughness={0.35} metalness={0.55} />
        </mesh>

        {/* Sculptural Floor Lamp */}
        <mesh castShadow position={[-2.35, 1.15, -1.8]}>
          <cylinderGeometry args={[0.03, 0.03, 2.1, 16]} />
          <meshStandardMaterial color={accentMetal} roughness={0.3} metalness={0.75} />
        </mesh>
        <mesh position={[-2.35, 2.2, -1.8]}>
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
