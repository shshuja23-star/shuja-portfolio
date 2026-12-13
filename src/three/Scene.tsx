import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import { projects } from "../data/content";
import { CARD_GAP, projectIndex, scrollState } from "../lib/scroll";
import { makeCardTexture } from "./cardTexture";
import { pointer, trackPointer } from "./pointer";

const INK = "#07080b";
const BRAND = "#ffb020";
const VIOLET = "#ff7a1a";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => {
  const x = clamp01(v);
  return x * x * (3 - 2 * x);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Interpolate a value defined per section (index 0..4) using the continuous scroll position. */
function bySection(t: number, values: number[]) {
  const i = Math.min(values.length - 2, Math.max(0, Math.floor(t)));
  return mix(values[i], values[i + 1], smooth(t - i));
}

const CARD_Z0 = -30;
const cardZ = (i: number) => CARD_Z0 - i * CARD_GAP;

interface Quality {
  low: boolean;
  dpr: [number, number];
  particles: number;
  segments: number;
}

function getQuality(): Quality {
  const nav = navigator as Navigator & { deviceMemory?: number };
  const small = window.innerWidth < 768;
  const weak = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;
  const low = small || weak;
  return {
    low,
    dpr: low ? [1, 1.4] : [1, 1.75],
    particles: low ? 700 : 1800,
    segments: low ? 48 : 96,
  };
}

/* ------------------------------------------------------------------ */

function Rig({ narrow, cardCount }: { narrow: boolean; cardCount: number }) {
  const camera = useThree((s) => s.camera);
  const sway = useRef({ x: 0, y: 0 });

  useFrame((_, dt) => {
    const { t, pp, exit } = scrollState;
    const baseZ = narrow ? 9.5 : 7;
    const dist = narrow ? 10.5 : 8;
    const startZ = cardZ(0) + dist;

    let z: number;
    if (t < 3) {
      z = mix(baseZ, startZ, smooth(t - 2));
    } else {
      const c = projectIndex(pp, cardCount);
      const tunnelZ = startZ - c * CARD_GAP;
      z = mix(tunnelZ, baseZ, smooth(exit));
    }

    const k = 1 - Math.exp(-dt * 5);
    sway.current.x += (pointer.x * 0.4 - sway.current.x) * k;
    sway.current.y += (pointer.y * 0.22 - sway.current.y) * k;

    camera.position.set(sway.current.x, sway.current.y, z);
    camera.lookAt(sway.current.x * 0.4, sway.current.y * 0.4, z - 10);
  });
  return null;
}

/* ------------------------------------------------------------------ */

function HeroObject({ narrow, segments }: { narrow: boolean; segments: number }) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const cage = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);

  const cfg = useMemo(
    () =>
      narrow
        ? { x: [0, 0, 0, 0, 0], y: [1.9, 2.8, 3.0, 2.6, 3.2], s: [0.8, 0.4, 0.4, 0.4, 0.4] }
        : { x: [2.4, -2.7, 2.7, 3, 3.1], y: [0.05, 0.1, 0, 0, 0], s: [1.15, 0.95, 0.9, 0.7, 0.85] },
    [narrow],
  );

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const { t } = scrollState;
    const time = state.clock.elapsedTime;

    const tx = bySection(t, cfg.x) + pointer.x * 0.25;
    const ty = bySection(t, cfg.y) + pointer.y * 0.18 + Math.sin(time * 0.8) * 0.12;
    const ts = bySection(t, cfg.s);
    const k = 1 - Math.exp(-dt * 4);
    g.position.x += (tx - g.position.x) * k;
    g.position.y += (ty - g.position.y) * k;
    g.scale.setScalar(g.scale.x + (ts - g.scale.x) * k);

    // spin faster while scrolling, calmer when idle
    const spin = 0.25 + Math.min(1.5, Math.abs(scrollState.y - (g.userData.lastY ?? 0)) * 0.02);
    g.userData.lastY = scrollState.y;
    g.rotation.y += dt * spin;
    g.rotation.x = mix(g.rotation.x, pointer.y * 0.35 + t * 0.35, k);

    if (core.current) core.current.rotation.z += dt * 0.15;
    if (cage.current) {
      cage.current.rotation.x -= dt * 0.18;
      cage.current.rotation.y += dt * 0.12;
    }
    if (ring.current) ring.current.rotation.z += dt * 0.35;
    if (ring2.current) ring2.current.rotation.z -= dt * 0.22;
  });

  return (
    <group ref={group} position={[cfg.x[0], cfg.y[0], 0]} scale={cfg.s[0]}>
      <mesh ref={core}>
        <sphereGeometry args={[1.35, segments, segments]} />
        <MeshDistortMaterial
          color="#16222f"
          roughness={0.12}
          metalness={0.85}
          distort={0.32}
          speed={1.5}
          envMapIntensity={1.3}
        />
      </mesh>
      <mesh ref={cage} scale={1.62}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial wireframe color={BRAND} transparent opacity={0.32} />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI / 2.3, 0.3, 0]}>
        <torusGeometry args={[2.25, 0.014, 12, 220]} />
        <meshBasicMaterial color={VIOLET} transparent opacity={0.8} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 1.8, -0.5, 0]}>
        <torusGeometry args={[2.7, 0.01, 12, 220]} />
        <meshBasicMaterial color={BRAND} transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */

