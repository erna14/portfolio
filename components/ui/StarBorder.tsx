"use client";

import type { ReactNode } from "react";

type StarBorderProps = {
  children: ReactNode;
  className?: string;
};

export default function StarBorder({ children, className = "" }: StarBorderProps) {
  return <div className={`star-border ${className}`.trim()}>{children}</div>;
}
