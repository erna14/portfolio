"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import MagneticButton from "@/components/ui/MagneticButton";
import type { Project } from "@/data/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import ProjectPreview from "./ProjectPreview";

type ProjectCaseProps = {
  project: Project;
};

export default function ProjectCase({ project }: ProjectCaseProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [36, -36]);

  return (
    <article
      ref={ref}
      className="border-t border-[var(--line)] py-16 md:py-24"
      aria-labelledby={`${project.id}-title`}
    >
      <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs tracking-[0.22em] text-[var(--fg-muted)]">
            {project.index} · {project.category}
          </p>
          <h3
            id={`${project.id}-title`}
            className="display-title mt-4 text-4xl md:text-6xl"
          >
            {project.name}
          </h3>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[var(--fg-soft)]">
          {project.summary}
        </p>
      </div>

      <motion.div style={{ y }} className="will-change-transform">
        <ProjectPreview kind={project.preview} name={project.name} />
      </motion.div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="eyebrow">Purpose</p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--fg-soft)]">
            {project.purpose}
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="border-l border-[var(--line-strong)] pl-4 text-sm text-[var(--fg)]"
              >
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow">Technical challenges</p>
          <ul className="mt-4 space-y-4">
            {project.challenges.map((challenge) => (
              <li
                key={challenge}
                className="text-sm leading-relaxed text-[var(--fg-soft)]"
              >
                {challenge}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-6 border-t border-[var(--line)] pt-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span key={item} className="tech-chip">
              {item}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-xs text-[var(--fg-muted)]">{project.availabilityNote}</p>
          {project.github ? (
            <MagneticButton href={project.github} variant="ghost">
              GitHub
              <span className="btn-arrow" aria-hidden>
                →
              </span>
            </MagneticButton>
          ) : (
            <span className="tech-chip">Private</span>
          )}
          {project.live ? (
            <MagneticButton href={project.live}>
              Live demo
              <span className="btn-arrow" aria-hidden>
                →
              </span>
            </MagneticButton>
          ) : null}
        </div>
      </div>
    </article>
  );
}
