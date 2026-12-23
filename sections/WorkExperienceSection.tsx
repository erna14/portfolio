"use client";

import { SectionHeading } from "@/components/ui";
import { experiences } from "@/data/constants";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef, useState } from "react";

export default function WorkExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState(0);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });
  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="section-shell section-pad border-t border-[var(--line)]">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-14 max-w-3xl">
          <SectionHeading
            index="02"
            eyebrow="Experience"
            title="Roles, responsibilities, and the work behind them."
            description="A concise record of employment history. Details stay specific to the actual role."
          />
        </div>

        <div ref={timelineRef} className="relative">
          <div className="absolute top-0 left-[11px] hidden h-full w-px bg-[var(--line)] md:block" />
          <motion.div
            className="absolute top-0 left-[11px] hidden h-full w-px origin-top bg-[var(--accent)] md:block"
            style={{ scaleY: lineProgress }}
            aria-hidden
          />

          <div className="flex flex-col">
            {experiences.map((job, index) => {
              const open = openIndex === index;
              const panelId = `experience-panel-${index}`;
              const buttonId = `experience-button-${index}`;

              return (
                <motion.article
                  key={job.company}
                  className="relative border-t border-[var(--line)] py-6 md:pl-16"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-8% 0px" }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                >
                  <span className="absolute top-8 left-[7px] hidden h-2.5 w-2.5 rounded-full border border-[var(--accent)] bg-[#070707] md:block" />

                  <button
                    id={buttonId}
                    type="button"
                    className="flex w-full flex-col gap-3 text-left md:flex-row md:items-start md:justify-between"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? -1 : index)}
                  >
                    <div>
                      <p className="font-mono text-xs tracking-[0.16em] text-[var(--fg-muted)]">
                        {job.period}
                      </p>
                      <h3 className="mt-2 font-display text-3xl text-[var(--fg)] md:text-4xl">
                        {job.role}
                      </h3>
                      <p className="mt-2 text-sm text-[var(--fg-soft)]">
                        {job.company} · {job.location}
                      </p>
                    </div>
                    <span className="font-mono text-xs tracking-[0.18em] text-[var(--fg-muted)] uppercase">
                      {open ? "Close" : "Open"}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="accordion-panel"
                    data-open={open}
                  >
                    <div>
                      <div className="pt-6">
                        <p className="max-w-2xl text-sm leading-relaxed text-[var(--fg-soft)]">
                          {job.summary}
                        </p>
                        <ul className="mt-5 space-y-3">
                          {job.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="border-l border-[var(--line-strong)] pl-4 text-sm text-[var(--fg)]"
                            >
                              {bullet}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {job.skills.map((skill) => (
                            <span key={skill} className="tech-chip">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
