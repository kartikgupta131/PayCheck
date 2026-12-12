import * as THREE from "three";
import { HUBS, ROUTES, type HubId } from "../lib/data";

export const DEG = Math.PI / 180;

/** Latitude/longitude → point on a sphere of radius r (Y up). */
export function latLon(lat: number, lon: number, r = 1): THREE.Vector3 {
  const phi = (90 - lat) * DEG;
  const theta = (lon + 180) * DEG;
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  );
}

const hubById = new Map(HUBS.map((h) => [h.id, h]));
export const hub = (id: HubId) => hubById.get(id)!;

/** Great-circle arc between two hubs, lifted off the surface. */
export function arcPoints(a: HubId, b: HubId, r: number, segments = 64): THREE.Vector3[] {
  const A = latLon(hub(a).lat, hub(a).lon, 1);
  const B = latLon(hub(b).lat, hub(b).lon, 1);
  const angle = A.angleTo(B);
  const lift = 0.06 + angle * 0.16;
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = new THREE.Vector3().copy(A).lerp(B, t).normalize();
    // slerp correction for long arcs
    if (angle > 0.01) {
      const s = Math.sin(angle);
      p.copy(A).multiplyScalar(Math.sin((1 - t) * angle) / s).add(B.clone().multiplyScalar(Math.sin(t * angle) / s));
    }
    p.multiplyScalar(r * (1 + lift * Math.sin(Math.PI * t)));
    pts.push(p);
  }
  return pts;
}

export const ROUTE_LIST = ROUTES;

/** Cheap deterministic random for stable layouts. */
export function seeded(seed: number) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