function Particles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      a[i * 3] = (Math.random() - 0.5) * 30;
      a[i * 3 + 1] = (Math.random() - 0.5) * 18;
      a[i * 3 + 2] = 14 - Math.random() * 120;
    }
    return a;
  }, [count]);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.05) * 0.05;
      ref.current.position.x = pointer.x * -0.4;
      ref.current.position.y = pointer.y * -0.25;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.055} color="#cfe9ff" sizeAttenuation transparent opacity={0.75} depthWrite={false} />
    </points>
  );
}

/* ------------------------------------------------------------------ */

function Tunnel({ cardCount }: { cardCount: number }) {
  const rings = useMemo(() => {
    const out: number[] = [];
    const end = cardZ(cardCount - 1) - 14;
    for (let z = CARD_Z0 + 14; z > end; z -= 5) out.push(z);
    return out;
  }, [cardCount]);
  return (
    <group>
      {rings.map((z) => (
        <mesh key={z} position={[0, 0, z]}>
          <torusGeometry args={[6.2, 0.012, 8, 120]} />
          <meshBasicMaterial color={BRAND} transparent opacity={0.22} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */

function Card({ index, narrow }: { index: number; narrow: boolean }) {
  const project = projects[index];
  const group = useRef<THREE.Group>(null);
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  const frame = useRef<THREE.MeshBasicMaterial>(null);
  const gl = useThree((s) => s.gl);

  const texture = useMemo(
    () => makeCardTexture(project, index, gl.capabilities.getMaxAnisotropy()),
    [project, index, gl],
  );
  useEffect(() => () => texture.dispose(), [texture]);

  const x = narrow ? 0 : index % 2 === 0 ? 1.7 : 2.3;
  const rotY = narrow ? 0 : -0.16;
  const z = cardZ(index);
  const w = narrow ? 3.9 : 4.6;
  const h = w * 0.625;

  useFrame((state) => {
    const camZ = state.camera.position.z;
    const d = camZ - z; // > 0: card is ahead of the camera
    const { t, exit } = scrollState;
    const shown = smooth(t - 1.9) * (1 - smooth((exit - 0.25) / 0.5)); // only visible around the projects section
    const near = smooth((d - 1.5) / 4) * shown; // fades out as the camera flies through
    if (mat.current) mat.current.opacity = near;
    if (frame.current) frame.current.opacity = 0.35 * near;
    if (group.current) {
      group.current.position.y = (narrow ? 1.3 : 0.5) + Math.sin(state.clock.elapsedTime * 0.9 + index * 1.7) * 0.1;
      group.current.visible = near > 0.01;
    }
  });

  return (
    <group ref={group} position={[x, 0.5, z]} rotation={[0, rotY, 0]}>
      <mesh position={[0, 0, -0.02]} scale={1.035}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial ref={frame} color={BRAND} transparent opacity={0.35} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial ref={mat} map={texture} transparent toneMapped={false} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */

export default function Scene() {
  const quality = useMemo(getQuality, []);
  const narrow = typeof window !== "undefined" && window.innerWidth < 768;

  useEffect(() => trackPointer(), []);

  return (
    <div className="fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        dpr={quality.dpr}
        camera={{ fov: 45, near: 0.1, far: 200, position: [0, 0, narrow ? 9.5 : 7] }}
        gl={{ antialias: !quality.low, powerPreference: "high-performance" }}
      >
        <color attach="background" args={[INK]} />
        <fog attach="fog" args={[INK, 14, 60]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[4, 5, 6]} intensity={1.6} />
        <pointLight position={[-5, 2, 4]} intensity={60} color={BRAND} />
        <pointLight position={[5, -3, 2]} intensity={50} color={VIOLET} />
        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={2.2} position={[0, 5, -4]} scale={[12, 3, 1]} color="#ffffff" />
          <Lightformer form="rect" intensity={1.6} position={[-6, 0, 2]} rotation-y={Math.PI / 2} scale={[8, 4, 1]} color={BRAND} />
          <Lightformer form="rect" intensity={1.6} position={[6, 0, 2]} rotation-y={-Math.PI / 2} scale={[8, 4, 1]} color={VIOLET} />
        </Environment>

        <Rig narrow={narrow} cardCount={projects.length} />
        <HeroObject narrow={narrow} segments={quality.segments} />
        <Particles count={quality.particles} />
        <Tunnel cardCount={projects.length} />
        {projects.map((_, i) => (
          <Card key={i} index={i} narrow={narrow} />
        ))}
      </Canvas>
    </div>
  );
}
