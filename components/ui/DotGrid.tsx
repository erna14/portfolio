"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let idleId = 0;
    let timeoutId = 0;
    let started = false;
    let cleanup = () => {};

    const init = () => {
      if (started) return;
      started = true;

      const pointer = { x: -9999, y: -9999 };
      let width = 0;
      let height = 0;
      let frame = 0;

      const draw = () => {
        ctx.clearRect(0, 0, width, height);
        const gap = 28;
        const cols = Math.ceil(width / gap) + 1;
        const rows = Math.ceil(height / gap) + 1;

        for (let row = 0; row < rows; row++) {
          for (let col = 0; col < cols; col++) {
            const x = col * gap;
            const y = row * gap;
            const dist = Math.hypot(pointer.x - x, pointer.y - y);
            const influence = reduced ? 0 : Math.max(0, 1 - dist / 140);
            const radius = 1 + influence * 1.4;
            const alpha = 0.1 + influence * 0.35;
            ctx.beginPath();
            ctx.fillStyle = `rgba(197, 228, 239, ${alpha})`;
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      };

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = parent.clientWidth;
        height = parent.clientHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        draw();
      };

      const finePointer = window.matchMedia("(pointer: fine)").matches;
      const onMove = (event: PointerEvent) => {
        const rect = canvas.getBoundingClientRect();
        pointer.x = event.clientX - rect.left;
        pointer.y = event.clientY - rect.top;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(draw);
      };

      const onLeave = () => {
        pointer.x = -9999;
        pointer.y = -9999;
        draw();
      };

      resize();
      const observer = new ResizeObserver(resize);
      observer.observe(parent);
      if (finePointer && !reduced) {
        window.addEventListener("pointermove", onMove, { passive: true });
        parent.addEventListener("pointerleave", onLeave);
      }

      cleanup = () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        window.removeEventListener("pointermove", onMove);
        parent.removeEventListener("pointerleave", onLeave);
      };
    };

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(init, { timeout: 1500 });
    } else {
      timeoutId = window.setTimeout(init, 200);
    }

    return () => {
      if (idleId) window.cancelIdleCallback(idleId);
      window.clearTimeout(timeoutId);
      cleanup();
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden
    />
  );
}
