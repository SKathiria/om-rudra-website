"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useDragRotate, stepDrag } from "./useDragRotate";

const THREAD_RINGS = Array.from({ length: 9 }, (_, i) => i);

function Brass() {
  return (
    <meshStandardMaterial color="#c9a24b" metalness={1} roughness={0.28} />
  );
}

export default function BrassFitting() {
  const drag = useDragRotate();
  const pitch = useRef<THREE.Group>(null);
  const yaw = useRef<THREE.Group>(null);
  const auto = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!pitch.current || !yaw.current || !auto.current) return;

    // Slow spin plus a push from page scroll
    const target = state.clock.elapsedTime * 0.25 + window.scrollY * 0.004;
    auto.current.rotation.y = THREE.MathUtils.damp(
      auto.current.rotation.y,
      target,
      4,
      delta
    );

    stepDrag(drag.current, yaw.current, pitch.current, delta);
  });

  return (
    <group ref={pitch}>
      <group ref={yaw}>
        <group ref={auto}>
          <group rotation={[0.2, 0, 0.9]}>
            {/* Hex body */}
            <mesh>
              <cylinderGeometry args={[0.95, 0.95, 0.9, 6]} />
              <Brass />
            </mesh>

            {/* Threaded ends */}
            {[1, -1].map((side) => (
              <group key={side}>
                <mesh position={[0, side * 1.2, 0]}>
                  <cylinderGeometry args={[0.6, 0.6, 1.5, 48]} />
                  <Brass />
                </mesh>
                {THREAD_RINGS.map((i) => (
                  <mesh
                    key={i}
                    position={[0, side * (0.6 + i * 0.15), 0]}
                    rotation={[Math.PI / 2, 0, 0]}
                  >
                    <torusGeometry args={[0.6, 0.045, 10, 48]} />
                    <Brass />
                  </mesh>
                ))}
              </group>
            ))}
          </group>
        </group>
      </group>
    </group>
  );
}