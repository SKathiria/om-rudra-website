"use client";

import { useRef } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
};

export default function CursorSpotlight({ children, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <section ref={ref} onPointerMove={onMove} className={`relative ${className}`}>
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(500px circle at var(--mx, 70%) var(--my, 30%), rgba(201,162,75,0.18), transparent 60%)",
        }}
      />
      {children}
    </section>
  );
}