import { useEffect, useRef, type ReactNode } from "react";

/** Fades content up as it enters the screen (GSAP ScrollTrigger). */
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let kill = () => {};
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (!ref.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const tw = gsap.fromTo(ref.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 88%" } });
      kill = () => { tw.scrollTrigger?.kill(); tw.kill(); };
    });
    return () => kill();
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}
