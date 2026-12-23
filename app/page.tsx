import dynamic from "next/dynamic";
import HeroSection from "@/sections/HeroSection";

const DotGrid = dynamic(() => import("@/components/ui/DotGrid"));

const PracticeSection = dynamic(() => import("@/sections/PracticeSection"));
const TechMarqueeSection = dynamic(() => import("@/sections/TechMarqueeSection"));
const ProjectsSection = dynamic(() => import("@/sections/ProjectsSection"));
const WorkExperienceSection = dynamic(
  () => import("@/sections/WorkExperienceSection")
);
const SkillsSection = dynamic(() => import("@/sections/SkillsSection"));
const ContactFormSection = dynamic(
  () => import("@/sections/ContactFormSection")
);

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
