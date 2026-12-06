"use client";

import dynamic from "next/dynamic";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => null,
});

export default function HeroScene() {
  return (
    <div className="h-105 w-full md:h-140">
      <HeroCanvas />
    </div>
  );
}