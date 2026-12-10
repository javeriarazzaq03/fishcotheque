import { Component, lazy, Suspense, type ReactNode, useEffect, useRef, useState, type ComponentType } from "react";

class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export type SceneProps = { active: boolean; progress?: { current: number }; lowPower: boolean };

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Lazy-loads a 3D scene only when it nears the screen, pauses it off screen,
 * and shows the static image when WebGL fails or the visitor prefers reduced motion.
 */
export function SceneMount({
  load,
  fallback,
  alt,
  progress,
  className = "",
  priority = false,
}: {
  load: () => Promise<{ default: ComponentType<SceneProps> }>;
  fallback: string;
  alt: string;
  progress?: { current: number };
  className?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [Scene, setScene] = useState<ComponentType<SceneProps> | null>(null);
  const [active, setActive] = useState(false);
  const [lowPower, setLowPower] = useState(false);
  const [mode, setMode] = useState<"pending" | "3d" | "static">("pending");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !hasWebGL()) return setMode("static");
    const nav = navigator as Navigator & { deviceMemory?: number };
    setLowPower((nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4 || window.innerWidth < 640);
    setMode("3d");
  }, []);

  useEffect(() => {
    if (mode !== "3d" || !ref.current) return;
    let loaded = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        const vis = !!entry?.isIntersecting;
        setActive(vis);
        if (vis && !loaded) {
          loaded = true;
          setScene(() => lazy(load));
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [mode, load]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      {(mode !== "3d" || !Scene) && (
        <img src={fallback} alt={alt} className="absolute inset-0 h-full w-full rounded-3xl object-cover" loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />
      )}
      {mode === "3d" && Scene && (
        <SceneBoundary fallback={<img src={fallback} alt={alt} className="absolute inset-0 h-full w-full rounded-3xl object-cover" />}>
        <Suspense fallback={<img src={fallback} alt={alt} className="absolute inset-0 h-full w-full rounded-3xl object-cover" />}>
          <div className="absolute inset-0 overflow-hidden rounded-3xl" role="img" aria-label={alt}>
            <Scene active={active} lowPower={lowPower} {...(progress ? { progress } : {})} />
          </div>
        </Suspense>
        </SceneBoundary>
      )}
    </div>
  );
}
