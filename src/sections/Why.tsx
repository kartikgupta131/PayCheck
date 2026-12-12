import { motion, useReducedMotion } from "framer-motion";
import { FEATURES, PROOF } from "../lib/data";
import { Reveal, SplitHeading, Tilt } from "../components/ui";

export default function Why() {
  return (
    <section id="why" className="section">
      <div className="container-x">
        <Reveal><p className="eyebrow">Why Neural Defend</p></Reveal>
        <SplitHeading text={"Security Beyond the {Traditional Voice Call.}"} className="h2 mt-5 max-w-4xl" />

        <Reveal delay={0.1}>
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/5 bg-white/5 sm:grid-cols-3">
            {PROOF.map((p) => (
              <div key={p.big} className="bg-ink-2 p-6">
                <p className="font-display text-4xl font-semibold tracking-tight text-gradient">{p.big}</p>
                <p className="mt-2 text-sm text-fg-2">{p.small}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-fg-2/80">Figures as published by Neural Defend and the Podonos benchmark, shared in the Neural Defend brief for The Next Bet.</p>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {FEATURES.map((f, i) => (
            <Reveal key={f.key} delay={(i % 2) * 0.1}>
              <Tilt className="h-full rounded-3xl" max={5}>
                <article className="glass flex h-full flex-col overflow-hidden rounded-3xl sm:flex-row">
                  <div className="relative h-44 shrink-0 border-b border-white/5 bg-ink-3/60 sm:h-auto sm:w-44 sm:border-b-0 sm:border-r">
                    <Visual k={f.key} />
                  </div>
                  <div className="p-6">
                    <span className={f.status === "live" ? "tag-live" : "tag-proposed"}>{f.status === "live" ? "Available in NeuroCall" : "Proposed for logistics"}</span>
                    <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">{f.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-fg-2">{f.text}</p>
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

function Visual({ k }: { k: string }) {
  const reduce = useReducedMotion();
  const loop = (d: number, delay = 0) => ({ duration: d, delay, repeat: reduce ? 0 : Infinity, ease: "easeInOut" as const });
  if (k === "detect") return (
    <div className="absolute inset-0 flex items-center justify-center gap-[3px] px-6" aria-hidden>
      {Array.from({ length: 16 }, (_, i) => (
        <motion.span key={i} className="w-1.5 rounded-full bg-cyan" style={{ height: 20 }}
          animate={reduce ? {} : { height: [12, 20 + ((i * 13) % 50), 12] }} transition={loop(1.2, i * 0.06)} />
      ))}
      <motion.span className="absolute inset-y-6 w-px bg-white shadow-[0_0_12px_#fff]" animate={reduce ? {} : { left: ["15%", "85%", "15%"] }} transition={loop(3)} />
    </div>
  );
  if (k === "speaker") return (
    <svg viewBox="0 0 120 120" className="absolute inset-0 m-auto size-28" aria-hidden>
      {[14, 24, 34, 44].map((r, i) => (
        <motion.circle key={r} cx="60" cy="60" r={r} fill="none" stroke="#8B5CF6" strokeWidth="1.5" strokeDasharray={`${r * 1.2} ${r * 0.5}`}
          animate={reduce ? {} : { rotate: i % 2 ? -360 : 360 }} style={{ transformOrigin: "60px 60px" }} transition={{ duration: 10 + i * 4, repeat: Infinity, ease: "linear" }} />
      ))}
      <circle cx="60" cy="60" r="5" fill="#8B5CF6" />
    </svg>
  );
  if (k === "risk") return (
    <svg viewBox="0 0 120 80" className="absolute inset-0 m-auto w-32" aria-hidden>
      <path d="M15 70 A45 45 0 0 1 105 70" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="8" strokeLinecap="round" />
      <path d="M15 70 A45 45 0 0 1 105 70" fill="none" stroke="url(#rg)" strokeWidth="8" strokeLinecap="round" />
      <defs><linearGradient id="rg"><stop offset="0" stopColor="#00E5A8" /><stop offset=".6" stopColor="#FFB020" /><stop offset="1" stopColor="#FF4D6D" /></linearGradient></defs>
      <motion.line x1="60" y1="70" x2="60" y2="32" stroke="#F5F7FA" strokeWidth="2.5" strokeLinecap="round" style={{ transformOrigin: "60px 70px" }}
        animate={reduce ? { rotate: 40 } : { rotate: [-60, 55, 20, 65, -60] }} transition={loop(6)} />
      <circle cx="60" cy="70" r="5" fill="#F5F7FA" />
    </svg>
  );
  return (
    <svg viewBox="0 0 140 100" className="absolute inset-0 m-auto w-36" aria-hidden>
      <path d="M20 50 H60 M80 50 H120" stroke="rgba(255,255,255,.15)" strokeWidth="2" />
      {[20, 70, 120].map((x, i) => <circle key={x} cx={x} cy="50" r="9" fill="#0A1019" stroke={i === 2 ? "#00E5A8" : "#00E5FF"} strokeWidth="1.8" />)}
      <motion.circle r="4" cy="50" fill="#00E5FF" animate={reduce ? { cx: 70 } : { cx: [20, 70, 70, 120] }} transition={{ duration: 3, times: [0, 0.4, 0.65, 1], repeat: Infinity, ease: "easeInOut" }} />
      <text x="70" y="80" textAnchor="middle" fill="#929BAA" fontSize="8" fontFamily="JetBrains Mono">CALLBACK</text>
      <path d="M115 50 l4 4 l7 -8" stroke="#00E5A8" strokeWidth="2" fill="none" />
    </svg>
  );
}
