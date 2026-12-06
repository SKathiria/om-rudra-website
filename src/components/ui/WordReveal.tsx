"use client";

import { motion } from "framer-motion";

type Props = {
  text: string;
  highlight?: string[];
  className?: string;
};

export default function WordReveal({ text, highlight = [], className = "" }: Props) {
  const words = text.split(" ");

  return (
    <h1 className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
          <motion.span
            className={`inline-block ${highlight.includes(word) ? "text-shine" : ""}`}
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 + i * 0.08, ease: "easeOut" }}
          >
            {word}&nbsp;
          </motion.span>
        </span>
      ))}
    </h1>
  );
}