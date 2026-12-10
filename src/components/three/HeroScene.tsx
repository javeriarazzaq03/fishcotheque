import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import type * as THREE from "three";
import { Stage, PhotoPlate, Steam, Particles, useParallax, GlbModel } from "./shared";
import type { SceneProps } from "./SceneMount";
import { images, models } from "@/data/site";

function Tray({ lowPower }: { lowPower: boolean }) {
  const parallax = useParallax(0.35);
  const spin = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (spin.current) spin.current.rotation.y = Math.sin(clock.elapsedTime * 0.25) * 0.28;
  });
  return (
    <group ref={parallax}>
      <group ref={spin}>
        <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.35}>
          {models.heroTray.available ? <GlbModel file={models.heroTray.file} /> : <PhotoPlate url={images.hero} width={2.7} height={2.7} />}
        </Float>
      </group>
      <Steam count={lowPower ? 10 : 26} position={[0.2, 0.2, 0.4]} spread={1.4} height={2.2} opacity={0.16} />
      <Particles kind="salt" count={lowPower ? 40 : 140} area={[4.5, 3.6, 2]} position={[0, 0.2, 0.8]} color="#fffaf0" />
    </group>
  );
}

export default function HeroScene({ active, lowPower }: SceneProps) {
  return (
    <Stage active={active} lowPower={lowPower} camera={[0, 0.2, 5.4]} dof={!lowPower}>
      <Tray lowPower={lowPower} />
    </Stage>
  );
}
