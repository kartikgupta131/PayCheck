// ============================================================
// GlobeCanvas – holographic Earth for the hero and final CTA.
// Coastline dots (Natural Earth), logistics arcs with travelling
// light, cargo packets, pulsing hubs, scanning ring, atmosphere,
// particle field and cursor parallax. Lazy-loaded.
// ============================================================
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { LAND } from "./landPoints";
import { HUBS } from "../lib/data";
import { arcPoints, latLon, ROUTE_LIST, seeded } from "./geo";
import { pointer } from "./pointer";

const R = 1;

type Props = { variant?: "hero" | "cta"; still?: boolean };

export default function GlobeCanvas({ variant = "hero", still = false }: Props) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={still ? "demand" : "always"}
      camera={{ position: [0, 0, variant === "hero" ? 3.75 : 3.9], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
      aria-hidden
    >
      <Globe variant={variant} still={still} />
    </Canvas>
  );
}

function Globe({ variant, still }: Required<Props>) {
  const outer = useRef<THREE.Group>(null!);
  const spin = useRef<THREE.Group>(null!);

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05);
    if (!still) spin.current.rotation.y += d * 0.06;
    const tx = pointer.y * 0.18 + 0.32;
    const ty = pointer.x * 0.35;
    outer.current.rotation.x += (tx - outer.current.rotation.x) * 0.04;
    outer.current.rotation.y += (ty - outer.current.rotation.y) * 0.04;
  });

  return (
    <group ref={outer} rotation={[0.32, 0, 0]}>
      <group ref={spin} rotation={[0, variant === "hero" ? -1.9 : 2.4, 0]}>
        <Core />
        <LandDots />
        <Arcs still={still} />
        <Hubs still={still} />
      </group>
      <Atmosphere tint={variant === "hero" ? "#1fb8ff" : "#7c5cff"} />
      <ScanRing still={still} />
      <Particles still={still} />
    </group>
  );
}

function Core() {
  return (
    <mesh>
      <sphereGeometry args={[R * 0.985, 64, 64]} />
      <meshBasicMaterial color="#040a12" />
    </mesh>
  );
}

function LandDots() {
  const { geometry, material } = useMemo(() => {
    const n = LAND.length / 2;
    const pos = new Float32Array(n * 3);
    const rnd = new Float32Array(n);
    const rand = seeded(7);
    for (let i = 0; i < n; i++) {
      const v = latLon(LAND[i * 2] / 10, LAND[i * 2 + 1] / 10, R);
      pos.set([v.x, v.y, v.z], i * 3);
      rnd[i] = rand();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aRand", new THREE.BufferAttribute(rnd, 1));
    const m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uPx: { value: Math.min(window.devicePixelRatio, 1.75) } },
      vertexShader: /* glsl */ `
        attribute float aRand; uniform float uTime; uniform float uPx;
        varying float vFace; varying float vRand;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vec3 n = normalize(normalMatrix * normalize(position));
          vFace = dot(n, normalize(-mv.xyz));
          vRand = aRand;
          gl_Position = projectionMatrix * mv;
          gl_PointSize = (2.2 + aRand * 1.4) * uPx * (3.6 / -mv.z);
        }`,
      fragmentShader: /* glsl */ `
        uniform float uTime; varying float vFace; varying float vRand;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c);
          if (d > 0.5) discard;
          float twinkle = 0.75 + 0.25 * sin(uTime * 1.6 + vRand * 40.0);
          float rim = smoothstep(-0.1, 0.6, vFace);
          vec3 col = mix(vec3(0.0, 0.9, 1.0), vec3(0.38, 0.55, 1.0), vRand);
          float a = smoothstep(0.5, 0.1, d) * rim * twinkle * 0.95;
          gl_FragColor = vec4(col, a);
        }`,
    });
    return { geometry: g, material: m };
  }, []);
  useFrame((s) => { material.uniforms.uTime.value = s.clock.elapsedTime; });
  return <points geometry={geometry} material={material} />;
}

