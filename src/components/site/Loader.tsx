import { useEffect, useState } from "react";
import { images } from "@/data/site";

/** First-visit loading screen: a swimming fish and real download progress of the hero image. */
export function Loader() {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    let finished = false;
    const finish = () => { if (finished) return; finished = true; setPct(100); setTimeout(() => setDone(true), 350); };
    const fail = setTimeout(finish, 4000);
    (async () => {
      try {
        const res = await fetch(images.hero);
        const total = Number(res.headers.get("content-length") ?? 0);
        const reader = res.body?.getReader();
        if (!reader || !total) return finish();
        let got = 0;
        for (;;) {
          const { done: d, value } = await reader.read();
          if (d) break;
          got += value.length;
          setPct(Math.min(99, Math.round((got / total) * 100)));
        }
        finish();
      } catch { finish(); }
    })();
    return () => clearTimeout(fail);
  }, []);
  if (done) return null;
  return (
    <div role="status" aria-live="polite" className={`fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-navy pattern-maritime transition-opacity duration-300 ${pct === 100 ? "opacity-0" : "opacity-100"}`}>
      <svg viewBox="0 0 120 60" className="h-20 w-40" style={{ animation: "swim 2.4s ease-in-out infinite" }} aria-hidden="true">
        <g style={{ animation: "tail 0.4s ease-in-out infinite", transformOrigin: "95px 30px" }}>
          <path d="M92 30l22-16v32z" fill="var(--red)" />
        </g>
        <path d="M8 30c14-20 54-24 86 0-32 24-72 20-86 0z" fill="var(--amber)" stroke="var(--cream)" strokeWidth="2" />
        <circle cx="26" cy="27" r="3.5" fill="var(--navy-deep)" />
      </svg>
      <p className="font-display text-3xl text-cream">{pct}%</p>
      <p className="text-sm text-cream/70">Heating the fryer…</p>
    </div>
  );
}
