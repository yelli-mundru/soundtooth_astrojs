let revealObserver: IntersectionObserver | undefined;

function initReveals() {
  revealObserver?.disconnect();
  const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
  if (targets.length === 0) return;

  // Respect reduced motion: immediately reveal all elements
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  document.documentElement.classList.add("js-ready");
  revealObserver = new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
  );

  targets.forEach((el) => revealObserver?.observe(el));
}

document.addEventListener("astro:page-load", initReveals);
document.addEventListener("astro:before-swap", () => {
  revealObserver?.disconnect();
  revealObserver = undefined;
});
