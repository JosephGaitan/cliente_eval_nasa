import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function BackgroundStars() {
  const ref = useRef<THREE.Points>(null);
  
  const count = 3000;
  const positions = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.5 + Math.random() * 2; // Radius between 1.5 and 3.5
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((_state, delta) => {
    if (ref.current) {
      // Rotación muy lenta para el fondo + influencia del scroll
      const scrollY = window.scrollY;
      ref.current.rotation.y -= delta / 50 + (scrollY * 0.0000005);
      ref.current.rotation.x = scrollY * 0.000001;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#ffffff"
          size={0.002}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.6}
        />
      </Points>
    </group>
  );
}

function NebulaParticles({ color, count, radius, size, speed, scrollSensitivity = 1 }: { color: string, count: number, radius: number, size: number, speed: number, scrollSensitivity?: number }) {
  const ref = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);
  const originalColor = useMemo(() => new THREE.Color(color), [color]);

  const positions = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Create a more clustered/cloudy distribution
      const r = Math.random() * radius;
      const spin = r * 2; // Spiral effect
      const angle = Math.random() * Math.PI * 2 + spin;
      
      // Random spread
      const spreadX = (Math.random() - 0.5) * 0.5;
      const spreadY = (Math.random() - 0.5) * 0.5;
      const spreadZ = (Math.random() - 0.5) * 0.5;

      positions[i * 3] = Math.cos(angle) * r + spreadX;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 0.2 + spreadY; // Flattened disc
      positions[i * 3 + 2] = Math.sin(angle) * r + spreadZ;
    }
    return positions;
  }, [count, radius]);

  useFrame((_state, delta) => {
    if (ref.current) {
      const scrollY = window.scrollY;
      
      // Rotar basado en tiempo Y scroll
      ref.current.rotation.y -= delta / speed + (scrollY * 0.000001 * scrollSensitivity);
      
      // Inclinar basado en scroll
      ref.current.rotation.z = scrollY * 0.000002 * scrollSensitivity;
      
      // Cambio de color basado en scroll (ciclo de colores neón)
      if (materialRef.current) {
        const hueShift = (scrollY * 0.0002) % 1;
        const newColor = originalColor.clone().offsetHSL(hueShift, 0, 0);
        materialRef.current.color = newColor;
      }
    }
  });

  return (
    <group rotation={[Math.PI / 6, 0, 0]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          ref={materialRef}
          transparent
          color={color}
          size={size}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.4}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}

export const StarField: React.FC = () => {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1, background: '#050508' }}>
      <Canvas camera={{ position: [0, 0, 2], fov: 60 }}>
        {/* Deep background stars */}
        <BackgroundStars />
        
        {/* Nebula Layers - creating a galaxy feel */}
        {/* Purple/Blue Core */}
        <NebulaParticles color="#4c1d95" count={2000} radius={1.2} size={0.015} speed={25} scrollSensitivity={1.5} />
        
        {/* Pink/Magenta Middle */}
        <NebulaParticles color="#be185d" count={1500} radius={1.8} size={0.012} speed={30} scrollSensitivity={1.2} />
        
        {/* Blue/Cyan Outer Arms */}
        <NebulaParticles color="#0ea5e9" count={1000} radius={2.5} size={0.01} speed={35} scrollSensitivity={1.0} />
        
        {/* Bright Highlights */}
        <NebulaParticles color="#ffffff" count={300} radius={1.5} size={0.02} speed={20} scrollSensitivity={0.5} />
      </Canvas>
    </div>
  );
};
