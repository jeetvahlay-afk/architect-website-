export function smoothScrollTo(target, options = {}) {
  if (typeof window === "undefined") return;
  const lenis = window.__lenis;
  if (lenis && typeof lenis.scrollTo === "function") {
    lenis.scrollTo(target, { duration: 1.05, ...options });
    return;
  }

  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: options.immediate ? "auto" : "smooth" });
    return;
  }

  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (el && typeof el.scrollIntoView === "function") {
    el.scrollIntoView({
      behavior: options.immediate ? "auto" : "smooth",
      block: "start",
    });
  }
}

export function smoothScrollBy(deltaY, options = {}) {
  if (typeof window === "undefined") return;
  const target = Math.max(0, window.scrollY + deltaY);
  smoothScrollTo(target, options);
}
