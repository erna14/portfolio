"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type SplitTextProps = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "p" | "span";
  delay?: number;
  mode?: "chars" | "words";
  once?: boolean;
};

export default function SplitText({
  text,
  className = "",
  as = "h2",
  delay = 0,
  mode = "words",
  once = true,
}: SplitTextProps) {
  const ref = useRef<HTMLHeadingElement | HTMLParagraphElement | HTMLSpanElement>(null);
  const inView = useInView(ref, { once, margin: "-10% 0px" });
  const reduced = useReducedMotion();
  const Tag = as;
  const units = mode === "chars" ? Array.from(text) : text.split(" ");

  if (reduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag ref={ref as never} className={className}>
      <span className="sr-only">{text}</span>
      {units.map((unit, index) => (
        <motion.span
          key={`${unit}-${index}`}
          aria-hidden
          className="inline-block will-change-transform"
          initial={{ y: "0.7em", opacity: 0, filter: "blur(8px)" }}
          animate={
            inView
              ? { y: 0, opacity: 1, filter: "blur(0px)" }
              : { y: "0.7em", opacity: 0, filter: "blur(8px)" }
          }
          transition={{
            duration: 0.7,
            delay: delay + index * (mode === "chars" ? 0.028 : 0.055),
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {unit === " " ? "\u00A0" : unit}
          {mode === "words" && index < units.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </Tag>
  );
}
