"use client";

import { Float, Stars } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

function Moon() {
  return (
    <Float speed={1.4} rotationIntensity={0.18} floatIntensity={0.45}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1.7, 64, 64]} />
        <meshStandardMaterial color="#ffe7a7" emissive="#d59a39" emissiveIntensity={0.34} roughness={0.88} />
      </mesh>
      <mesh position={[-0.46, 0.36, 1.52]}>
        <sphereGeometry args={[0.18, 18, 18]} />
        <meshStandardMaterial color="#e7c47c" roughness={1} />
      </mesh>
    </Float>
  );
}

export default function MoonScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.7]}>
      <ambientLight intensity={0.45} />
      <pointLight color="#ffd27a" intensity={16} position={[3, 3, 4]} />
      <Stars radius={50} depth={24} count={600} factor={3} saturation={0} fade speed={0.5} />
      <Moon />
    </Canvas>
  );
}