function Arcs({ still }: { still: boolean }) {
  const { lines, curves, material, packets } = useMemo(() => {
    const positions: number[] = [];
    const ts: number[] = [];
    const offs: number[] = [];
    const curves: THREE.CatmullRomCurve3[] = [];
    const rand = seeded(3);
    const offsets: number[] = [];
    ROUTE_LIST.forEach(([a, b]) => {
      const pts = arcPoints(a, b, R, 72);
      curves.push(new THREE.CatmullRomCurve3(pts));
      const off = rand();
      offsets.push(off);
      for (let i = 0; i < pts.length - 1; i++) {
        positions.push(pts[i].x, pts[i].y, pts[i].z, pts[i + 1].x, pts[i + 1].y, pts[i + 1].z);
        ts.push(i / (pts.length - 1), (i + 1) / (pts.length - 1));
        offs.push(off, off);
      }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute("aT", new THREE.Float32BufferAttribute(ts, 1));
    g.setAttribute("aOff", new THREE.Float32BufferAttribute(offs, 1));
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 } },
      vertexShader: /* glsl */ `
        attribute float aT; attribute float aOff; varying float vT; varying float vOff;
        void main() { vT = aT; vOff = aOff; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        uniform float uTime; varying float vT; varying float vOff;
        void main() {
          float head = fract(uTime * 0.12 + vOff);
          float d = head - vT;
          float trail = d >= 0.0 ? exp(-d * 9.0) : 0.0;
          vec3 col = mix(vec3(0.0, 0.9, 1.0), vec3(0.55, 0.36, 0.96), vT);
          gl_FragColor = vec4(col, 0.10 + trail * 0.9);
        }`,
    });
    const packets = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.012, 8, 8),
      new THREE.MeshBasicMaterial({ color: "#bff8ff", transparent: true, opacity: 0.95 }),
      curves.length,
    );
    (packets as unknown as { userData: { offsets: number[] } }).userData.offsets = offsets;
    return { lines: g, curves, material: m, packets };
  }, []);

  const tmp = useMemo(() => new THREE.Object3D(), []);
  useFrame((s) => {
    const t = still ? 8 : s.clock.elapsedTime;
    material.uniforms.uTime.value = t;
    const offs = packets.userData.offsets as number[];
    curves.forEach((c, i) => {
      const head = (t * 0.12 + offs[i]) % 1;
      tmp.position.copy(c.getPointAt(head));
      tmp.updateMatrix();
      packets.setMatrixAt(i, tmp.matrix);
    });
    packets.instanceMatrix.needsUpdate = true;
  });

  return (
    <>
      <lineSegments geometry={lines} material={material} />
      <primitive object={packets} />
    </>
  );
}

function Hubs({ still }: { still: boolean }) {
  const rings = useRef<THREE.Mesh[]>([]);
  const items = useMemo(() => HUBS.map((h) => {
    const p = latLon(h.lat, h.lon, R * 1.004);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), p.clone().normalize());
    return { id: h.id, p, q };
  }), []);
  useFrame((s) => {
    const t = still ? 0.5 : s.clock.elapsedTime;
    rings.current.forEach((m, i) => {
      if (!m) return;
      const k = (t * 0.6 + i * 0.137) % 1;
      m.scale.setScalar(0.4 + k * 2.2);
      (m.material as THREE.MeshBasicMaterial).opacity = (1 - k) * 0.8;
    });
  });
  return (
    <group>
      {items.map((h, i) => (
        <group key={h.id} position={h.p} quaternion={h.q}>
          <mesh>
            <circleGeometry args={[0.014, 16]} />
            <meshBasicMaterial color="#e6fdff" toneMapped={false} />
          </mesh>
          <mesh ref={(m) => { if (m) rings.current[i] = m; }}>
            <ringGeometry args={[0.018, 0.024, 32]} />
            <meshBasicMaterial color="#00E5FF" transparent depthWrite={false} blending={THREE.AdditiveBlending} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Atmosphere({ tint }: { tint: string }) {
  const material = useMemo(() => new THREE.ShaderMaterial({
    side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uColor: { value: new THREE.Color(tint) } },
    vertexShader: /* glsl */ `
      varying vec3 vN; varying vec3 vV;
      void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor; varying vec3 vN; varying vec3 vV;
      void main() { float f = pow(1.0 - abs(dot(vN, vV)), 2.2); float i = pow(f, 1.6) * 0.55; gl_FragColor = vec4(uColor, i * (1.0 - f * 0.7)); }`,
  }), [tint]);
  return (
    <mesh material={material} scale={1.12}>
      <sphereGeometry args={[R, 64, 64]} />
    </mesh>
  );
}

function ScanRing({ still }: { still: boolean }) {
  const ref = useRef<THREE.Group>(null!);
  const material = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { uTime: { value: 0 } },
    vertexShader: /* glsl */ `varying vec2 vP; void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform float uTime; varying vec2 vP;
      void main() {
        float a = atan(vP.y, vP.x) / 6.28318 + 0.5;
        float sweep = pow(fract(a - uTime * 0.12), 6.0);
        float ticks = step(0.5, fract(a * 120.0)) * 0.25;
        gl_FragColor = vec4(0.0, 0.9, 1.0, 0.08 + sweep * 0.75 + ticks * 0.15);
      }`,
  }), []);
  useFrame((s) => {
    material.uniforms.uTime.value = still ? 1 : s.clock.elapsedTime;
    if (!still) ref.current.rotation.z += 0.0008;
  });
  return (
    <group ref={ref} rotation={[Math.PI / 2.25, 0.18, 0]}>
      <mesh material={material}>
        <ringGeometry args={[1.34, 1.355, 256]} />
      </mesh>
      <mesh>
        <ringGeometry args={[1.46, 1.462, 256]} />
        <meshBasicMaterial color="#2563EB" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

function Particles({ still }: { still: boolean }) {
  const ref = useRef<THREE.Points>(null!);
  const geometry = useMemo(() => {
    const n = window.innerWidth < 700 ? 260 : 520;
    const rand = seeded(11);
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const r = 1.35 + rand() * 1.5;
      const th = rand() * Math.PI * 2, ph = Math.acos(2 * rand() - 1);
      pos.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.7, r * Math.sin(ph) * Math.sin(th)], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);
  useFrame((_, dt) => { if (!still) ref.current.rotation.y -= Math.min(dt, 0.05) * 0.02; });
  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial size={0.012} color="#9fefff" transparent opacity={0.55} depthWrite={false} sizeAttenuation blending={THREE.AdditiveBlending} />
    </points>
  );
}
