import { useEffect, useRef, useState, type RefObject } from "react";

/** 0..1 scroll progress through an element (GSAP ScrollTrigger), plus the current step index. */
export function useScrollProgress(target: RefObject<HTMLElement | null>, steps = 1, start = "top top", end = "bottom bottom") {
  const progress = useRef(0);
  const [step, setStep] = useState(0);
  useEffect(() => {
    let kill = () => {};
    let cancelled = false;
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled || !target.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const st = ScrollTrigger.create({
        trigger: target.current,
        start,
        end,
        scrub: true,
        onUpdate: (self) => {
          progress.current = self.progress;
          setStep(Math.min(steps - 1, Math.floor(self.progress * steps)));
        },
      });
      kill = () => st.kill();
    });
    return () => { cancelled = true; kill(); };
  }, [target, steps, start, end]);
  return { progress, step };
}
