import { lazy, useEffect, useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { Activity, MapPin } from "lucide-react";
import { HUBS, MONITOR, ROUTES, type HubId } from "../lib/data";
import { Lazy3D, Reveal, SplitHeading } from "../components/ui";
import GlobeFallback from "../components/GlobeFallback";

const MapCanvas = lazy(() => import("../three/MapCanvas"));

export default function GlobalMap() {
  const reduce = useReducedMotion() ?? false;
  const [selected, setSelected] = useState<HubId | null>("mum");
  const [vals, setVals] = useState<number[]>(MONITOR.map((m) => m.base));
  const [log, setLog] = useState<{ id: number; text: string }[]>([]);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      setVals((v) => v.map((x, i) => (i === 1 || i === 2 ? x + Math.floor(Math.random() * MONITOR[i].drift * 2) : x)));
    }, 900);
    return () => clearInterval(id);
  }, [reduce]);

  const onFlag = (r: number) => {
    const [a, b] = ROUTES[r];
    const name = (id: HubId) => HUBS.find((h) => h.id === id)!.name.split(" · ")[0];
    setVals((v) => v.map((x, i) => (i === 3 ? x + 1 : x)));
    setLog((l) => [{ id: Date.now() + Math.random(), text: `${name(a)} → ${name(b)} · change held for callback` }, ...l].slice(0, 3));
  };

  const hub = HUBS.find((h) => h.id === selected);
  const routes = selected ? ROUTES.filter(([a, b]) => a === selected || b === selected).length : 0;

  return (
    <section className="section overflow-hidden px-0" aria-labelledby="map-h">
      <div className="container-x px-5 sm:px-8">
        <Reveal><p className="eyebrow">Global network</p></Reveal>
        <SplitHeading text={"Every Shipment Has a Story.\n{Every Connection Needs Trust.}"} className="h2 mt-5 max-w-5xl" />
      </div>
      <div className="relative mt-10 lg:mt-4">
        <div className="relative mx-auto grid max-w-[1400px] lg:grid-cols-[1fr_360px] lg:items-center lg:gap-4 lg:px-8">
          <Lazy3D load={MapCanvas} props={{ still: reduce, selected, onSelect: setSelected, onFlag }}
            fallback={<GlobeFallback />} className="h-[56vh] min-h-[360px] w-full lg:h-[76vh]" />
          <Reveal className="relative z-10 mx-5 -mt-10 sm:mx-8 lg:m-0">
            <aside className="glass glow-border rounded-3xl p-6" aria-label="Global network monitor">
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan"><Activity size={14} /> Global network monitor</p>
              </div>
              <span className="tag-demo mt-3 inline-block">Illustrative demo data</span>
              <dl className="mt-5 grid grid-cols-2 gap-3">
                {MONITOR.map((m, i) => (
                  <div key={m.label} className="rounded-2xl border border-white/5 bg-white/[.02] p-3">
                    <dt className="text-[11.5px] leading-snug text-fg-2">{m.label}</dt>
                    <dd className={`mt-1 font-display text-2xl font-semibold tabular-nums ${i === 3 ? "text-warn" : "text-fg"}`}>
                      <motion.span key={vals[i]} initial={{ opacity: 0.4, y: -4 }} animate={{ opacity: 1, y: 0 }}>{vals[i].toLocaleString("en-US")}</motion.span>
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 rounded-2xl border border-white/5 bg-white/[.02] p-4">
                <p className="flex items-center gap-2 text-sm text-fg"><MapPin size={14} className="text-cyan" /> {hub ? hub.name : "Select a hub on the map"}</p>
                {hub && <p className="mt-1 text-xs text-fg-2">{routes} connected routes · {hub.lat.toFixed(1)}°, {hub.lon.toFixed(1)}°</p>}
                <p className="mt-2 text-xs text-fg-2/80">Hover or tap a pillar on the map to select a hub.</p>
              </div>
              <div className="mt-4 min-h-[86px]">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-2">Event log</p>
                <ul className="mt-2 space-y-1.5">
                  <AnimatePresence initial={false}>
                    {(log.length ? log : [{ id: 0, text: "Monitoring routes…" }]).map((l) => (
                      <motion.li key={l.id} layout initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                        className="truncate text-xs text-fg-2"><span className="mr-1.5 inline-block size-1.5 rounded-full bg-warn align-middle" />{l.text}</motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
