import { useRef } from "react";
import { SplitFood, SplitStage } from "./SplitScene";
import type { SceneProps } from "./SceneMount";
import { images } from "@/data/site";

export default function CrunchScene({ active, lowPower, progress }: SceneProps) {
  const own = useRef(0.6);
  return (
    <SplitStage active={active} lowPower={lowPower} bg="#F8F4EA">
      <SplitFood outside={images.hero} inside={images.crunch} split={progress ?? own} lowPower={lowPower} effect="steam" />
    </SplitStage>
  );
}
