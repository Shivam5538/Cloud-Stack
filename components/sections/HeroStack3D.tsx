'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface StackLayersProps {
  mouseX: number;
  mouseY: number;
}

function StackLayers({ mouseX, mouseY }: StackLayersProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetRotX = 0.42 + mouseY * 0.14;
    const targetRotY = -0.55 + mouseX * 0.2;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      Math.min(1, delta * 4)
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      Math.min(1, delta * 4)
    );
  });

  const layers = [
    { y: 0.72, color: '#ffffff', opacity: 0.16, scale: 1.0 },
    { y: 0.24, color: '#4f8cff', opacity: 0.12, scale: 1.04 },
    { y: -0.24, color: '#8b5cf6', opacity: 0.1, scale: 1.08 },
    { y: -0.72, color: '#22d3ee', opacity: 0.08, scale: 1.12 },
  ];

  return (
    <group ref={groupRef} rotation={[0.42, -0.55, 0.08]}>
      {layers.map((layer, idx) => (
        <mesh key={idx} position={[0, layer.y, 0]} scale={[layer.scale, 1, layer.scale]}>
          <RoundedBox args={[2.5, 0.14, 1.7]} radius={0.05} smoothness={4}>
            <meshPhysicalMaterial
              color={layer.color}
              transparent
              opacity={layer.opacity}
              roughness={0.22}
              metalness={0.15}
              clearcoat={0.8}
            />
          </RoundedBox>
        </mesh>
      ))}
    </group>
  );
}

export default function HeroStack3D({ mouseX, mouseY }: StackLayersProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.4, 4.4], fov: 38 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 4]} intensity={1.4} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={1.2} color="#4f8cff" />
      <pointLight position={[3, 2, -2]} intensity={0.9} color="#8b5cf6" />
      <StackLayers mouseX={mouseX} mouseY={mouseY} />
    </Canvas>
  );
}
