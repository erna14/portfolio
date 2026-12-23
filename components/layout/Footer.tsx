"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, socialLinks } from "@/data/constants";
import { scrollToHash } from "@/lib/scroll";

export default function Footer() {
  const pathname = usePathname();

  return (
    <footer className="relative z-10 border-t border-[var(--line)] py-12">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-6 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="font-display text-3xl text-[var(--fg)]">Erna Berbić</p>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Frontend developer · Sarajevo
            </p>
          </div>

          <nav
            className="flex flex-wrap gap-x-6 gap-y-2 text-sm"
            aria-label="Footer navigation"
          >
            {navLinks.map(({ href, label }) => {
              const hash = href.includes("#") ? href.split("#")[1] : null;
              const isHashLink = Boolean(hash && pathname === "/");

              return (
                <Link
                  key={label}
                  href={href}
                  className="link-underline"
                  onClick={
                    isHashLink
                      ? (event) => {
                          event.preventDefault();
                          scrollToHash(hash!);
                          window.history.pushState(null, "", href);
                        }
                      : undefined
                  }
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col justify-between gap-6 border-t border-[var(--line)] pt-6 md:flex-row md:items-center">
          <div className="flex items-center gap-5">
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                aria-label={label}
                className="text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
                data-cursor="active"
              >
                <Icon className="h-4 w-4" aria-hidden />
              </a>
            ))}
          </div>
          <p className="text-xs text-[var(--fg-muted)]">
            © {new Date().getFullYear()} Erna Berbić
          </p>
        </div>
      </div>
    </footer>
  );
}
