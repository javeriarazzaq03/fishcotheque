import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import type * as THREE from "three";
import { Stage, PhotoHalf, PhotoPlate, Steam, Particles, useParallax } from "./shared";

/** Food that breaks open as you scroll: halves of the outside photo part to reveal the inside. */
export function SplitFood({ outside, inside, split, lowPower, effect }: { outside: string; inside: string; split: { current: number }; lowPower: boolean; effect: "steam" | "caramel" }) {
  const group = useParallax(0.3);
  const spin = useRef<THREE.Group>(null);
  const reveal = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (spin.current) spin.current.rotation.y = Math.sin(clock.elapsedTime * 0.3) * 0.18;
    if (reveal.current) reveal.current.scale.setScalar(0.85 + split.current * 0.15);
  });
  return (
    <group ref={group}>
      <group ref={spin}>
        <Float speed={1} rotationIntensity={0.1} floatIntensity={0.25}>
          <group ref={reveal} position={[0, 0, -0.35]}>
            <PhotoPlate url={inside} width={2.6} height={1.95} />
          </group>
          <PhotoHalf url={outside} side={-1} width={2.8} height={2.1} split={split} />
          <PhotoHalf url={outside} side={1} width={2.8} height={2.1} split={split} />
        </Float>
      </group>
      {effect === "steam" ? (
        <Steam count={lowPower ? 10 : 22} position={[0, 0.1, 0.2]} spread={0.8} opacity={0.2} />
      ) : (
        <Particles kind="drops" count={lowPower ? 12 : 30} area={[1, 2.4, 0.6]} position={[0, -0.4, 0.4]} color="#c46a12" />
      )}
    </group>
  );
}

export function SplitStage({ active, lowPower, children, bg }: { active: boolean; lowPower: boolean; children: React.ReactNode; bg: string }) {
  return (
    <Stage active={active} lowPower={lowPower} camera={[0, 0, 5.2]} dof={false} bloom={0.7} bg={bg} post={bg !== "#F8F4EA"}>
      {children}
    </Stage>
  );
}
