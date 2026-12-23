export function scrollToId(id: string) {
  if (typeof document === "undefined") return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({
    behavior: reduce ? "auto" : "smooth",
    block: "start",
  });
}

export function scrollToHash(hash: string) {
  scrollToId(hash.replace(/^#/, ""));
}
