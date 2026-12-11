import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { Canvas, useFrame, useThree, type ThreeElements } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, RoundedBox, useGLTF, useTexture } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette, DepthOfField, Noise } from "@react-three/postprocessing";
import * as THREE from "three";
import { useThemeColor } from "./use-theme-color";

/** Canvas with ACES tone mapping, HDR studio environment, capped pixel ratio and pause support. */
export function Stage({
  active,
  lowPower,
  children,
  camera = [0, 0, 5],
  fov = 35,
  dof = false,
  bloom = 0.6,
  shadows = true,
  bg = "#0B1F3A",
  post = true,
}: {
  post?: boolean;
  bg?: string;
  active: boolean;
  lowPower: boolean;
  children: ReactNode;
  camera?: [number, number, number];
  fov?: number;
  dof?: boolean;
  bloom?: number;
  shadows?: boolean;
}) {
  const background = useThemeColor(bg === "#F8F4EA" ? "--cream" : bg === "#07152a" ? "--navy-deep" : "--navy");
  const accent = useThemeColor("--amber");
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={lowPower ? [1, 1.5] : [1, 2]}
      camera={{ position: camera, fov }}
      gl={{ antialias: !lowPower, toneMapping: THREE.ACESFilmicToneMapping, powerPreference: "high-performance", alpha: true }}
    >
      <Environment resolution={lowPower ? 64 : 256}>
        <Lightformer intensity={3} position={[0, 4, 2]} scale={[8, 2, 1]} color="#fff1d6" />
        <Lightformer intensity={2} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} color={accent} />
        <Lightformer intensity={1.5} position={[5, 0, 1]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} color={accent} />
      </Environment>
      <primitive attach="background" object={background} />
      <fog attach="fog" args={[background, 9, 20]} />
      <ambientLight intensity={0.3} />
      <directionalLight position={[3, 5, 4]} intensity={1.4} color="#ffe2b0" />
      {children}
      {shadows && <ContactShadows position={[0, -1.45, 0]} opacity={0.55} blur={2.6} scale={9} far={3} resolution={lowPower ? 256 : 512} />}
      {!post ? null : !lowPower ? (
        <EffectComposer multisampling={0}>
          {dof ? <DepthOfField focusDistance={0.012} focalLength={0.05} bokehScale={2.2} /> : <></>}
          <Bloom intensity={bloom} luminanceThreshold={0.75} mipmapBlur />
          <Noise opacity={0.025} />
          <Vignette offset={0.25} darkness={0.55} />
        </EffectComposer>
      ) : (
        <EffectComposer multisampling={0}>
          <Bloom intensity={bloom * 0.7} luminanceThreshold={0.8} mipmapBlur />
        </EffectComposer>
      )}
    </Canvas>
  );
}

/** Follows the mouse, or phone tilt where available. */
export function useParallax(strength = 0.25) {
  const tilt = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onTilt = (e: DeviceOrientationEvent) => {
      tilt.current = { x: Math.max(-1, Math.min(1, (e.gamma ?? 0) / 30)), y: Math.max(-1, Math.min(1, ((e.beta ?? 45) - 45) / 30)) };
    };
    window.addEventListener("deviceorientation", onTilt);
    return () => window.removeEventListener("deviceorientation", onTilt);
  }, []);
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    const px = state.pointer.x || tilt.current.x;
    const py = state.pointer.y || -tilt.current.y;
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, px * strength, 0.05);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -py * strength * 0.6, 0.05);
  });
  return group;
}

/** Photo placeholder mounted in a lacquered tray frame, so it reads as an object in the scene. */
export function PhotoPlate({ url, width = 3, height = 3, frame = true, ...props }: { url: string; width?: number; height?: number; frame?: boolean } & ThreeElements["group"]) {
  const tex = useTexture(url);
  const frameColor = useThemeColor("--navy");
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return (
    <group {...props}>
      {frame && (
        <RoundedBox args={[width + 0.18, height + 0.18, 0.12]} radius={0.08} smoothness={4} position={[0, 0, -0.07]}>
          <meshPhysicalMaterial color={frameColor} roughness={0.25} metalness={0.2} clearcoat={1} clearcoatRoughness={0.15} />
        </RoundedBox>
      )}
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
    </group>
  );
}

/** One half of a photo; used to "break open" food. side -1 = left, 1 = right. */
export function PhotoHalf({ url, side, width, height, split }: { url: string; side: -1 | 1; width: number; height: number; split: { current: number } }) {
  const base = useTexture(url);
  const tex = useMemo(() => {
    const t = base.clone();
    t.colorSpace = THREE.SRGBColorSpace;
    t.repeat.set(0.5, 1);
    t.offset.set(side === -1 ? 0 : 0.5, 0);
    t.needsUpdate = true;
    return t;
  }, [base, side]);
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const s = split.current;
    g.position.x = THREE.MathUtils.lerp(g.position.x, side * (width / 4 + s * 0.9), 0.12);
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, side * s * 0.45, 0.12);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, -side * s * 0.08, 0.12);
  });
  return (
    <group ref={ref} position={[side * (width / 4), 0, 0.05]}>
      <RoundedBox args={[width / 2 + 0.06, height + 0.12, 0.1]} radius={0.04} position={[0, 0, -0.06]}>
        <meshPhysicalMaterial color="#c98a2c" roughness={0.45} clearcoat={0.6} />
      </RoundedBox>
      <mesh>
        <planeGeometry args={[width / 2, height]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
    </group>
  );
}

