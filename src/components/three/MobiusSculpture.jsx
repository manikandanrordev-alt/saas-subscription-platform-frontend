import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float } from '@react-three/drei';

function MetallicRibbon({ mode = 'login' }) {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += delta * (mode === 'login' ? 0.18 : 0.24);
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.15 + state.pointer.y * 0.2;
    meshRef.current.rotation.z = state.pointer.x * 0.15;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.4}>
      <mesh ref={meshRef} scale={mode === 'login' ? 1.55 : 1.35}>
        <torusKnotGeometry args={[1.1, 0.32, 220, 36, 2, 3]} />
        <meshStandardMaterial
          color={mode === 'login' ? '#D8C3A5' : '#C7B28B'}
          metalness={0.92}
          roughness={0.18}
        />
      </mesh>
    </Float>
  );
}

export default function MobiusSculpture({ mode = 'login' }) {
  return (
    <div className="w-full h-full relative">
      <Suspense
        fallback={
          <div className="w-full h-full flex items-center justify-center bg-[#0B0B0C] text-[#C7B28B] text-xs tracking-widest uppercase">
            Initializing 3D Scene...
          </div>
        }
      >
        <Canvas camera={{ position: [0, 0, 5.2], fov: 42 }} dpr={[1, 2]}>
          <color attach="background" args={['#0B0B0C']} />
          <ambientLight intensity={0.35} />
          <directionalLight position={[4, 5, 4]} intensity={2.2} color="#F5E6CC" />
          <pointLight position={[-4, -3, 2]} intensity={1.4} color="#C7B28B" />
          <MetallicRibbon mode={mode} />
          <Environment preset="studio" />
        </Canvas>
      </Suspense>
    </div>
  );
}
