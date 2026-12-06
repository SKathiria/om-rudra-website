"use client";

import { motion } from "framer-motion";

export type IconKind = "valve" | "tee" | "nipple" | "flare" | "compressor" | "hose";

const ICONS: Record<IconKind, string[]> = {
  valve: [
    "M42 52 H14 V72 H42",
    "M78 52 H106 V72 H78",
    "M42 62 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0",
    "M56 44 V30 H64 V44",
    "M30 26 H90",
    "M20 52 V72 M26 52 V72 M32 52 V72",
    "M88 52 V72 M94 52 V72 M100 52 V72",
  ],
  tee: [
    "M14 50 H106 V70 H70 V106 H50 V70 H14 Z",
    "M20 50 V70 M26 50 V70 M32 50 V70",
    "M88 50 V70 M94 50 V70 M100 50 V70",
    "M46 84 H74 V94 H46 Z",
  ],
  nipple: [
    "M14 50 H44 V44 H76 V50 H106 V70 H76 V76 H44 V70 H14 Z",
    "M20 50 V70 M26 50 V70 M32 50 V70 M38 50 V70",
    "M82 50 V70 M88 50 V70 M94 50 V70 M100 50 V70",
    "M60 44 V76",
  ],
  flare: [
    "M50 16 H70 V50 H104 V70 H50 Z",
    "M42 8 H78 L70 16 H50 Z",
    "M84 50 V70 M90 50 V70 M96 50 V70",
    "M50 40 H70",
  ],
  compressor: [
    "M30 44 H90 V76 H30 Z",
    "M10 54 H30 V66 H10 Z",
    "M66 44 V76 M74 44 V76",
    "M42 44 V32 H58 V44",
    "M90 54 H108 V66 H90",
  ],
  hose: [
    "M8 52 q 11 -12 22 0 t 22 0 t 22 0",
    "M8 68 q 11 -12 22 0 t 22 0 t 22 0",
    "M74 46 H110 V74 H74 Z",
    "M82 46 V74 M90 46 V74",
  ],
};

export default function PartIcon({
  kind,
  className = "",
}: {
  kind: IconKind;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      {ICONS[kind].map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: i * 0.12 }}
        />
      ))}
    </svg>
  );
}