import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

/** Lenis smooth scrolling wired into GSAP ScrollTrigger. Skipped for reduced motion. */
export function SmoothScroll() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cleanup = () => {};
    let cancelled = false;
    void Promise.all([import("lenis"), import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: Lenis }, { gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ lerp: 0.12 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      (window as unknown as { __lenis?: unknown }).__lenis = lenis;
      cleanup = () => { gsap.ticker.remove(tick); lenis.destroy(); };
    });
    return () => { cancelled = true; cleanup(); };
  }, []);
  useEffect(() => { window.scrollTo(0, 0); }, [path]);
  return null;
}
