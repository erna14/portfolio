"use client";

import { useEffect, useRef, type ReactNode } from "react";

type LogoLoopItem = {
  node: ReactNode;
  title: string;
};

type LogoLoopProps = {
  items: LogoLoopItem[];
  speed?: number;
};

export default function LogoLoop({ items, speed = 36 }: LogoLoopProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        node.dataset.paused = entry?.isIntersecting ? "false" : "true";
      },
      { threshold: 0.05 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="logo-loop" aria-label="Technology stack">
      <div
        className="logo-loop-track"
        style={{ animationDuration: `${speed}s` }}
      >
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className="logo-loop-list"
            aria-hidden={copy === 1}
          >
            {items.map((item) => (
              <li key={`${copy}-${item.title}`} className="logo-loop-item">
                <span className="logo-loop-icon">{item.node}</span>
                <span>{item.title}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
