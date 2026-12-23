"use client";

import { LogoLoop } from "@/components/ui";
import { skills } from "@/data/constants";

export default function TechMarqueeSection() {
  const items = skills.map((skill) => {
    const Icon = skill.icon;
    return {
      title: skill.name,
      node: <Icon className="h-4 w-4" style={{ color: skill.color }} aria-hidden />,
    };
  });

  return (
    <section
      aria-label="Technologies"
      className="relative z-10 border-y border-[var(--line)] py-5"
    >
      <LogoLoop items={items} speed={42} />
    </section>
  );
}
