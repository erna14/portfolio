"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { useMagnetic } from "@/hooks/useMagnetic";
import { scrollToHash } from "@/lib/scroll";

type MagneticButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "solid" | "ghost";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: (event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
};

export default function MagneticButton({
  children,
  href,
  variant = "solid",
  className = "",
  type = "button",
  disabled,
  onClick,
}: MagneticButtonProps) {
  const ref = useMagnetic<HTMLAnchorElement | HTMLButtonElement>(0.22);
  const classes = `btn ${variant === "solid" ? "btn-solid" : "btn-ghost"} ${className}`.trim();

  const handleHashClick = (
    event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>
  ) => {
    onClick?.(event);
    if (!href || !href.includes("#")) return;
    const hash = href.split("#")[1];
    if (!hash) return;
    event.preventDefault();
    scrollToHash(hash);
    window.history.pushState(null, "", `/#${hash}`);
  };

  if (href) {
    const external = href.startsWith("http") || href.startsWith("mailto:");
    if (external) {
      return (
        <a
          ref={ref as never}
          href={href}
          className={classes}
          target={href.startsWith("mailto:") ? undefined : "_blank"}
          rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
          data-cursor="active"
        >
          {children}
        </a>
      );
    }

    return (
      <Link
        ref={ref as never}
        href={href}
        className={classes}
        data-cursor="active"
        onClick={handleHashClick}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      ref={ref as never}
      type={type}
      disabled={disabled}
      className={classes}
      data-cursor="active"
      onClick={onClick}
    >
      {children}
    </button>
  );
}
