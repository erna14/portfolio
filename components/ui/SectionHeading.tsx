"use client";

import SplitText from "./SplitText";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  index?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  index,
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col ${alignment}`}>
      <div className="mb-5 flex items-center gap-4">
        {index ? (
          <span className="font-mono text-xs tracking-[0.2em] text-[var(--fg-muted)]">
            {index}
          </span>
        ) : null}
        <p className="eyebrow">{eyebrow}</p>
      </div>
      <SplitText
        text={title}
        className="display-title max-w-4xl text-4xl md:text-6xl"
      />
      <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--fg-soft)] md:text-base">
        {description}
      </p>
    </div>
  );
}
