
'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

type Scene3DProps = {
  mobile?: boolean;
};

type FloatingFormProps = {
  reducedMotion: boolean;
};

type ParticlesProps = {
  count: number;
  reducedMotion: boolean;
};

type OrbiterProps = {
  radius: number;
  speed: number;
  size: number;
  color: string;
  phase: number;
};

/* -------------------------------------------------------------------------- */
/* Fallback                                                                   */
/* -------------------------------------------------------------------------- */

function VisualFallback() {
  return (
    <div className="visual-fallback" role="img" aria-label="VYRON graphic">
      VYRON
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* WebGL Context Monitoring                                                   */
/* -------------------------------------------------------------------------- */

function ContextLossMonitor({
  onContextLost,
}: {
  onContextLost: () => void;
}) {
  const { gl } = useThree();

  useEffect(() => {
    const canvas = gl.domElement;

    const handleContextLost = () => {
      onContextLost();
    };

    canvas.addEventListener('webglcontextlost', handleContextLost);

    return () => {
      canvas.removeEventListener('webglcontextlost', handleContextLost);
    };
  }, [gl, onContextLost]);

  return null;
}

/* -------------------------------------------------------------------------- */
/* Floating Central Form                                                     */
/* -------------------------------------------------------------------------- */

function FloatingForm({ reducedMotion }: FloatingFormProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  const { pointer } = useThree();

  useFrame((_, delta) => {
    const group = groupRef.current;
    const mesh = meshRef.current;

    if (!group || !mesh || reducedMotion) return;

    group.rotation.y += delta * 0.16;

    group.rotation.x = THREE.MathUtils.lerp(
      group.rotation.x,
      pointer.y * 0.25,
      0.05,
    );

    group.rotation.z = THREE.MathUtils.lerp(
      group.rotation.z,
      -pointer.x * 0.12,
      0.05,
    );

    mesh.rotation.x += delta * 0.35;
    mesh.rotation.z += delta * 0.18;
  });

  return (
    <group ref={groupRef}>
      <Float
        speed={reducedMotion ? 0 : 1.4}
        rotationIntensity={reducedMotion ? 0 : 0.4}
        floatIntensity={reducedMotion ? 0 : 0.8}
      >
        {/* Central VYRON core */}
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
          <meshBasicMaterial
            color="#a78bfa"
            wireframe
            transparent
            opacity={0.12}
          />
        </mesh>

        {/* Outer wireframe shell */}
        <mesh scale={3.1}>
          <octahedronGeometry args={[1, 0]} />
          <meshBasicMaterial
            color="#7c3aed"
            wireframe
            transparent
            opacity={0.07}
          />
        </mesh>
      </Float>

      {/* Orbiting elements */}
      <Orbiter
        radius={2.6}
        speed={reducedMotion ? 0 : 0.8}
        size={0.08}
        color="#a78bfa"
        phase={0}
      />

      <Orbiter
        radius={3.0}
        speed={reducedMotion ? 0 : -0.6}
        size={0.06}
        color="#c4b5fd"
        phase={2.1}
      />

      <Orbiter
        radius={2.2}
        speed={reducedMotion ? 0 : 1.0}
        size={0.05}
        color="#8b5cf6"
        phase={4.2}
      />
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* Orbiting Spheres                                                           */
/* -------------------------------------------------------------------------- */

function Orbiter({
  radius,
  speed,
  size,
  color,
  phase,
}: OrbiterProps) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const mesh = ref.current;

    if (!mesh || speed === 0) return;

    const time = state.clock.elapsedTime * speed + phase;

    mesh.position.x = Math.cos(time) * radius;
    mesh.position.z = Math.sin(time) * radius;
    mesh.position.y = Math.sin(time * 0.7) * 0.5;
  });

  return (
    <mesh ref={ref} scale={size}>
      <sphereGeometry args={[1, 16, 16]} />

      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.6}
      />
    </mesh>
  );
}

/* -------------------------------------------------------------------------- */
/* Particle System                                                            */
/* -------------------------------------------------------------------------- */

function Particles({ count, reducedMotion }: ParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const radius = 4 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      array[i * 3] =
        radius * Math.sin(phi) * Math.cos(theta);

      array[i * 3 + 1] =
        radius * Math.sin(phi) * Math.sin(theta);

      array[i * 3 + 2] =
        radius * Math.cos(phi);
    }

    return array;
  }, [count]);

  useFrame((_, delta) => {
    const points = pointsRef.current;

    if (!points || reducedMotion) return;

    points.rotation.y += delta * 0.03;
    points.rotation.x += delta * 0.015;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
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

/* -------------------------------------------------------------------------- */
/* Main Scene                                                                 */
/* -------------------------------------------------------------------------- */

export default function Scene3D({ mobile = false }: Scene3DProps) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );

    const updateMotionPreference = () => {
      setReducedMotion(mediaQuery.matches);
    };

    updateMotionPreference();

    mediaQuery.addEventListener('change', updateMotionPreference);

    return () => {
      mediaQuery.removeEventListener('change', updateMotionPreference);
    };
  }, []);

  const handleContextLost = useCallback(() => {
    setContextLost(true);
  }, []);

  if (contextLost) {
    return <VisualFallback />;
  }

  return (
    <Canvas
      fallback={<VisualFallback />}
      camera={{
        position: [0, 0, 7],
        fov: 45,
        near: 0.1,
        far: 100,
      }}
      dpr={mobile ? [1, 1.25] : [1, 1.5]}
      gl={{
        antialias: !mobile,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      style={{
        pointerEvents: 'none',
      }}
    >
      <ContextLossMonitor onContextLost={handleContextLost} />

      {/* Lighting */}
      <ambientLight intensity={0.4} />

      <directionalLight
        position={[10, 10, 10]}
        intensity={1.5}
        color="#c4b5fd"
      />

      <directionalLight
        position={[-10, -5, -5]}
        intensity={0.8}
        color="#7c3aed"
      />

      <pointLight
        position={[0, 0, 4]}
        intensity={2}
        color="#8b5cf6"
        distance={8}
      />

      {/* Main objects */}
      <FloatingForm reducedMotion={reducedMotion} />

      <Particles
        count={mobile ? 180 : 300}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
}
