"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer, Float, Sparkles } from "@react-three/drei";
import BrassFitting from "./BrassFitting";

export default function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.5], fov: 40 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={2} />

      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.6}>
        <BrassFitting />
      </Float>

      <Sparkles
        count={60}
        scale={[7, 6, 4]}
        size={3}
        speed={0.4}
        opacity={0.8}
        color="#e6cc85"
      />

      <Environment resolution={256}>
        <Lightformer form="rect" intensity={4} position={[0, 5, -5]} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={2} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer form="ring" intensity={3} position={[4, 0, 3]} scale={3} />
      </Environment>
    </Canvas>
  );
}