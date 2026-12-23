"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Spark = {
  x: number;
  y: number;
  angle: number;
  start: number;
};

type ClickSparkProps = {
  children?: ReactNode;
  sparkColor?: string;
  sparkCount?: number;
};

export default function ClickSpark({
  children,
  sparkColor = "#bae6fd",
  sparkCount = 8,
}: ClickSparkProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const sparks: Spark[] = [];
    const duration = 420;
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const spark = sparks[i];
        const progress = (now - spark.start) / duration;
        if (progress >= 1) {
          sparks.splice(i, 1);
          continue;
        }
        const dist = 14 + progress * 26;
        const length = 11 * (1 - progress);
        const x1 = spark.x + Math.cos(spark.angle) * dist;
        const y1 = spark.y + Math.sin(spark.angle) * dist;
        const x2 = spark.x + Math.cos(spark.angle) * (dist + length);
        const y2 = spark.y + Math.sin(spark.angle) * (dist + length);
        ctx.globalAlpha = 1 - progress;
        ctx.strokeStyle = sparkColor;
        ctx.lineWidth = 1.75;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      if (sparks.length > 0) {
        raf = requestAnimationFrame(draw);
      } else {
        raf = 0;
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      const now = performance.now();
      for (let i = 0; i < sparkCount; i++) {
        sparks.push({
          x: event.clientX,
          y: event.clientY,
          angle: (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.25,
          start: now,
        });
      }
      if (!raf) raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointerdown", onPointerDown);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [sparkColor, sparkCount]);

  return (
    <>
      {children}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[80]"
        aria-hidden
      />
    </>
  );
}
