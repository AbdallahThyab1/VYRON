'use client';

import { useMemo, useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function FloatingForm({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame((_, delta) => {
    if (!groupRef.current || !meshRef.current || reducedMotion) return;
    groupRef.current.rotation.y += delta * 0.16;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      pointer.y * 0.25,
      0.05,
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      -pointer.x * 0.12,
      0.05,
    );
    meshRef.current.rotation.x += delta * 0.35;
    meshRef.current.rotation.z += delta * 0.18;
  });

  return (
    <group ref={groupRef}>
      <Float
        speed={reducedMotion ? 0 : 1.4}
        rotationIntensity={reducedMotion ? 0 : 0.4}
        floatIntensity={reducedMotion ? 0 : 0.8}
      >
        {/* Central distorted icosahedron — the VYRON core */}
        <mesh ref={meshRef} scale={1.6}>
          <icosahedronGeometry args={[1, 4]} />
          <MeshDistortMaterial
            color="#8b5cf6"
            emissive="#4c1d95"
            emissiveIntensity={0.3}
            roughness={0.15}
            metalness={0.85}
            distort={reducedMotion ? 0 : 0.32}
            speed={reducedMotion ? 0 : 1.6}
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
      <Orbiter radius={2.6} speed={reducedMotion ? 0 : 0.8} size={0.08} color="#a78bfa" phase={0} />
      <Orbiter radius={3.0} speed={reducedMotion ? 0 : -0.6} size={0.06} color="#c4b5fd" phase={2.1} />
      <Orbiter radius={2.2} speed={reducedMotion ? 0 : 1.0} size={0.05} color="#8b5cf6" phase={4.2} />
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
    if (!ref.current || speed === 0) return;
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

function Particles({ count = 300, reducedMotion = false }: { count?: number; reducedMotion?: boolean }) {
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
    if (pointsRef.current && !reducedMotion) {
      pointsRef.current.rotation.y += delta * 0.03;
      pointsRef.current.rotation.x += delta * 0.015;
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
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function Scene3D({ mobile = false }: { mobile?: boolean }) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setHasWebGL(false);
      }
    } catch {
      setHasWebGL(false);
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReducedMotion(true);
    }
  }, []);

  if (!hasWebGL) {
    return <div className="visual-fallback" aria-label="VYRON Graphic">VYRON</div>;
  }

  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      dpr={mobile ? [1, 1.3] : [1, 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 10]} intensity={1.5} color="#c4b5fd" />
      <directionalLight position={[-10, -5, -5]} intensity={0.8} color="#7c3aed" />
      <pointLight position={[0, 0, 4]} intensity={2.0} color="#8b5cf6" distance={8} />

      <FloatingForm reducedMotion={reducedMotion} />
      <Particles count={mobile ? 180 : 360} reducedMotion={reducedMotion} />
    </Canvas>
  );
}
