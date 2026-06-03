'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

// 3D Scene Component
const PlanetScene = () => {
  const saturnRef = useRef<THREE.Group>(null);
  const saturnSpinRef = useRef<THREE.Mesh>(null);
  const earthRef = useRef<THREE.Mesh>(null);
  const moonRef = useRef<THREE.Mesh>(null);

  // Load textures (Suspense handles loading state)
  const [saturnMap, earthMap, moonMap] = useTexture([
    '/saturn-map.png',   // AI Generated Saturn map
    '/earth-map-3d.jpg',  // NASA map
    '/moon-map-3d.jpg'    // NASA map
  ]);

  const currentScroll = useRef(0);

  // Hook into the render loop for smooth 60fps animations
  useFrame((state) => {
    // We calculate scroll progress
    // window.innerHeight corresponds to 1 'page' of scrolling
    const targetScroll = window.scrollY / window.innerHeight;
    
    // Smooth inertia (lerp)
    currentScroll.current = THREE.MathUtils.lerp(currentScroll.current, targetScroll, 0.05);
    const scroll = currentScroll.current;
    const time = state.clock.elapsedTime;

    if (earthRef.current) {
      // Rotate constantly, plus scroll rotation
      earthRef.current.rotation.y = scroll * 1.5 + (time * 0.05);
      // Flyby: Starts in background, passes camera at scroll ~1.0
      earthRef.current.position.z = -15 + (scroll * 20);
      earthRef.current.position.x = -3.5 - (scroll * 0.5); // Drift left out of view
      // Zero-gravity float
      earthRef.current.position.y = -2 + (scroll * 1.5) + Math.sin(time * 0.8) * 0.2;
    }
    
    if (moonRef.current) {
      moonRef.current.rotation.y = scroll * 1.2 + (time * 0.02);
      // Flyby: Passes camera at scroll ~2.0
      moonRef.current.position.z = -30 + (scroll * 18);
      moonRef.current.position.x = 3.5 + (scroll * 0.5); // Drift right
      moonRef.current.position.y = 1 - (scroll * 1) + Math.sin(time * 0.6 + 2) * 0.3;
    }

    if (saturnRef.current && saturnSpinRef.current) {
      saturnSpinRef.current.rotation.y = scroll * 0.8 + (time * 0.02);
      // Flyby: Passes camera at scroll ~3.3
      saturnRef.current.position.z = -50 + (scroll * 18);
      saturnRef.current.position.x = -5 - (scroll * 0.8); // Drift left, but less extreme
      saturnRef.current.position.y = 2 - (scroll * 1) + Math.sin(time * 0.4 + 4) * 0.4;
    }
  });

  return (
    <>
      <ambientLight intensity={0.15} />
      
      {/* Sun Light coming from top-left */}
      <directionalLight position={[-10, 10, 5]} intensity={2.5} color="#ffffff" />
      
      {/* Subtle blue rim light from bottom right to match your UI aesthetic */}
      <directionalLight position={[10, -10, -5]} intensity={0.5} color="#3b82f6" />

      {/* Saturn: Top Right (Replacing Jupiter) */}
      <group ref={saturnRef} position={[5, 2, -10]}>
        <group rotation={[0.4, 0, 0.2]}> {/* Tilt the axis for classic Saturn look */}
          <mesh ref={saturnSpinRef}>
            {/* Reduced radius from 4 to 2 to prevent taking up the whole screen */}
            <sphereGeometry args={[2, 64, 64]} />
            <meshStandardMaterial map={saturnMap} roughness={0.7} />
          </mesh>
          {/* Saturn's Rings */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[2.5, 4.5, 64]} />
            <meshStandardMaterial 
              color="#d4b48c" 
              side={THREE.DoubleSide} 
              transparent 
              opacity={0.7} 
              roughness={0.6} 
            />
          </mesh>
        </group>
      </group>

      {/* Earth: Middle Left */}
      <mesh ref={earthRef} position={[-4, -6, -6]}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshStandardMaterial map={earthMap} roughness={0.5} metalness={0.1} />
      </mesh>

      {/* Moon: Bottom Right */}
      <mesh ref={moonRef} position={[3, -12, -4]}>
        <sphereGeometry args={[0.8, 64, 64]} />
        <meshStandardMaterial map={moonMap} roughness={0.9} />
      </mesh>
    </>
  );
};

export const PlanetsLayer: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none mix-blend-screen" style={{ zIndex: 0 }}>
      {/* Canvas for Three.js WebGL rendering */}
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <React.Suspense fallback={null}>
          <PlanetScene />
        </React.Suspense>
      </Canvas>
    </div>
  );
};

export default PlanetsLayer;
