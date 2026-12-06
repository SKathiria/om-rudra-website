"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { PartKey } from "./PartViewer";

const PartViewer = dynamic<{ part: PartKey }>(() => import("./PartViewer"), {
  ssr: false,
  loading: () => null,
});

const parts: {
  key: PartKey;
  label: string;
  word: string;
  text: string;
  callouts: [string, string, string];
}[] = [
  {
    key: "nipple",
    label: "Pipe fittings",
    word: "FITTINGS",
    text: "Nipples, couplings and adapters for gas, HVAC and air systems.",
    callouts: ["Hex body", "Threaded end", "Brass construction"],
  },
  {
    key: "valve",
    label: "Brass valves",
    word: "VALVES",
    text: "Ball valves and flow-control valves for gas and industrial lines.",
    callouts: ["Handle", "Ball body", "Threaded ends"],
  },
  {
    key: "elbow",
    label: "Elbows and connectors",
    word: "ELBOWS",
    text: "Elbows and angled connectors for tube and pipe assemblies.",
    callouts: ["Angled body", "Hex collar", "Threaded ends"],
  },
];

function Callout({
  text,
  side,
  className,
}: {
  text: string;
  side: "left" | "right";
  className: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: side === "left" ? -20 : 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className={`absolute hidden items-center gap-3 md:flex ${
        side === "right" ? "flex-row-reverse" : ""
      } ${className}`}
    >
      <span className="h-2 w-2 rounded-full bg-brass-500 shadow-[0_0_12px_#c9a24b]" />
      <span className="h-px w-16 bg-brass-500/60" />
      <span className="text-xs font-semibold uppercase tracking-widest text-steel-300">
        {text}
      </span>
    </motion.div>
  );
}

export default function ProductShowcase() {
  const [index, setIndex] = useState(0);
  const current = parts[index];

  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_center,#14224a_0%,#070d1a_70%)]">
      {/* Huge outlined word behind the part */}
      <div className="pointer-events-none absolute inset-0 flex select-none items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.span
            key={current.word}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5 }}
            className="font-display text-[22vw] font-bold leading-none text-transparent"
            style={{ WebkitTextStroke: "2px rgba(201,162,75,0.18)" }}
          >
            {current.word}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-brass-500">
          Product showcase
        </p>
        <h2 className="mt-2 font-display text-4xl font-bold tracking-wide text-white md:text-6xl">
          Explore our brass parts in 3D
        </h2>

        {/* 3D stage */}
        <div className="relative mx-auto mt-6 h-104 max-w-4xl md:h-136">
          <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brass-500/25 blur-3xl" />
          <div className="relative z-10 h-full">
            <PartViewer part={current.key} />
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={current.key} className="pointer-events-none absolute inset-0 z-20 text-left">              <Callout text={current.callouts[0]} side="left" className="left-[4%] top-[18%]" />
              <Callout text={current.callouts[1]} side="right" className="right-[4%] top-[44%]" />
              <Callout text={current.callouts[2]} side="left" className="bottom-[14%] left-[8%]" />
            </motion.div>
          </AnimatePresence>

          <div className="pointer-events-none absolute bottom-2 left-1/2 z-30 -translate-x-1/2 rounded-full border border-brass-500/40 bg-navy-950/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brass-300 backdrop-blur">
            ← Drag to rotate →
          </div>
        </div>

        {/* Selector */}
        <div className="mx-auto mt-4 flex max-w-3xl justify-center gap-2 md:gap-8">
          {parts.map((p, i) => (
            <button
              key={p.key}
              onClick={() => setIndex(i)}
              className={`relative px-3 pb-3 text-left transition-colors md:px-4 ${
                i === index ? "text-white" : "text-steel-600 hover:text-steel-300"
              }`}
            >
              <span className="block font-display text-sm tracking-widest text-brass-500">
                0{i + 1}
              </span>
              <span className="block font-display text-lg font-semibold tracking-wide md:text-2xl">
                {p.label}
              </span>
              {i === index && (
                <motion.span
                  layoutId="showcase-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-brass-500"
                />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={current.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mx-auto mt-6 max-w-lg leading-relaxed text-steel-300"
          >
            {current.text}
          </motion.p>
        </AnimatePresence>

        <Link
          href="/contact"
          className="mt-8 inline-block rounded bg-brass-500 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-navy-950 transition-colors hover:bg-brass-300"
        >
          Request a quote
        </Link>
        <p className="mt-4 text-xs text-steel-600">
          Illustrative 3D models, not exact product drawings. Drag the model to rotate it.        </p>
      </div>
    </section>
  );
}