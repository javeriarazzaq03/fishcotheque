import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Image } from "@react-three/drei";
import * as THREE from "three";
import { Stage, useParallax } from "./shared";
import type { SceneProps } from "./SceneMount";
import { images } from "@/data/site";

/** A lit train that rumbles across the top of the arch every few seconds, shaking the view. */
function Train() {
  const ref = useRef<THREE.Group>(null);
  const cars = useMemo(() => Array.from({ length: 5 }, (_, i) => i), []);
  useFrame(({ clock, camera }) => {
    const t = clock.elapsedTime % 11;
    const g = ref.current;
    if (!g) return;
    const running = t < 4;
    g.visible = running;
    g.position.x = -9 + (t / 4) * 18;
    camera.position.y = running ? Math.sin(clock.elapsedTime * 60) * 0.008 : 0;
  });
  return (
    <group ref={ref} position={[0, 1.55, 0.4]}>
      {cars.map((i) => (
        <group key={i} position={[-i * 1.9, 0, 0]}>
          <mesh>
            <boxGeometry args={[1.8, 0.32, 0.25]} />
            <meshPhysicalMaterial color="#2a2f36" metalness={0.8} roughness={0.35} clearcoat={1} />
          </mesh>
          {[0, 1, 2, 3, 4].map((w) => (
            <mesh key={w} position={[-0.68 + w * 0.34, 0.02, 0.13]}>
              <planeGeometry args={[0.22, 0.12]} />
              <meshBasicMaterial color="#ffd48a" toneMapped={false} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function ArchContent() {
  const group = useParallax(0.12);
  const { viewport } = useThree();
  return (
      <group ref={group}>
        <Image url={images.arch} scale={[viewport.width * 1.08, viewport.height * 1.08]} toneMapped={false} />
        <Train />
      </group>
  );
}

export default function ArchScene({ active, lowPower }: SceneProps) {
  return (
    <Stage active={active} lowPower={lowPower} camera={[0, 0, 5.6]} shadows={false} post={false} bg="#07152a">
      <ArchContent />
    </Stage>
  );
}
