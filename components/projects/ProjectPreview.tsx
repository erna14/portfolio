"use client";

import { motion } from "framer-motion";
import type { ProjectPreviewKind } from "@/data/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type ProjectPreviewProps = {
  kind: ProjectPreviewKind;
  name: string;
};

const workforaModules = [
  "Employees",
  "Attendance",
  "Leave",
  "Payroll",
  "Recruitment",
  "Onboarding",
  "Access",
];

const monitorRows = [
  { method: "GET", path: "/health", state: "Tracked" },
  { method: "POST", path: "/auth/login", state: "Tracked" },
  { method: "GET", path: "/endpoints", state: "Tracked" },
];

export default function ProjectPreview({ kind, name }: ProjectPreviewProps) {
  const reduced = useReducedMotion();

  return (
    <div className="preview-frame">
      <div className="preview-chrome">
        <span>{name}</span>
        <span>Architecture preview</span>
      </div>

      {kind === "workfora" && (
        <div className="grid gap-px bg-[var(--line)] md:grid-cols-[180px_1fr]">
          <aside className="hidden bg-[#0a0a0a] p-5 md:block">
            <p className="eyebrow mb-4">Modules</p>
            <ul className="space-y-3 text-sm text-[var(--fg-soft)]">
              {workforaModules.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
          <div className="bg-[#0a0a0a] p-5 md:p-8">
            <p className="eyebrow">HR operations</p>
            <h3 className="font-display mt-3 text-3xl text-[var(--fg)] md:text-4xl">
              People, time, and access in one system
            </h3>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {workforaModules.map((item, index) => (
                <motion.div
                  key={item}
                  className="border border-[var(--line)] px-4 py-5"
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.45 }}
                >
                  <p className="font-mono text-[0.65rem] tracking-[0.18em] text-[var(--fg-muted)]">
                    0{index + 1}
                  </p>
                  <p className="mt-2 text-sm text-[var(--fg)]">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      )}

      {kind === "monitor" && (
        <div className="bg-[#0a0a0a] p-5 md:p-8">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Live monitoring</p>
              <h3 className="font-display mt-3 text-3xl text-[var(--fg)]">
                Endpoint health, streamed
              </h3>
            </div>
            <span className="hidden font-mono text-xs text-[var(--accent)] sm:inline">
              Socket.IO
            </span>
          </div>
          <div className="overflow-hidden border border-[var(--line)]">
            {monitorRows.map((row, index) => (
              <motion.div
                key={row.path}
                className="grid grid-cols-[72px_1fr_auto] items-center gap-4 border-b border-[var(--line)] px-4 py-4 last:border-b-0"
                initial={reduced ? false : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.45 }}
              >
                <span className="font-mono text-xs text-[var(--accent)]">
                  {row.method}
                </span>
                <span className="text-sm text-[var(--fg)]">{row.path}</span>
                <span className="text-xs text-[var(--fg-muted)]">{row.state}</span>
              </motion.div>
            ))}
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {["Auth", "Checks", "Charts"].map((item) => (
              <div key={item} className="border border-[var(--line)] px-4 py-4">
                <p className="text-sm text-[var(--fg-soft)]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {kind === "lineup" && (
        <div className="bg-[#0a0a0a] p-5 md:p-8">
          <p className="eyebrow">Call flow</p>
          <h3 className="font-display mt-3 text-3xl text-[var(--fg)] md:text-4xl">
            Room, media, then peers
          </h3>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {["Create or join", "Camera and mic", "Peer session"].map(
              (step, index) => (
                <motion.div
                  key={step}
                  className="min-h-36 border border-[var(--line)] p-5"
                  initial={reduced ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <p className="font-mono text-xs text-[var(--fg-muted)]">
                    0{index + 1}
                  </p>
                  <p className="mt-8 text-lg text-[var(--fg)]">{step}</p>
                </motion.div>
              )
            )}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {["WebRTC", "Socket.IO", "Screen share", "Chat"].map((item) => (
              <span key={item} className="tech-chip">
                {item}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
