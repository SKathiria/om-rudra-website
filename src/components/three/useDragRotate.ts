"use client";

import { useEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";

export type DragState = {
  active: boolean;
  x: number;
  y: number;
  dx: number;
  dy: number;
  vx: number;
};

export function useDragRotate() {
  const gl = useThree((s) => s.gl);
  const drag = useRef<DragState>({
    active: false,
    x: 0,
    y: 0,
    dx: 0,
    dy: 0,
    vx: 0,
  });

  useEffect(() => {
    const el = gl.domElement;
    const d = drag.current;

    el.style.touchAction = "pan-y";
    el.style.cursor = "grab";

    const down = (e: PointerEvent) => {
      d.active = true;
      d.x = e.clientX;
      d.y = e.clientY;
      d.vx = 0;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };

    const move = (e: PointerEvent) => {
      if (!d.active) return;
      const dx = (e.clientX - d.x) * 0.01;
      const dy = (e.clientY - d.y) * 0.01;
      d.x = e.clientX;
      d.y = e.clientY;
      d.dx += dx;
      d.vx = dx;
      if (e.pointerType !== "touch") d.dy += dy;
    };

    const up = (e: PointerEvent) => {
      d.active = false;
      el.style.cursor = "grab";
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    };

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);

    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, [gl]);

  return drag;
}

// Applies the drag to two groups: `yaw` spins left/right, `pitch` tips up/down.
export function stepDrag(
  d: DragState,
  yaw: THREE.Object3D,
  pitch: THREE.Object3D,
  delta: number
) {
  yaw.rotation.y += d.dx;
  pitch.rotation.x = THREE.MathUtils.clamp(pitch.rotation.x + d.dy, -1.2, 1.2);
  d.dx = 0;
  d.dy = 0;

  if (!d.active) {
    // Momentum after release, fading out, with the tilt easing back to level
    yaw.rotation.y += d.vx;
    d.vx *= Math.pow(0.02, delta);
    pitch.rotation.x = THREE.MathUtils.damp(pitch.rotation.x, 0, 2.5, delta);
  }
}