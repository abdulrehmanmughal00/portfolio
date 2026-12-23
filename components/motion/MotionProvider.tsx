"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add({
      desktop: "(min-width: 901px)",
      tablet: "(min-width: 651px) and (max-width: 900px)",
      mobile: "(max-width: 650px)",
      reduceMotion: "(prefers-reduced-motion: reduce)",
    }, (context) => {
      const conditions = context.conditions as { desktop: boolean; tablet: boolean; mobile: boolean; reduceMotion: boolean };
      if (conditions.reduceMotion) return;
      const compact = conditions.mobile || conditions.tablet;

      const scope = gsap.context(() => {
        gsap.fromTo(".nav-inner", { y: -28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: "power4.out" });
        const heroItems = gsap.utils.toArray<HTMLElement>(".hero-kicker, .hero-title, .hero-copy, .hero-actions, .hero-socials, .hero-foot");
        gsap.fromTo(heroItems, { y: 48, autoAlpha: 0, rotateX: -5 }, { y: 0, autoAlpha: 1, rotateX: 0, duration: 1.05, stagger: 0.12, delay: 0.12, ease: "power4.out" });
        gsap.fromTo(".hero-visual", { scale: 0.82, autoAlpha: 0, rotate: 3 }, { scale: 1, autoAlpha: 1, rotate: 0, duration: 1.5, delay: 0.25, ease: "power3.out" });
        gsap.fromTo(".hero-photo-placeholder", { y: 35, rotate: 8, autoAlpha: 0 }, { y: 0, rotate: 0, autoAlpha: 1, duration: 1.2, delay: 0.75, ease: "back.out(1.5)" });
        gsap.to(".hero-photo-placeholder", { y: compact ? -7 : -14, rotate: compact ? 1 : 2, duration: 2.8, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 1.7 });

        gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
          gsap.fromTo(element, { y: compact ? 28 : 52, autoAlpha: 0, filter: "blur(5px)" }, {
            y: 0, autoAlpha: 1, filter: "blur(0px)", duration: 1, ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          });
        });

        gsap.fromTo(".service-item", { x: compact ? 24 : 65, autoAlpha: 0 }, {
          x: 0, autoAlpha: 1, duration: 0.9, stagger: 0.14, ease: "power3.out",
          scrollTrigger: { trigger: ".service-list", start: "top 82%", once: true },
        });
        gsap.fromTo(".project-card", { y: 90, autoAlpha: 0, rotateY: compact ? 0 : 8 }, {
          y: 0, autoAlpha: 1, rotateY: 0, duration: 1.1, stagger: 0.18, ease: "power3.out",
          scrollTrigger: { trigger: ".project-grid", start: "top 84%", once: true },
        });
        gsap.fromTo(".tech-stack span", { y: 18, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.55, stagger: 0.035, ease: "power2.out",
          scrollTrigger: { trigger: ".tech-stack", start: "top 90%", once: true },
        });
        gsap.to(".manifesto-ring", { rotation: 125, scale: 1.12, ease: "none", scrollTrigger: { trigger: ".manifesto", start: "top bottom", end: "bottom top", scrub: 1.4 } });
        gsap.to(".hero-orbit.orbit-one", { rotation: 38, scale: 1.1, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 } });
        gsap.to(".hero-orbit.orbit-two", { rotation: -30, xPercent: 4, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.4 } });
        gsap.to(".marquee-track", { xPercent: -18, ease: "none", scrollTrigger: { trigger: ".marquee", start: "top bottom", end: "bottom top", scrub: 1 } });
        gsap.to(".floating-coordinate", { y: -22, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 } });

        if (!compact) {
          gsap.utils.toArray<HTMLElement>(".project-card").forEach((card) => {
            const shapes = card.querySelectorAll(".project-shape");
            gsap.to(shapes, { yPercent: -15, rotate: 22, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 1 } });
          });
        }
      }, root);
      return () => scope.revert();
    });

    return () => media.revert();
  }, []);
  return <div ref={root}>{children}</div>;
}
