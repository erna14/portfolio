"use client";

import { navLinks } from "@/data/constants";
import { scrollToHash } from "@/lib/scroll";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Header() {
  const pathname = usePathname();
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const ids = navLinks
      .map(({ href }) => (href.includes("#") ? href.split("#")[1] : null))
      .filter((id): id is string => Boolean(id));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.15, 0.35, 0.6] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? window.scrollY / max : 0);
        setScrolled(window.scrollY > 24);
        if (window.scrollY < window.innerHeight * 0.45) setActive("");
        ticking = false;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleNav = (href: string, hash: string | null) => {
    setOpen(false);
    if (!hash || pathname !== "/") return;
    scrollToHash(hash);
    window.history.pushState(null, "", href);
  };

  return (
    <header
      className={`site-header fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open
          ? "border-[var(--line)] bg-[#070707]/90 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-[var(--accent)]"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden
      />
      <div className="mx-auto flex h-[var(--header-h)] max-w-[1280px] items-center justify-between px-6 md:px-10">
        <Link
          href="/"
          className="font-display text-lg tracking-tight text-[var(--fg)]"
          data-cursor="active"
        >
          Erna Berbić
        </Link>

        <nav
          className="hidden items-center gap-8 text-sm md:flex"
          aria-label="Main navigation"
        >
          {navLinks.map(({ href, label }) => {
            const hash = href.includes("#") ? href.split("#")[1] : null;
            const isHashLink = Boolean(hash && pathname === "/");
            const isActive = Boolean(hash && active === hash);

            return (
              <Link
                key={label}
                href={href}
                data-active={isActive}
                data-cursor="active"
                className="link-underline"
                onClick={
                  isHashLink
                    ? (event) => {
                        event.preventDefault();
                        handleNav(href, hash);
                      }
                    : undefined
                }
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center border border-[var(--line)] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="flex w-4 flex-col gap-1.5" aria-hidden>
            <span
              className={`h-px w-full bg-[var(--fg)] transition ${
                open ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-full bg-[var(--fg)] transition ${
                open ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="mobile-nav border-t border-[var(--line)] bg-[#070707] px-6 py-8 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-5">
            {navLinks.map(({ href, label }) => {
              const hash = href.includes("#") ? href.split("#")[1] : null;
              return (
                <Link
                  key={label}
                  href={href}
                  className="font-display text-3xl text-[var(--fg)]"
                  onClick={(event) => {
                    if (hash && pathname === "/") {
                      event.preventDefault();
                      handleNav(href, hash);
                    } else {
                      setOpen(false);
                    }
                  }}
                >
                  {label}
                </Link>
              );
            })}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