function softSprite() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.4, "rgba(255,255,255,0.35)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
  }
  return new THREE.CanvasTexture(c);
}

/** Rising, fading steam wisps. */
export function Steam({ count = 24, position = [0, 0, 0] as [number, number, number], spread = 1.2, height = 2.4, opacity = 0.18 }) {
  const tex = useMemo(softSprite, []);
  const seeds = useMemo(() => Array.from({ length: count }, (_, i) => ({ x: (((i * 37) % 100) / 100 - 0.5) * spread, o: (i * 0.618) % 1, s: 0.6 + ((i * 13) % 10) / 10 })), [count, spread]);
  const refs = useRef<(THREE.Sprite | null)[]>([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 0.18;
    seeds.forEach((sd, i) => {
      const sp = refs.current[i];
      if (!sp) return;
      const p = (t * sd.s + sd.o) % 1;
      sp.position.set(sd.x + Math.sin(p * 6 + i) * 0.15, p * height, Math.cos(i) * 0.2);
      const sc = 0.5 + p * 1.6;
      sp.scale.set(sc, sc, sc);
      (sp.material as THREE.SpriteMaterial).opacity = Math.sin(p * Math.PI) * opacity;
    });
  });
  return (
    <group position={position}>
      {seeds.map((_, i) => (
        <sprite key={i} ref={(el) => { refs.current[i] = el; }}>
          <spriteMaterial map={tex} transparent depthWrite={false} color="#ffffff" opacity={0} />
        </sprite>
      ))}
    </group>
  );
}

/** Instanced particles: salt flakes floating, oil bubbles rising, or caramel drops falling. */
export function Particles({ count = 120, kind = "salt", area = [4, 3, 2] as [number, number, number], position = [0, 0, 0] as [number, number, number], color = "#ffffff" }: { count?: number; kind?: "salt" | "bubbles" | "drops"; area?: [number, number, number]; position?: [number, number, number]; color?: string }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const data = useMemo(() => Array.from({ length: count }, (_, i) => ({ x: (((i * 71) % 997) / 997 - 0.5) * area[0], y: (((i * 131) % 991) / 991) * area[1], z: (((i * 53) % 983) / 983 - 0.5) * area[2], s: 0.4 + ((i * 17) % 10) / 10, r: i })), [count, area]);
  useFrame(({ clock }, dt) => {
    const m = mesh.current;
    if (!m) return;
    const t = clock.elapsedTime;
    data.forEach((d, i) => {
      if (kind === "salt") {
        d.y -= dt * 0.08 * d.s;
        if (d.y < 0) d.y = area[1];
        dummy.position.set(d.x + Math.sin(t * 0.5 + d.r) * 0.1, d.y - area[1] / 2, d.z);
        dummy.rotation.set(t * d.s, t * 0.7, d.r);
        dummy.scale.setScalar(0.009 * d.s);
      } else if (kind === "bubbles") {
        d.y += dt * 0.6 * d.s;
        if (d.y > area[1]) d.y = 0;
        dummy.position.set(d.x + Math.sin(t * 3 + d.r) * 0.03, d.y - area[1] / 2, d.z);
        dummy.scale.setScalar(0.03 * d.s * (0.5 + d.y / area[1]));
      } else {
        d.y -= dt * 0.9 * d.s;
        if (d.y < 0) d.y = area[1];
        dummy.position.set(d.x * 0.25, d.y - area[1] / 2, d.z * 0.3);
        dummy.scale.set(0.035 * d.s, 0.06 * d.s, 0.035 * d.s);
      }
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} position={position}>
      {kind === "salt" ? <octahedronGeometry args={[1, 0]} /> : <sphereGeometry args={[1, 12, 12]} />}
      {kind === "bubbles" ? (
        <meshPhysicalMaterial color={color} transmission={0.9} roughness={0.05} thickness={0.2} ior={1.4} transparent opacity={0.7} />
      ) : kind === "drops" ? (
        <meshPhysicalMaterial color={color} roughness={0.15} clearcoat={1} emissive={color} emissiveIntensity={0.25} />
      ) : (
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.1} />
      )}
    </instancedMesh>
  );
}

/** Loads a Draco .glb once it is available. */
export function GlbModel({ file, scale = 1 }: { file: string; scale?: number }) {
  const { scene } = useGLTF(file, true);
  return <primitive object={scene} scale={scale} />;
}

export function CameraRig({ target, look = [0, 0, 0] }: { target: { current: THREE.Vector3 }; look?: [number, number, number] }) {
  const { camera } = useThree();
  const l = useMemo(() => new THREE.Vector3(...look), [look]);
  useFrame(() => {
    camera.position.lerp(target.current, 0.06);
    camera.lookAt(l);
  });
  return null;
}
