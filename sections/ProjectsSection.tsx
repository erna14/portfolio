"use client";

import { SectionHeading } from "@/components/ui";
import ProjectCase from "@/components/projects/ProjectCase";
import { projects } from "@/data/projects";

export default function ProjectsSection() {
  return (
    <section id="work" className="section-shell section-pad">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-8 max-w-3xl">
          <SectionHeading
            index="01"
            eyebrow="Selected work"
            title="Projects that show how I build."
            description="Three products, presented as case studies. Public screenshots are not published, so each piece uses an architecture preview rather than invented imagery."
          />
        </div>
        {projects.map((project) => (
          <ProjectCase key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
