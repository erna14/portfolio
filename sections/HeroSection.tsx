"use client";

import { motion } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import { Prism } from "@/components/ui";
import SplitText from "@/components/ui/SplitText";
import { useFinePointer } from "@/hooks/useFinePointer";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useEffect, useState } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function HeroSection() {
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!fine || reduced) return;
    const onMove = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 12;
      const y = (event.clientY / window.innerHeight - 0.5) * 8;
      setOffset({ x, y });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [fine, reduced]);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <Prism
        suspendWhenOffscreen
        animationType="rotate"
        timeScale={0.5}
        height={3}
        baseWidth={5}
        scale={3.3}
        hueShift={0}
        colorFrequency={1}
        noise={0}
        glow={0.7}
      />

      <div className="absolute inset-0 z-10 flex h-screen flex-col items-center justify-center px-6 text-center">
        <motion.p
          className="eyebrow mb-6"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease }}
        >
          Frontend developer
        </motion.p>

        <motion.div
          style={{ x: offset.x, y: offset.y }}
          className="will-change-transform"
        >
          <SplitText
            as="h1"
            mode="chars"
            text="Erna Berbić"
            delay={0.4}
            className="display-title text-5xl sm:text-7xl md:text-8xl"
          />
        </motion.div>

        <motion.p
          className="mt-6 max-w-xl text-base leading-relaxed text-[var(--fg-soft)] md:text-lg"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.95, ease }}
        >
          I design and build interactive web experiences with careful motion,
          precise interfaces, and production-minded frontend engineering.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1, ease }}
        >
          <MagneticButton href="/#work">
            Selected work
            <span className="btn-arrow" aria-hidden>
              →
            </span>
          </MagneticButton>
          <MagneticButton href="/#contact" variant="ghost">
            Start a project
          </MagneticButton>
        </motion.div>
      </div>

      <motion.a
        href="/#work"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 font-mono text-[0.65rem] tracking-[0.24em] text-[var(--fg-muted)] uppercase"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.6 }}
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("work")?.scrollIntoView({
            behavior: reduced ? "auto" : "smooth",
          });
        }}
      >
        Scroll
      </motion.a>
    </section>
  );
}
