import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Stage, PhotoPlate, Particles, Steam } from "./shared";
import type { SceneProps } from "./SceneMount";
import { storySteps } from "@/data/site";

const SPOTS: [number, number, number][] = [
  [0, 0, 0],
  [3.6, -0.4, -2.4],
  [0.4, -0.9, -5.4],
  [-3.4, -0.2, -8.2],
];

function Rig({ progress }: { progress: { current: number } }) {
  const look = useMemo(() => new THREE.Vector3(), []);
  const pos = useMemo(() => new THREE.Vector3(), []);
  const tmpA = useMemo(() => new THREE.Vector3(), []);
  const tmpB = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera }) => {
    const p = Math.max(0, Math.min(3, progress.current * 3));
    const i = Math.min(2, Math.floor(p));
    const f = THREE.MathUtils.smoothstep(p - i, 0, 1);
    tmpA.set(...(SPOTS[i] ?? SPOTS[0]!));
    tmpB.set(...(SPOTS[i + 1] ?? SPOTS[3]!));
    const target = tmpA.lerp(tmpB, f);
    look.lerp(target, 0.08);
    pos.set(target.x * 0.85, target.y + 0.3, target.z + 4.6);
    camera.position.lerp(pos, 0.08);
    camera.lookAt(look);
  });
  return null;
}

export default function StoryScene({ active, lowPower, progress }: SceneProps) {
  const fallback = useRef(0);
  const prog = progress ?? { current: fallback.current };
  return (
    <Stage active={active} lowPower={lowPower} camera={[0, 0.3, 4.6]} shadows={false} bloom={0.8} post={false}>
      {storySteps.map((s, i) => {
        const p = SPOTS[i] ?? [0, 0, 0];
        return <PhotoPlate key={s.title} url={s.image} width={2.6} height={1.95} position={p} rotation-y={i % 2 ? -0.25 : 0.2} />;
      })}
      {/* Fryer: bubbles and a hot glow around step 3 */}
      <group position={SPOTS[2] ?? [0, 0, 0]}>
        <Particles kind="bubbles" count={lowPower ? 30 : 90} area={[2.6, 2.2, 0.8]} position={[0, 0, 0.5]} color="#ffd38a" />
        <pointLight position={[0, -0.6, 1]} intensity={4} color="#ff9a2e" distance={4} />
      </group>
      <Steam count={lowPower ? 8 : 16} position={[SPOTS[3]![0], SPOTS[3]![1] + 0.2, SPOTS[3]![2] + 0.4]} />
      <Rig progress={prog} />
    </Stage>
  );
}
