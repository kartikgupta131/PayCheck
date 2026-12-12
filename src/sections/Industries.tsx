import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { INDUSTRIES } from "../lib/data";
import { Reveal, SplitHeading, Tilt } from "../components/ui";

type Key = (typeof INDUSTRIES)[number]["key"];

export default function Industries({ onExplore }: { onExplore: (k: Key) => void }) {
  return (
    <section id="industries" className="section">
      <div className="container-x">
        <Reveal><p className="eyebrow">Industries we protect</p></Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SplitHeading text={"Built for every link in {the chain.}"} className="h2 mt-5 max-w-3xl" />
          <Reveal delay={0.1}><p className="max-w-sm text-[15px] text-fg-2">Our proposal: start with freight brokers, forwarders and digital freight platforms, where most instructions arrive by phone from third parties.</p></Reveal>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind.key} delay={(i % 3) * 0.1}>
              <Tilt className="group h-full rounded-3xl" max={7}>
                <article className="relative flex h-[380px] flex-col justify-end overflow-hidden rounded-3xl border border-white/8 bg-ink-2">
                  <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.06]">
                    <Scene k={ind.key} hue={ind.hue} />
                  </div>
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-transparent" />
                  <div className="relative p-6 [transform:translateZ(40px)]">
                    <span className={ind.priority === "First focus" ? "tag-live" : "tag-proposed"}>{ind.priority}</span>
                    <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">{ind.title}</h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-fg-2">{ind.text}</p>
                    <button type="button" onClick={() => onExplore(ind.key)}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-cyan after:absolute after:inset-0 after:content-['']">
                      Explore industry <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </article>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Isometric line-art scenes, one per industry (original SVG). */
function Scene({ k, hue }: { k: Key; hue: string }) {
  const reduce = useReducedMotion();
  const stroke = { stroke: hue, strokeWidth: 1.2, fill: "none", strokeLinejoin: "round" as const };
  const glow = { filter: `drop-shadow(0 0 6px ${hue}88)` };
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden style={{ background: `radial-gradient(circle at 60% 35%, ${hue}26, transparent 60%)` }}>
      <g opacity=".25">{Array.from({ length: 14 }, (_, i) => <line key={i} x1={-100 + i * 40} y1="300" x2={100 + i * 40} y2="180" stroke={hue} strokeWidth=".5" />)}</g>
      <g style={glow}>
        {k === "brokerage" && (<>
          {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (
            <motion.rect key={`${r}${c}`} x={120 + c * 44} y={40 + r * 38} width="36" height="28" rx="4" {...stroke}
              animate={reduce ? {} : { opacity: [0.3, 1, 0.3] }} transition={{ duration: 3, delay: (r * 4 + c) * 0.2, repeat: Infinity }} />
          )))}
          <motion.path d="M80 190 Q 200 120 320 190" {...stroke} strokeDasharray="4 6" animate={reduce ? {} : { strokeDashoffset: [0, -40] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} />
          <circle cx="80" cy="190" r="6" fill={hue} /><circle cx="320" cy="190" r="6" fill={hue} />
        </>)}
        {k === "forwarding" && (<>
          <path d="M80 150 L200 90 L320 150 L200 210 Z" {...stroke} />
          <path d="M200 30 C 260 40, 300 70, 320 110" {...stroke} strokeDasharray="3 5" />
          <motion.g animate={reduce ? {} : { x: [-30, 40, -30], y: [10, -14, 10] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
            <path d="M190 60 l40 -6 l10 6 l-40 6z M205 59 l-6 -12 l6 0 l12 11 M212 63 l-4 10 l6 0 l10 -11" {...stroke} />
          </motion.g>
          {[0, 1, 2].map((i) => <rect key={i} x={150 + i * 34} y={130 + i * 8} width="28" height="18" {...stroke} />)}
        </>)}
        {k === "trucking" && (<>
          <path d="M0 230 L400 130" {...stroke} opacity=".5" /><path d="M0 270 L400 170" {...stroke} opacity=".5" />
          <motion.g animate={reduce ? {} : { x: [-60, 60] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", repeatType: "mirror" }}>
            <path d="M150 190 l90 -22 l0 -40 l-90 22z" {...stroke} />
            <path d="M240 168 l32 -8 l10 -20 l0 -14 l-42 10z" {...stroke} />
            <circle cx="172" cy="190" r="9" {...stroke} /><circle cx="258" cy="168" r="9" {...stroke} />
          </motion.g>
        </>)}
        {k === "digital" && (<>
          <rect x="130" y="50" width="140" height="190" rx="18" {...stroke} />
          {[0, 1, 2, 3].map((i) => (
            <motion.rect key={i} x="148" y={80 + i * 36} width="104" height="24" rx="6" {...stroke}
              animate={reduce ? {} : { opacity: [0.2, 1, 0.2], x: [148, 152, 148] }} transition={{ duration: 2.4, delay: i * 0.35, repeat: Infinity }} />
          ))}
          <motion.circle cx="300" cy="80" r="16" {...stroke} animate={reduce ? {} : { r: [12, 22, 12], opacity: [1, 0.3, 1] }} transition={{ duration: 2.4, repeat: Infinity }} />
        </>)}
        {k === "maritime" && (<>
          <motion.g animate={reduce ? {} : { y: [0, -6, 0], rotate: [0, 1, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
            <path d="M70 180 L330 180 L300 220 L100 220 Z" {...stroke} />
            {[0, 1, 2, 3, 4].map((c) => [0, 1].map((r) => <rect key={`${c}${r}`} x={110 + c * 36} y={148 - r * 22} width="32" height="20" {...stroke} />))}
          </motion.g>
          {[0, 1, 2].map((i) => (
            <motion.path key={i} d={`M40 ${238 + i * 14} q 30 -8 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0`} {...stroke} opacity=".5"
              animate={reduce ? {} : { x: [0, -60] }} transition={{ duration: 4 + i, repeat: Infinity, ease: "linear" }} />
          ))}
        </>)}
        {k === "courier" && (<>
          {[[150, 140], [210, 110], [270, 140], [210, 170]].map(([x, y], i) => (
            <motion.g key={i} animate={reduce ? {} : { y: [0, -10, 0] }} transition={{ duration: 3, delay: i * 0.4, repeat: Infinity, ease: "easeInOut" }}>
              <path d={`M${x} ${y} l30 -15 l30 15 l-30 15z M${x} ${y} l0 34 l30 15 l0 -34 M${x + 60} ${y} l0 34 l-30 15`} {...stroke} />
            </motion.g>
          ))}
          <motion.circle cx="210" cy="150" r="110" {...stroke} strokeDasharray="2 8" animate={reduce ? {} : { rotate: 360 }} style={{ transformOrigin: "210px 150px" }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }} />
        </>)}
      </g>
    </svg>
  );
}
