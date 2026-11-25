import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function FloatingForm() {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    if (!groupRef.current || !meshRef.current) return;
    groupRef.current.rotation.y += delta * 0.18;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      pointer.y * 0.3,
      0.05,
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      -pointer.x * 0.15,
      0.05,
    );
    meshRef.current.rotation.x += delta * 0.4;
    meshRef.current.rotation.z += delta * 0.2;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.8}>
        {/* Central distorted icosahedron — the VYRON core */}
        <mesh ref={meshRef} scale={1.6}>
          <icosahedronGeometry args={[1, 4]} />
          <MeshDistortMaterial
            color="#8b5cf6"
            emissive="#4c1d95"
            emissiveIntensity={0.3}
            roughness={0.15}
            metalness={0.85}
            distort={0.32}
            speed={1.6}
            envMapIntensity={1.2}
          />
        </mesh>

        {/* Inner wireframe shell */}
        <mesh scale={2.3}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#a78bfa" wireframe transparent opacity={0.12} />
        </mesh>

        {/* Outer wireframe shell */}
        <mesh scale={3.1}>
          <octahedronGeometry args={[1, 0]} />
          <meshBasicMaterial color="#7c3aed" wireframe transparent opacity={0.07} />
        </mesh>
      </Float>

      {/* Orbiting small spheres */}
      <Orbiter radius={2.6} speed={0.8} size={0.08} color="#a78bfa" phase={0} />
      <Orbiter radius={3.0} speed={-0.6} size={0.06} color="#c4b5fd" phase={2.1} />
      <Orbiter radius={2.2} speed={1.0} size={0.05} color="#8b5cf6" phase={4.2} />
    </group>
  );
}

function Orbiter({
  radius,
  speed,
  size,
  color,
  phase,
}: {
  radius: number;
  speed: number;
  size: number;
  color: string;
  phase: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed + phase;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.z = Math.sin(t) * radius;
    ref.current.position.y = Math.sin(t * 0.7) * 0.5;
  });

  return (
    <mesh ref={ref} scale={size}>
      <sphereGeometry args={[1, 16, 16]} />
      <meshBasicMaterial color={color} transparent opacity={0.6} />
    </mesh>
  );
}

function Particles({ count = 400 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 4 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = radius * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.04;
      pointsRef.current.rotation.x += delta * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#a78bfa"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function Scene3D({ mobile = false }: { mobile?: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      dpr={mobile ? [1, 1.5] : [1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.2} />
        <pointLight position={[5, 5, 5]} intensity={2} color="#8b5cf6" />
        <pointLight position={[-5, -3, 2]} intensity={1.2} color="#a78bfa" />
        <pointLight position={[0, 5, -5]} intensity={0.8} color="#7c3aed" />
        <FloatingForm />
        <Particles count={mobile ? 150 : 400} />
        <Environment preset="night" />
      </Suspense>
    </Canvas>
  );
}
