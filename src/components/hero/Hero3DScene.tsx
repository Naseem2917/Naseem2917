import React, { useRef, useMemo, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { CanvasErrorBoundary } from '../common/CanvasErrorBoundary';

// Interactive 3D Precision Core with Orbital Gimbal Rings & Data Dust
const PrecisionCore: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef1 = useRef<THREE.Mesh>(null);
  const ringRef2 = useRef<THREE.Mesh>(null);
  const ringRef3 = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Generate particle constellation in pure cyan and emerald
  const [particlePositions, particleColors] = useMemo(() => {
    const count = 140;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const colorCyan = new THREE.Color('#06b6d4');
    const colorEmerald = new THREE.Color('#10b981');

    for (let i = 0; i < count; i++) {
      const radius = 3.0 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      const mixedColor = Math.random() > 0.4 ? colorCyan : colorEmerald;
      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }
    return [positions, colors];
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.35;
      meshRef.current.rotation.x = Math.sin(t * 0.4) * 0.2;
    }
    if (ringRef1.current) {
      ringRef1.current.rotation.x = t * 0.25;
      ringRef1.current.rotation.y = t * 0.18;
    }
    if (ringRef2.current) {
      ringRef2.current.rotation.y = -t * 0.32;
      ringRef2.current.rotation.z = t * 0.22;
    }
    if (ringRef3.current) {
      ringRef3.current.rotation.z = -t * 0.28;
      ringRef3.current.rotation.x = t * 0.14;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.06;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Central Precision Icosahedron Cage */}
      <Float speed={2} rotationIntensity={1} floatIntensity={1.2}>
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[1.5, 1]} />
          <meshStandardMaterial
            color="#0b111e"
            emissive="#06b6d4"
            emissiveIntensity={0.5}
            wireframe={true}
            roughness={0.2}
            metalness={0.9}
          />
        </mesh>

        {/* Inner Solid Nucleus in Signal Emerald */}
        <mesh>
          <sphereGeometry args={[0.85, 32, 32]} />
          <meshStandardMaterial
            color="#064e3b"
            emissive="#10b981"
            emissiveIntensity={0.7}
            roughness={0.15}
            metalness={0.85}
          />
        </mesh>
      </Float>

      {/* Primary Orbital Gimbal Rings */}
      <mesh ref={ringRef1}>
        <torusGeometry args={[2.4, 0.02, 16, 100]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.75} />
      </mesh>

      <mesh ref={ringRef2}>
        <torusGeometry args={[2.8, 0.018, 16, 100]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.6} />
      </mesh>

      <mesh ref={ringRef3}>
        <torusGeometry args={[3.2, 0.016, 16, 100]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0.65} />
      </mesh>

      {/* Orbiting Particle Dust */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={particleColors.length / 3}
            array={particleColors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.055} vertexColors transparent opacity={0.85} sizeAttenuation />
      </points>
    </group>
  );
};

export const Hero3DScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  // Auto-pause render loop when scrolled out of view to preserve GPU cycles
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-[360px] sm:h-[440px] lg:h-[480px] flex items-center justify-center">
      <CanvasErrorBoundary fallbackText="Interactive 3D Core running in optimized view mode">
        <Suspense
          fallback={
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-cyan-400/70 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>CALIBRATING 3D SYSTEM...</span>
            </div>
          }
        >
          <Canvas
            frameloop={isVisible ? 'always' : 'never'}
            camera={{ position: [0, 0, 7.2], fov: 45 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: 'high-performance',
            }}
            onCreated={({ gl }) => {
              gl.domElement.addEventListener(
                'webglcontextlost',
                (e) => {
                  e.preventDefault();
                  console.warn('Hero3D WebGL context lost - gracefully handled.');
                },
                false
              );
            }}
            className="w-full h-full cursor-grab active:cursor-grabbing"
          >
            <ambientLight intensity={0.8} />
            <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" />
            <pointLight position={[-10, -10, -5]} intensity={1.2} color="#06b6d4" />
            <pointLight position={[5, -5, 5]} intensity={1.2} color="#10b981" />

            <PrecisionCore />

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              rotateSpeed={0.5}
              autoRotate={false}
              maxPolarAngle={Math.PI / 1.5}
              minPolarAngle={Math.PI / 3}
            />
          </Canvas>
        </Suspense>
      </CanvasErrorBoundary>

      <div className="absolute bottom-2 text-[10px] font-mono tracking-wider text-slate-400 uppercase flex items-center gap-1.5 pointer-events-none bg-[#0a0d16]/80 px-2.5 py-1 rounded border border-[#1b2234] backdrop-blur-sm">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        <span>Drag to Inspect 3D Architecture</span>
      </div>
    </div>
  );
};
