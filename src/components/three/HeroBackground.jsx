import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { usePointer, useScrollProgress, useInView, prefersReducedMotion } from "./hooks";

const PRIMARY = "#ff6a4d";
const HIGHLIGHT = "#7089ff";

// Builds the point field once, from a seeded generator so it is identical on
// every load.
function buildField(count) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const a = new THREE.Color(PRIMARY);
  const b = new THREE.Color(HIGHLIGHT);
  const c = new THREE.Color("#eef0f4");
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (rand() - 0.5) * 26;
    positions[i * 3 + 1] = (rand() - 0.5) * 16;
    positions[i * 3 + 2] = -rand() * 14 + 2;
    const pick = rand();
    const col = pick < 0.45 ? a : pick < 0.7 ? b : c;
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }
  return { positions, colors };
}

// A slow field of glowing points: the 3D version of the old drifting dots.
function Particles({ count = 900 }) {
  const ref = useRef();
  const { positions, colors } = useMemo(() => buildField(count), [count]);

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.01;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.75}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

// Floating wireframe shapes that drift and spin.
const SHAPES = [
  { geo: "ico", pos: [-7.5, 3.2, -4], scale: 1.3, color: PRIMARY, speed: 0.25 },
  { geo: "oct", pos: [8, -2.8, -5], scale: 1.1, color: HIGHLIGHT, speed: 0.3 },
  { geo: "torus", pos: [-5.5, -3.6, -6], scale: 0.9, color: PRIMARY, speed: 0.2 },
  { geo: "dode", pos: [6.5, 3.8, -7], scale: 0.9, color: "#eef0f4", speed: 0.18 },
];

function Shape({ geo, pos, scale, color, speed }) {
  const ref = useRef();
  const base = useMemo(() => new THREE.Vector3(...pos), [pos]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed;
    const m = ref.current;
    if (!m) return;
    m.rotation.x = t * 0.9;
    m.rotation.y = t * 1.2;
    m.position.set(base.x, base.y + Math.sin(t * 2) * 0.35, base.z);
  });
  return (
    <mesh ref={ref} scale={scale}>
      {geo === "ico" && <icosahedronGeometry args={[1, 0]} />}
      {geo === "oct" && <octahedronGeometry args={[1, 0]} />}
      {geo === "torus" && <torusGeometry args={[1, 0.3, 10, 28]} />}
      {geo === "dode" && <dodecahedronGeometry args={[1, 0]} />}
      <meshBasicMaterial color={color} wireframe transparent opacity={0.35} />
    </mesh>
  );
}

// Moves the whole scene with the mouse (parallax) and the page scroll.
function Rig({ pointer, scroll, still, children }) {
  const ref = useRef();
  useFrame(({ camera }, dt) => {
    const g = ref.current;
    if (!g) return;
    const k = 1 - Math.pow(0.001, dt);
    const p = pointer.current;
    const s = scroll.current;
    g.rotation.y += ((still ? 0 : p.x * 0.18) - g.rotation.y) * k;
    g.rotation.x += ((still ? 0 : -p.y * 0.12) + s * 0.4 - g.rotation.x) * k;
    camera.position.z += (8 + s * 4 - camera.position.z) * k;
  });
  return <group ref={ref}>{children}</group>;
}

export default function HeroBackground() {
  const pointer = usePointer();
  const [wrap, inView] = useInView();
  const scroll = useScrollProgress(wrap);
  const still = prefersReducedMotion();

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 8], fov: 55 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={inView ? "always" : "never"}
        style={{ pointerEvents: "none" }}
      >
        <Rig pointer={pointer} scroll={scroll} still={still}>
          <Particles />
          {SHAPES.map((s, i) => (
            <Shape key={i} {...s} />
          ))}
        </Rig>
      </Canvas>
    </div>
  );
}
