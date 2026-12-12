// ============================================================
// MapCanvas – tilted 3D world map of logistics routes.
// Land dots, raised route arcs, moving trucks/containers, hub
// pillars you can hover and click, security nodes, and a route
// that is periodically flagged (illustrative). Lazy-loaded.
// ============================================================
import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { LAND } from "./landPoints";
import { HUBS, type HubId } from "../lib/data";
import { hub, ROUTE_LIST, seeded } from "./geo";
import { pointer } from "./pointer";

const W = 3.2, H = 1.6; // half width / half height of the map plane
const toXZ = (lat: number, lon: number) => new THREE.Vector3((lon / 180) * W, 0, (-lat / 90) * H);

type Props = {
  still?: boolean;
  selected: HubId | null;
  onSelect: (id: HubId) => void;
  onFlag: (routeIndex: number) => void;
};

export default function MapCanvas(props: Props) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={props.still ? "demand" : "always"}
      camera={{ position: [0, 2.9, 2.75], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent", touchAction: "pan-y" }}
    >
      <Rig />
      <MapScene {...props} />
    </Canvas>
  );
}

function Rig() {
  useFrame(({ camera }) => {
    camera.position.x += (pointer.x * 0.5 - camera.position.x) * 0.03;
    camera.position.y += (2.9 - pointer.y * 0.25 - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0.15);
  });
  return null;
}

function MapScene({ still, selected, onSelect, onFlag }: Props) {
  const [hovered, setHovered] = useState<HubId | null>(null);
  const [flagged, setFlagged] = useState<number | null>(null);

  const routes = useMemo(() => ROUTE_LIST.map(([a, b]) => {
    const A = toXZ(hub(a).lat, hub(a).lon);
    const B = toXZ(hub(b).lat, hub(b).lon);
    const dist = A.distanceTo(B);
    const mid = A.clone().lerp(B, 0.5).setY(0.15 + dist * 0.28);
    return new THREE.QuadraticBezierCurve3(A, mid, B);
  }), []);

  // Flag a route every few seconds (illustrative demo only)
  const nextFlag = useRef(3);
  const flagUntil = useRef(0);
  useFrame((s) => {
    if (still) return;
    const t = s.clock.elapsedTime;
    if (t > nextFlag.current) {
      const i = Math.floor(seeded(Math.floor(t))() * routes.length);
      setFlagged(i);
      onFlag(i);
      flagUntil.current = t + 2.6;
      nextFlag.current = t + 6.5;
    }
    if (flagged !== null && t > flagUntil.current) setFlagged(null);
  });

  return (
    <group position={[0, -0.15, 0]}>
      <Grid />
      <Land />
      {routes.map((c, i) => (
        <Route key={i} curve={c} index={i} flagged={flagged === i} still={!!still} />
      ))}
      <Movers routes={routes} still={!!still} />
      {HUBS.map((h, i) => (
        <HubPillar
          key={h.id} id={h.id} name={h.name} pos={toXZ(h.lat, h.lon)} index={i}
          active={selected === h.id || hovered === h.id} secure={i % 3 === 0} still={!!still}
          onOver={() => setHovered(h.id)} onOut={() => setHovered((v) => (v === h.id ? null : v))}
          onClick={() => onSelect(h.id)}
          showLabel={hovered === h.id}
        />
      ))}
      {flagged !== null && (
        <Html position={routes[flagged].getPoint(0.5).toArray()} center zIndexRange={[20, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded-full border border-danger/50 bg-ink/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-danger shadow-[0_0_30px_rgba(255,77,109,.35)]">
            Suspicious call · change held · demo
          </div>
        </Html>
      )}
    </group>
  );
}

function Grid() {
  return (
    <gridHelper args={[W * 2.2, 44, "#0e2a3a", "#0b1b27"]} position={[0, -0.002, 0]} />
  );
}

function Land() {
  const { geometry, material } = useMemo(() => {
    const n = LAND.length / 2;
    const pos = new Float32Array(n * 3);
    const lat = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const v = toXZ(LAND[i * 2] / 10, LAND[i * 2 + 1] / 10);
      pos.set([v.x, 0, v.z], i * 3);
      lat[i] = LAND[i * 2] / 900;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aLat", new THREE.BufferAttribute(lat, 1));
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uPx: { value: Math.min(window.devicePixelRatio, 1.75) } },
      vertexShader: /* glsl */ `
        attribute float aLat; uniform float uTime; uniform float uPx; varying float vLat; varying float vWave;
        void main() {
          vLat = aLat;
          vWave = 0.5 + 0.5 * sin(position.x * 3.0 - uTime * 1.2);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = 3.4 * uPx * (4.0 / -mv.z);
        }`,
      fragmentShader: /* glsl */ `
        varying float vLat; varying float vWave;
        void main() {
          float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard;
          vec3 col = mix(vec3(0.15, 0.39, 0.92), vec3(0.0, 0.9, 1.0), 0.5 + vLat * 0.5);
          gl_FragColor = vec4(col, smoothstep(0.5, 0.05, d) * (0.55 + vWave * 0.4));
        }`,
    });
    return { geometry: g, material: m };
  }, []);
  useFrame((s) => { material.uniforms.uTime.value = s.clock.elapsedTime; });
  return <points geometry={geometry} material={material} />;
}

