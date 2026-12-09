import "./page-motion.css";

export function startPageMotion() {
  if (!("IntersectionObserver" in window)) return;
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const selectors = [
    ".hero-copy",
    ".section-heading",
    ".pulse-heading",
    ".feature-copy",
    ".visual-reveal",
    ".card.reveal:not(.featured-case)",
    ".terminal.case-console",
    ".case-study .diagram",
    ".case-study .pipeline",
  ];

  const observer = new IntersectionObserver(
    (entries) => {
      const siblings = new Map();
      const canAnimate =
        !reduced.matches && !root.matches(".motion-paused, .recruiter-view");
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const target = entry.target;
        observer.unobserve(target);
        if (!canAnimate || target.contains(document.activeElement)) continue;
        const group = target.parentElement;
        const index = siblings.get(group) ?? 0;
        siblings.set(group, index + 1);
        target.style.setProperty(
          "--entrance-delay",
          `${Math.min(index, 3) * 46}ms`,
        );
        target.classList.add("motion-entered");
        window.setTimeout(() => {
          target.classList.remove("motion-entered");
          target.style.removeProperty("--entrance-delay");
        }, 1000);
      }
    },
    { rootMargin: "0px 0px -24px 0px", threshold: 0 },
  );

  document
    .querySelectorAll(selectors.join(","))
    .forEach((element) => observer.observe(element));
}
