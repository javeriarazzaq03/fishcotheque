import { useRef } from "react";
import { SplitFood, SplitStage } from "./SplitScene";
import type { SceneProps } from "./SceneMount";
import { images } from "@/data/site";

export default function DessertScene({ active, lowPower, progress }: SceneProps) {
  const own = useRef(0.6);
  return (
    <SplitStage active={active} lowPower={lowPower} bg="#0B1F3A">
      <SplitFood outside={images.dessert2} inside={images.mars} split={progress ?? own} lowPower={lowPower} effect="caramel" />
    </SplitStage>
  );
}
