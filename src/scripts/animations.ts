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
      const { isMobile, reduceMotion } = context.conditions!;
      if (reduceMotion) return;

      // 1. Hero staggered entrance (never hides primary H1 LCP with a startup delay)
      const heroItems = document.querySelectorAll("[data-hero-stagger]");
      if (heroItems.length > 0) {
        gsap.from(heroItems, {
          y: isMobile ? 18 : 26,
          autoAlpha: 0,
          duration: 0.65,
          ease: "power3.out",
          stagger: 0.08,
        });
      }

      // 2. Scrubbed GPU parallax on desktop & mobile (gentler offset on mobile)
      const parallaxItems = document.querySelectorAll("[data-parallax-y]");
      parallaxItems.forEach((el) => {
        const raw = Number((el as HTMLElement).dataset.parallaxY ?? 12);
        const amount = isMobile ? raw * 0.55 : raw;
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

      // 2b. Scrubbed horizontal GPU parallax (e.g., SOUNDTOOTH wordmark)
      const parallaxXItems = document.querySelectorAll("[data-parallax-x]");
      parallaxXItems.forEach((el) => {
        const raw = Number((el as HTMLElement).dataset.parallaxX ?? -10);
        const amount = isMobile ? raw * 0.55 : raw;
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

      // 3. Subtle scrubbed zoom-out on hero showcase media (desktop & mobile)
      const scrubScaleItems = document.querySelectorAll("[data-scrub-scale]");
      scrubScaleItems.forEach((el) => {
        gsap.fromTo(
          el,
          { scale: isMobile ? 1.08 : 1.12 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }
  );
}

document.addEventListener("astro:page-load", initAnimations);
document.addEventListener("astro:before-swap", () => {
  mm?.revert();
  mm = undefined;
});
