import {
  HeroSection,
  PracticeSection,
  TechMarqueeSection,
  ProjectsSection,
  WorkExperienceSection,
  SkillsSection,
  ContactFormSection,
} from "@/sections";
import { DotGrid } from "@/components/ui";

export default function Home() {
  return (
    <main id="content" className="relative min-h-screen">
      <HeroSection />
      <div className="relative">
        <DotGrid />
        <div className="page-grain pointer-events-none absolute inset-0 z-[1]" aria-hidden />
        <PracticeSection />
        <TechMarqueeSection />
        <ProjectsSection />
        <WorkExperienceSection />
        <SkillsSection />
        <ContactFormSection />
      </div>
    </main>
  );
}
