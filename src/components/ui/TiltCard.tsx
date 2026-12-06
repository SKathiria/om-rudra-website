"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

type Props = {
  children: React.ReactNode;
  className?: string;
};

export default function TiltCard({ children, className = "" }: Props) {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const hover = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [0, 1], [8, -8]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-8, 8]), { stiffness: 200, damping: 20 });
  const opacity = useSpring(hover, { stiffness: 200, damping: 25 });

  const glow = useTransform(
    [x, y],
    ([lx, ly]: number[]) =>
      `radial-gradient(260px circle at ${lx * 100}% ${ly * 100}%, rgba(201,162,75,0.2), transparent 60%)`
  );

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width);
    y.set((e.clientY - r.top) / r.height);
  }

  function onEnter() {
    hover.set(1);
  }

  function onLeave() {
    hover.set(0);
    x.set(0.5);
    y.set(0.5);
  }

  return (
    <motion.div
      onPointerMove={onMove}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className={`relative ${className}`}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 z-10 rounded-lg"
        style={{ background: glow, opacity }}
      />
      {children}
    </motion.div>
  );
}