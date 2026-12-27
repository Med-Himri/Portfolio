import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { usePointer, useInView, prefersReducedMotion } from "./hooks";

// Draws a skill name as a pill-shaped label on a canvas, used as a sprite texture.
function makeLabel(text, accent) {
  const scale = 2;
  const font = `600 ${28 * scale}px "Plus Jakarta Sans", system-ui, sans-serif`;
  const c = document.createElement("canvas");
  const ctx = c.getContext("2d");
  ctx.font = font;
  const padX = 22 * scale;
  const h = 56 * scale;
  const w = Math.ceil(ctx.measureText(text).width + padX * 2);
  c.width = w;
  c.height = h;
  ctx.font = font;
  const r = h / 2;
  ctx.beginPath();
  ctx.moveTo(r, 0);
  ctx.arcTo(w, 0, w, h, r);
  ctx.arcTo(w, h, 0, h, r);
  ctx.arcTo(0, h, 0, 0, r);
  ctx.arcTo(0, 0, w, 0, r);
  ctx.closePath();
  ctx.fillStyle = "rgba(25,29,37,0.88)";
  ctx.fill();
  ctx.lineWidth = 2 * scale;
  ctx.strokeStyle = accent;
  ctx.stroke();
  ctx.fillStyle = "#eef0f4";
  ctx.textBaseline = "middle";
  ctx.fillText(text, padX, h / 2 + 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return { tex, aspect: w / h };
}

const RINGS = [
  // Heights chosen so the front of each ring passes above the head, across the
  // chest and below the photo, never across the face.
  { y: 2.4, tiltZ: -0.22, speed: 0.16, accent: "#ff6a4d" },
  { y: -0.95, tiltZ: 0.1, speed: -0.12, accent: "#7089ff" },
  { y: -2.2, tiltZ: 0.28, speed: 0.1, accent: "#ff6a4d" },
];
const RADIUS = 2.4;
const LABEL_H = 0.27;

const DOTS = 140;

// True when a world point sits behind the photo: on the far side of the ring
// and, once projected, inside the photo's rectangle on screen.
function behindPhoto(v, camera, box) {
  if (v.z >= 0 || !box) return false;
  const p = v.clone().project(camera);
  return p.x > box.x0 && p.x < box.x1 && p.y > box.y0 && p.y < box.y1;
}

function Ring({ skills, ring, still, photoBox }) {
  const group = useRef();
  const sprites = useRef([]);
  const dots = useRef();
  const labels = useMemo(
    () => skills.map((s) => makeLabel(s, ring.accent)),
    [skills, ring.accent],
  );
  useEffect(() => () => labels.forEach((l) => l.tex.dispose()), [labels]);

  // The orbit line is a ring of dots, so the part behind the photo can be hidden.
  const ringPoints = useMemo(() => {
    const pts = new Float32Array(DOTS * 3);
    for (let i = 0; i < DOTS; i++) {
      const a = (i / DOTS) * Math.PI * 2;
      pts[i * 3] = Math.cos(a) * RADIUS;
      pts[i * 3 + 2] = Math.sin(a) * RADIUS;
    }
    return pts;
  }, []);
  const shown = useMemo(() => new Float32Array(ringPoints), [ringPoints]);

  const tmp = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera }, dt) => {
    const g = group.current;
    if (!g) return;
    if (!still) g.rotation.y += dt * ring.speed;
    const box = photoBox.current;

    // Labels on the far side fade and shrink; behind the photo they disappear.
    sprites.current.forEach((sp, i) => {
      if (!sp) return;
      sp.getWorldPosition(tmp);
      const depth = THREE.MathUtils.clamp((tmp.z + RADIUS) / (2 * RADIUS), 0, 1);
      sp.material.opacity = behindPhoto(tmp, camera, box) ? 0 : 0.3 + depth * 0.7;
      const sc = 0.72 + depth * 0.26;
      sp.scale.set(LABEL_H * labels[i].aspect * sc, LABEL_H * sc, 1);
      sp.renderOrder = Math.round(depth * 100);
    });

    const d = dots.current;
    if (d) {
      d.updateMatrixWorld();
      const pos = d.geometry.attributes.position;
      for (let i = 0; i < DOTS; i++) {
        tmp.fromArray(ringPoints, i * 3).applyMatrix4(d.matrixWorld);
        const hide = behindPhoto(tmp, camera, box);
        pos.array[i * 3 + 1] = hide ? 1e4 : 0;
      }
      pos.needsUpdate = true;
    }
  });

  return (
    <group position={[0, ring.y, 0]} rotation={[0.28, 0, ring.tiltZ]}>
      <points ref={dots} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[shown, 3]} />
        </bufferGeometry>
        <pointsMaterial color={ring.accent} size={0.035} transparent opacity={0.7} depthWrite={false} />
      </points>
      <group ref={group}>
        {labels.map((l, i) => {
          const a = (i / labels.length) * Math.PI * 2;
          return (
            <sprite
              key={skills[i]}
              ref={(el) => (sprites.current[i] = el)}
              position={[Math.cos(a) * RADIUS, 0, Math.sin(a) * RADIUS]}
            >
              <spriteMaterial map={l.tex} transparent depthWrite={false} depthTest={false} />
            </sprite>
          );
        })}
      </group>
    </group>
  );
}

function Tilt({ pointer, still, children }) {
  const ref = useRef();
  useFrame((_, dt) => {
    const g = ref.current;
    if (!g || still) return;
    const k = 1 - Math.pow(0.002, dt);
    g.rotation.y += (pointer.current.x * 0.35 - g.rotation.y) * k;
    g.rotation.x += (pointer.current.y * 0.2 - g.rotation.x) * k;
  });
  return (
    <group ref={ref} scale={0.88}>
      {children}
    </group>
  );
}

export default function SkillOrbit({ skills }) {
  const pointer = usePointer();
  const [wrap, inView] = useInView();
  const still = prefersReducedMotion();
  // The photo's rectangle in the canvas's -1..1 coordinates, kept up to date
  // so labels can hide behind it. The photo fills this component's parent.
  const photoBox = useRef(null);
  useEffect(() => {
    const el = wrap.current;
    const photo = el?.parentElement;
    if (!el || !photo) return;
    const measure = () => {
      const c = el.getBoundingClientRect();
      const p = photo.getBoundingClientRect();
      photoBox.current = {
        x0: ((p.left - c.left) / c.width) * 2 - 1,
        x1: ((p.right - c.left) / c.width) * 2 - 1,
        y0: 1 - ((p.bottom - c.top) / c.height) * 2,
        y1: 1 - ((p.top - c.top) / c.height) * 2,
      };
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(photo);
    return () => ro.disconnect();
  }, [wrap]);

  const rings = useMemo(() => {
    const per = Math.ceil(skills.length / RINGS.length);
    return RINGS.map((r, i) => ({ ring: r, skills: skills.slice(i * per, (i + 1) * per) }));
  }, [skills]);

  return (
    <div ref={wrap} className="absolute -inset-x-[40%] -top-[20%] -bottom-[28%] z-20 pointer-events-none" aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 10], fov: 36 }}
        gl={{ antialias: true, alpha: true }}
        frameloop={inView ? "always" : "never"}
        style={{ pointerEvents: "none" }}
      >
        <Tilt pointer={pointer} still={still}>
          {rings.map(({ ring, skills }, i) => (
            <Ring key={i} ring={ring} skills={skills} still={still} photoBox={photoBox} />
          ))}
        </Tilt>
      </Canvas>
    </div>
  );
}
