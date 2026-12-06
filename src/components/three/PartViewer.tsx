"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { Nipple, BallValve, Elbow } from "./Parts";

export type PartKey = "nipple" | "valve" | "elbow";

function Spinner({ part }: { part: PartKey }) {
  const tilt = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (spin.current) {
      spin.current.rotation.y += delta * 0.4;
      const s = THREE.MathUtils.damp(spin.current.scale.x, 1, 5, delta);
      spin.current.scale.setScalar(s);
    }
    if (tilt.current) {
      tilt.current.rotation.x = THREE.MathUtils.damp(
        tilt.current.rotation.x,
        -state.pointer.y * 0.5,
        4,
        delta
      );
      tilt.current.rotation.z = THREE.MathUtils.damp(
        tilt.current.rotation.z,
        state.pointer.x * 0.3,
        4,
        delta
      );
    }
  });

  return (
    <group ref={tilt}>
      <group ref={spin} scale={0.01}>
        <group rotation={[0.25, 0, 0.5]}>
          {part === "nipple" && <Nipple />}
          {part === "valve" && <BallValve />}
          {part === "elbow" && <Elbow />}
        </group>
      </group>
    </group>
  );
}

export default function PartViewer({ part }: { part: PartKey }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 40 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={2} />
      <Spinner key={part} part={part} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={4} position={[0, 5, -5]} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={2} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer form="ring" intensity={3} position={[4, 0, 3]} scale={3} />
      </Environment>
    </Canvas>
  );
}