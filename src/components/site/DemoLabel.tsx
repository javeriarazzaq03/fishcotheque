import { site } from "@/data/site";
export function DemoLabel() {
  return (
    <div role="note" className="pointer-events-none fixed bottom-20 left-3 z-[70] max-w-[15rem] rounded-full border border-amber/60 bg-navy-deep/90 px-3 py-1.5 text-[11px] font-semibold text-cream shadow-lg lg:bottom-4">
      {site.demoLabel}
    </div>
  );
}
