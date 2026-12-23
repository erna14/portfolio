"use client";

import { SectionHeading } from "@/components/ui";
import { skillGroups, skills, type Skill, type SkillGroup } from "@/data/constants";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";

export default function SkillsSection() {
  const [group, setGroup] = useState<SkillGroup>("Frontend");
  const [active, setActive] = useState<Skill | null>(null);

  const visible = useMemo(
    () => skills.filter((skill) => skill.group === group),
    [group]
  );

  const selected = active && active.group === group ? active : visible[0] ?? null;

  return (
    <section id="skills" className="section-shell section-pad border-t border-[var(--line)]">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-12 max-w-3xl">
          <SectionHeading
            index="03"
            eyebrow="Capabilities"
            title="A working map of the stack."
            description="Browse by discipline. Hover or focus a technology to see how it is used and which selected projects it belongs to."
          />
        </div>

        <div
          className="mb-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Technology categories"
        >
          {skillGroups.map((item) => {
            const selectedTab = group === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selectedTab}
                className={`tech-chip ${selectedTab ? "" : ""}`}
                data-active={selectedTab}
                onClick={() => {
                  setGroup(item.id);
                  setActive(null);
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {visible.map((skill, index) => {
              const Icon = skill.icon;
              const isActive = selected?.name === skill.name;
              return (
                <motion.li
                  key={skill.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                >
                  <button
                    type="button"
                    className="flex h-full w-full flex-col items-start gap-4 border border-[var(--line)] px-4 py-5 text-left transition-colors hover:border-[var(--line-strong)]"
                    data-active={isActive}
                    style={
                      isActive
                        ? { borderColor: "var(--accent)", background: "var(--accent-dim)" }
                        : undefined
                    }
                    onMouseEnter={() => setActive(skill)}
                    onFocus={() => setActive(skill)}
                    onClick={() => setActive(skill)}
                  >
                    <Icon className="h-5 w-5" style={{ color: skill.color }} aria-hidden />
                    <span className="text-sm text-[var(--fg)]">{skill.name}</span>
                  </button>
                </motion.li>
              );
            })}
          </ul>

          <AnimatePresence mode="wait">
            {selected ? (
              <motion.aside
                key={selected.name}
                className="border border-[var(--line)] p-6 md:p-8"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
              >
                <p className="eyebrow">{selected.group}</p>
                <h3 className="font-display mt-4 text-4xl text-[var(--fg)]">
                  {selected.name}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[var(--fg-soft)]">
                  {selected.summary}
                </p>
                <div className="mt-8">
                  <p className="eyebrow">Selected projects</p>
                  {selected.projects.length > 0 ? (
                    <ul className="mt-3 space-y-2">
                      {selected.projects.map((project) => (
                        <li key={project} className="text-sm text-[var(--fg)]">
                          {project}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-sm text-[var(--fg-muted)]">
                      Used in professional work beyond the selected case studies.
                    </p>
                  )}
                </div>
              </motion.aside>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
