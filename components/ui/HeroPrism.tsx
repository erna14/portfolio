"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Prism = dynamic(() => import("./Prism"), {
  ssr: false,
  loading: () => <div className="prism-fallback" aria-hidden />,
});

export default function HeroPrism() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let idleId = 0;
    let timeoutId = 0;
    let cancelled = false;

    const start = () => {
      if (!cancelled) setReady(true);
    };

    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(start, { timeout: 1800 });
      } else {
        timeoutId = window.setTimeout(start, 320);
      }
    };

    if (document.readyState === "complete") {
      schedule();
    } else {
      window.addEventListener("load", schedule, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      if (idleId) window.cancelIdleCallback(idleId);
      window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className="prism-container absolute inset-0">
      {ready ? (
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
      ) : (
        <div className="prism-fallback" aria-hidden />
      )}
    </div>
  );
}
