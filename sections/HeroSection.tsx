import MagneticButton from "@/components/ui/MagneticButton";
import HeroParallax from "@/components/ui/HeroParallax";
import HeroPrism from "@/components/ui/HeroPrism";

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <HeroPrism />

      <div className="absolute inset-0 z-10 flex h-screen flex-col items-center justify-center px-6 text-center">
        <p className="eyebrow mb-6 hero-enter">Frontend developer</p>

        <HeroParallax>
          <h1 className="display-title text-5xl sm:text-7xl md:text-8xl">
            Erna Berbić
          </h1>
        </HeroParallax>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--fg-soft)] md:text-lg">
          I design and build interactive web experiences with careful motion,
          precise interfaces, and production-minded frontend engineering.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 hero-enter hero-enter-late">
          <MagneticButton href="/#work">
            Selected work
            <span className="btn-arrow" aria-hidden>
              →
            </span>
          </MagneticButton>
          <MagneticButton href="/#contact" variant="ghost">
            Start a project
          </MagneticButton>
        </div>
      </div>

      <a
        href="/#work"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 font-mono text-[0.65rem] tracking-[0.24em] text-[var(--fg-muted)] uppercase"
      >
        Scroll
      </a>
    </section>
  );
}
