"use client";

import { useEffect } from "react";

const STORAGE_KEY = "portfolio-intro-seen";

export default function PageIntro() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem(STORAGE_KEY);

    if (reduced || seen) {
      root.classList.add("intro-skip");
      return;
    }

    root.classList.add("intro-playing");
    const timer = window.setTimeout(() => {
      sessionStorage.setItem(STORAGE_KEY, "1");
      root.classList.remove("intro-playing");
      root.classList.add("intro-skip");
    }, 1600);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="page-intro" aria-hidden>
      <p className="font-display text-4xl tracking-tight text-[var(--fg)] md:text-6xl">
        Erna Berbić
      </p>
      <span className="page-intro-line" />
    </div>
  );
}
