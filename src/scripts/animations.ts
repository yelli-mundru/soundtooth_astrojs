import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let mm: gsap.MatchMedia | undefined;

function initAnimations() {
  mm?.revert();
  mm = gsap.matchMedia();

  mm.add(
    {
      isDesktop: "(min-width: 768px)",
      isMobile: "(max-width: 767px)",
      reduceMotion: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      const { isDesktop, reduceMotion } = context.conditions!;
      if (reduceMotion) return;

      // Hero staggered entrance (never hides primary H1 LCP with a startup delay)
      const heroItems = document.querySelectorAll("[data-hero-stagger]");
      if (heroItems.length > 0) {
        gsap.from(heroItems, {
          y: 26,
          autoAlpha: 0,
          duration: 0.65,
          ease: "power3.out",
          stagger: 0.08,
        });
      }

      // Desktop-only scrubbed parallax hooks
      if (isDesktop) {
        const parallaxItems = document.querySelectorAll("[data-parallax-y]");
        parallaxItems.forEach((el) => {
          const amount = Number((el as HTMLElement).dataset.parallaxY ?? 15);
          gsap.to(el, {
            yPercent: amount,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });

        const parallaxXItems = document.querySelectorAll("[data-parallax-x]");
        parallaxXItems.forEach((el) => {
          const amount = Number((el as HTMLElement).dataset.parallaxX ?? 12);
          gsap.to(el, {
            xPercent: amount,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });
      }
    }
  );
}

document.addEventListener("astro:page-load", initAnimations);
document.addEventListener("astro:before-swap", () => {
  mm?.revert();
  mm = undefined;
});
