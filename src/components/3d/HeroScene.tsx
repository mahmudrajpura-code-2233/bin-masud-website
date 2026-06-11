'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, PresentationControls, MeshTransmissionMaterial, SpotLight, TorusKnot, Icosahedron } from '@react-three/drei';
import * as THREE from 'three';

function AbstractFragranceAura() {
  const coreRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (coreRef.current) {
      coreRef.current.rotation.y = state.clock.elapsedTime * 0.15;
      coreRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.2;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * 0.2;
      ringRef.current.rotation.x = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <group>
      {/* Outer Floating Rings */}
      <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
        <mesh ref={ringRef}>
          <torusGeometry args={[3, 0.05, 16, 100]} />
          <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={2} />
        </mesh>
      </Float>

      {/* Core Liquid Crystal Shape */}
      <group ref={coreRef}>
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
          <TorusKnot args={[1.2, 0.4, 128, 32]}>
            <MeshTransmissionMaterial 
              backside
              samples={16}
              thickness={2}
              transmission={1} 
              roughness={0.1}
              ior={1.5} 
              chromaticAberration={0.06}
              color="#ffffff"
            />
          </TorusKnot>
        </Float>
      </group>

      {/* Floating Crystals (Scent Notes) */}
      <Float speed={3} rotationIntensity={1} floatIntensity={2} position={[-2, 1.5, 1]}>
        <Icosahedron args={[0.4, 0]}>
          <MeshTransmissionMaterial transmission={0.9} roughness={0} ior={1.8} color="#ff007f" />
        </Icosahedron>
      </Float>

      <Float speed={2.5} rotationIntensity={1.5} floatIntensity={1} position={[2, -1.5, -1]}>
        <Icosahedron args={[0.3, 0]}>
          <MeshTransmissionMaterial transmission={0.9} roughness={0} ior={1.8} color="#00f0ff" />
        </Icosahedron>
      </Float>
      
      <Float speed={2} rotationIntensity={2} floatIntensity={1.5} position={[0, 2, -2]}>
        <Icosahedron args={[0.2, 0]}>
          <MeshTransmissionMaterial transmission={0.9} roughness={0} ior={1.8} color="#b000ff" />
        </Icosahedron>
      </Float>
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="w-full h-screen absolute top-0 left-0 z-0">
      <Canvas shadows camera={{ position: [0, 0, 10], fov: 40 }}>
        <color attach="background" args={['#030108']} />
        
        <Environment preset="city" />
        
        {/* Colorful lighting for light mode */}
        <ambientLight intensity={1.5} />
        
        {/* Colorful Spotlights */}
        <SpotLight 
          position={[10, 10, 10]} 
          angle={0.4} 
          penumbra={1} 
          intensity={15} 
          color="#ff007f" 
          castShadow 
        />
        
        <SpotLight 
          position={[-10, -10, 10]} 
          angle={0.4} 
          penumbra={1} 
          intensity={10} 
          color="#00f0ff" 
        />

        <SpotLight 
          position={[0, -10, -5]} 
          angle={0.5} 
          penumbra={1} 
          intensity={8} 
          color="#b000ff" 
        />

        <PresentationControls
          global
          rotation={[0, 0, 0]}
          polar={[-0.3, 0.3]}
          azimuth={[-0.5, 0.5]}
        >
          <AbstractFragranceAura />
        </PresentationControls>

        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
