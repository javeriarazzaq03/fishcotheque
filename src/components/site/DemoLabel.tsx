import { site } from "@/data/site";
export function DemoLabel() {
  return (
    <div role="note" className="pointer-events-none fixed bottom-20 left-3 z-[70] max-w-[15rem] border border-border bg-background/95 px-3 py-1.5 text-[10px] text-muted-foreground lg:bottom-3">
      {site.demoLabel}
    </div>
  );
}
