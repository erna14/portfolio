"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
};

export default function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const bounds = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
    el.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`spotlight-card group relative overflow-hidden rounded-2xl border border-white/10 ${className}`.trim()}
    >
      <div className="spotlight-card-glow" aria-hidden />
      <div className="relative z-10 rounded-[15px] bg-black/60 backdrop-blur-sm">
        {children}
      </div>
    </div>
  );
}
