import { Environment, Lightformer } from '@react-three/drei';

export function StudioEnvironment({ isDusk = false }) {
  return (
    <Environment resolution={128}>
      <group rotation={[-Math.PI / 3, 0, 0]}>
        <Lightformer
          form="rect"
          intensity={isDusk ? 1.1 : 2.2}
          color={isDusk ? '#8ba2bd' : '#f7f6f2'}
          position={[0, 5, -4]}
          scale={[16, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={isDusk ? 1.8 : 1.4}
          color={isDusk ? '#e8a878' : '#d6e3ed'}
          position={[6, 2, 2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[12, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.6}
          color="#555e68"
          position={[-6, -3, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[18, 18, 1]}
        />
      </group>
    </Environment>
  );
}
