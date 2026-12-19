'use client';

import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function ClassicalMandala() {
  const mandalaRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);

  const petalAngles = useMemo(
    () => Array.from({ length: 12 }, (_, i) => (i / 12) * Math.PI * 2),
    []
  );

  useFrame(({ clock, camera, pointer }) => {
    const t = clock.getElapsedTime();
    const scrollProgress = Math.min(window.scrollY / 900, 1);

    if (mandalaRef.current) {
      mandalaRef.current.rotation.z = t * 0.12;
      mandalaRef.current.rotation.y = Math.sin(t * 0.2) * 0.18 + pointer.x * 0.12;
      mandalaRef.current.rotation.x = Math.cos(t * 0.18) * 0.1 - pointer.y * 0.08;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = -t * 0.08;
    }

    camera.position.z = 6.5 - scrollProgress * 1.4;
    camera.position.x = pointer.x * 0.25;
    camera.position.y = 0.15 + pointer.y * 0.15 + scrollProgress * 0.5;
    camera.lookAt(0.4, 0, 0);
  });

  return (
    <group position={[0.9, 0.15, 0]} ref={mandalaRef}>
      <Float speed={1.2} rotationIntensity={0.18} floatIntensity={0.35}>
        {/* Sacred Central Lotus Core */}
        <mesh>
          <octahedronGeometry args={[0.45, 1]} />
          <meshStandardMaterial
            color="#F3D36B"
            metalness={0.88}
            roughness={0.18}
            emissive="#7A4E0B"
            emissiveIntensity={0.45}
          />
        </mesh>

        {/* Inner Mandala Ring */}
        <mesh>
          <torusGeometry args={[1.15, 0.03, 16, 96]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.18} />
        </mesh>

        {/* 12-Petal Classical Lotus Geometry */}
        {petalAngles.map((angle, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(angle) * 1.55, Math.sin(angle) * 1.55, 0]}
            rotation={[0, 0, angle]}
          >
            <torusGeometry args={[0.28, 0.022, 12, 36]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#D4AF37' : '#E88D14'}
              metalness={0.85}
              roughness={0.22}
              emissive={idx % 2 === 0 ? '#3A2404' : '#5E2C04'}
              emissiveIntensity={0.35}
            />
          </mesh>
        ))}

        {/* Outer Ghungroo-Inspired Halo */}
        <mesh ref={outerRingRef}>
          <torusGeometry args={[2.35, 0.02, 16, 120]} />
          <meshStandardMaterial
            color="#F3D36B"
            metalness={0.85}
            roughness={0.2}
            emissive="#D4AF37"
            emissiveIntensity={0.25}
          />
        </mesh>
      </Float>
    </group>
  );
}

export default function StageScene3D() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.15, 6.5], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="w-full h-full"
    >
      <color attach="background" args={['#1A0509']} />
      <fog attach="fog" args={['#1A0509', 5, 14]} />

      <ambientLight intensity={0.45} />
      <spotLight position={[4, 6, 5]} angle={0.45} penumbra={0.85} intensity={95} color="#F3D36B" />
      <spotLight position={[-5, 3, 4]} angle={0.5} penumbra={0.9} intensity={65} color="#E88D14" />
      <pointLight position={[1, -3, 2]} intensity={16} color="#D4AF37" />

      <ClassicalMandala />

      <Sparkles
        count={95}
        scale={[11, 7, 6]}
        size={2.3}
        speed={0.3}
        opacity={0.78}
        color="#F3D36B"
      />
    </Canvas>
  );
}