function Route({ curve, index, flagged, still }: { curve: THREE.QuadraticBezierCurve3; index: number; flagged: boolean; still: boolean }) {
  const { geometry, material } = useMemo(() => {
    const pts = curve.getPoints(60);
    const g = new THREE.BufferGeometry().setFromPoints(pts);
    g.setAttribute("aT", new THREE.Float32BufferAttribute(pts.map((_, i) => i / 60), 1));
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uOff: { value: (index * 0.173) % 1 }, uFlag: { value: 0 } },
      vertexShader: /* glsl */ `attribute float aT; varying float vT; void main(){ vT = aT; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: /* glsl */ `
        uniform float uTime; uniform float uOff; uniform float uFlag; varying float vT;
        void main(){
          float head = fract(uTime * 0.18 + uOff);
          float d = head - vT; float trail = d >= 0.0 ? exp(-d * 7.0) : 0.0;
          vec3 base = mix(vec3(0.0,0.9,1.0), vec3(0.55,0.36,0.96), vT);
          vec3 col = mix(base, vec3(1.0,0.3,0.43), uFlag);
          gl_FragColor = vec4(col, 0.16 + trail * 0.85 + uFlag * 0.5);
        }`,
    });
    return { geometry: g, material: m };
  }, [curve, index]);
  useFrame((s) => {
    material.uniforms.uTime.value = still ? 3 : s.clock.elapsedTime;
    material.uniforms.uFlag.value += ((flagged ? 1 : 0) - material.uniforms.uFlag.value) * 0.12;
  });
  const line = useMemo(() => new THREE.Line(geometry, material), [geometry, material]);
  return <primitive object={line} />;
}

/** Trucks and containers riding the routes. */
function Movers({ routes, still }: { routes: THREE.QuadraticBezierCurve3[]; still: boolean }) {
  const perRoute = 2;
  const mesh = useMemo(() => {
    const m = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.05, 0.022, 0.022),
      new THREE.MeshBasicMaterial({ color: "#c8fbff" }),
      routes.length * perRoute,
    );
    return m;
  }, [routes]);
  const tmp = useMemo(() => new THREE.Object3D(), []);
  const tangent = useMemo(() => new THREE.Vector3(), []);
  useFrame((s) => {
    const t = still ? 2 : s.clock.elapsedTime;
    routes.forEach((c, i) => {
      for (let k = 0; k < perRoute; k++) {
        const u = (t * (0.05 + (i % 4) * 0.01) + k / perRoute + i * 0.31) % 1;
        tmp.position.copy(c.getPoint(u));
        c.getTangent(u, tangent);
        tmp.lookAt(tmp.position.clone().add(tangent));
        tmp.rotateY(Math.PI / 2);
        tmp.updateMatrix();
        mesh.setMatrixAt(i * perRoute + k, tmp.matrix);
      }
    });
    mesh.instanceMatrix.needsUpdate = true;
  });
  return <primitive object={mesh} />;
}

function HubPillar(p: {
  id: HubId; name: string; pos: THREE.Vector3; index: number; active: boolean; secure: boolean; still: boolean;
  showLabel: boolean; onOver: () => void; onOut: () => void; onClick: () => void;
}) {
  const ring = useRef<THREE.Mesh>(null!);
  const hex = useRef<THREE.Mesh>(null!);
  useFrame((s) => {
    const t = p.still ? 0.4 : s.clock.elapsedTime;
    const k = (t * 0.55 + p.index * 0.21) % 1;
    ring.current.scale.setScalar(0.5 + k * 2.4);
    (ring.current.material as THREE.MeshBasicMaterial).opacity = (1 - k) * 0.7;
    if (hex.current) hex.current.rotation.z = t * 0.8;
  });
  const h = p.active ? 0.34 : 0.2;
  const over = (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); p.onOver(); document.body.style.cursor = "pointer"; };
  const out = () => { p.onOut(); document.body.style.cursor = ""; };
  return (
    <group position={p.pos}>
      <mesh position={[0, h / 2, 0]}>
        <cylinderGeometry args={[0.012, 0.012, h, 8]} />
        <meshBasicMaterial color={p.active ? "#ffffff" : "#00E5FF"} transparent opacity={0.85} />
      </mesh>
      <mesh position={[0, h, 0]}>
        <sphereGeometry args={[p.active ? 0.035 : 0.024, 16, 16]} />
        <meshBasicMaterial color={p.active ? "#ffffff" : "#9ff6ff"} />
      </mesh>
      <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.003, 0]}>
        <ringGeometry args={[0.03, 0.04, 32]} />
        <meshBasicMaterial color="#00E5FF" transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      {p.secure && (
        <mesh ref={hex} rotation={[-Math.PI / 2, 0, 0]} position={[0, h + 0.06, 0]}>
          <ringGeometry args={[0.06, 0.068, 6]} />
          <meshBasicMaterial color="#8B5CF6" transparent opacity={0.9} side={THREE.DoubleSide} />
        </mesh>
      )}
      {/* generous invisible hit target */}
      <mesh position={[0, h / 2, 0]} onPointerOver={over} onPointerOut={out} onClick={(e) => { e.stopPropagation(); p.onClick(); }}>
        <cylinderGeometry args={[0.09, 0.09, h + 0.15, 8]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      {p.showLabel && (
        <Html position={[0, h + 0.12, 0]} center zIndexRange={[30, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded-md border border-cyan/40 bg-ink/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-cyan">
            {p.name}
          </div>
        </Html>
      )}
    </group>
  );
}
