"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Sparkles,
  MeshTransmissionMaterial,
} from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Sculpture() {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.16;
      group.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.25) * 0.12;
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.12;
    }
    if (ring.current) ring.current.rotation.z -= delta * 0.12;
  });
  return (
    <group ref={group} scale={0.82}>
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.35}>
        <mesh rotation={[0.2, 0.2, 0.4]} scale={0.96}>
          <torusKnotGeometry args={[0.9, 0.28, 220, 32, 2, 3]} />
          <MeshTransmissionMaterial
            backside
            backsideThickness={0.25}
            thickness={1.2}
            roughness={0.16}
            metalness={0.35}
            color="#d8c6a6"
            transmission={0.9}
            ior={1.5}
            chromaticAberration={0.04}
          />
        </mesh>
        <mesh ref={ring} rotation={[1.1, 0.2, 0.1]} scale={1.38}>
          <torusGeometry args={[1.1, 0.018, 16, 160]} />
          <meshStandardMaterial
            color="#d4a86b"
            metalness={0.9}
            roughness={0.22}
            emissive="#6f431e"
            emissiveIntensity={0.3}
          />
        </mesh>
      </Float>
    </group>
  );
}
export default function HeroScene() {
  return (
    <div className="three-scene">
      <Canvas
        camera={{ position: [0, 0, 4.6], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[3, 3, 3]} intensity={3.2} color="#ffe4b6" />
        <pointLight position={[-3, -2, 2]} intensity={2} color="#8b8d9c" />
        <Sculpture />
        <Sparkles
          count={45}
          scale={4.5}
          size={1.5}
          speed={0.18}
          opacity={0.55}
          color="#e6c18c"
        />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
