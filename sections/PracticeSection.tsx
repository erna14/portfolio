"use client";

import { motion } from "framer-motion";
import SplitText from "@/components/ui/SplitText";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const offers = [
  {
    title: "Product interfaces",
    copy: "React and TypeScript applications with clear structure, reliable state, and interfaces people can actually use.",
  },
  {
    title: "Interactive experiences",
    copy: "Motion, scroll, and input treated as part of the product — not decoration added at the end.",
  },
  {
    title: "Full-stack delivery",
    copy: "Frontend work connected to real APIs, authentication, and live data when the product needs it.",
  },
];

export default function PracticeSection() {
  const reduced = useReducedMotion();

  return (
    <section className="section-shell section-pad">
      <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="eyebrow">Practice</p>
          <SplitText
            text="Frontend work with the finish of a studio and the discipline of engineering."
            className="display-title mt-5 text-4xl md:text-5xl"
          />
        </div>
        <div className="grid gap-8">
          {offers.map((offer, index) => (
            <motion.article
              key={offer.title}
              className="border-t border-[var(--line)] pt-6"
              initial={reduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <h3 className="text-lg text-[var(--fg)]">{offer.title}</h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--fg-soft)]">
                {offer.copy}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
