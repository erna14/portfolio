"use client";

import SplitText from "./SplitText";

type BlurTextProps = {
  text: string;
  className?: string;
  delay?: number;
  as?: "h2" | "p" | "span";
};

export default function BlurText({
  text,
  className = "",
  as = "h2",
}: BlurTextProps) {
  return <SplitText text={text} className={className} as={as} mode="words" />;
}
