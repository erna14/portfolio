"use client";

import type { ReactNode } from "react";

type LogoLoopItem = {
  node: ReactNode;
  title: string;
};

type LogoLoopProps = {
  items: LogoLoopItem[];
  speed?: number;
};

export default function LogoLoop({ items, speed = 36 }: LogoLoopProps) {
  return (
    <div className="logo-loop" aria-label="Technology stack">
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
