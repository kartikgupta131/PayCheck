import { motion, useReducedMotion } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import { PROBLEMS } from "../lib/data";
import { Reveal, SplitHeading, Tilt } from "../components/ui";

export default function Problem() {
  return (
    <section className="section" aria-labelledby="problem-h">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="container-x">
        <Reveal><p className="eyebrow">The invisible threat</p></Reveal>
        <SplitHeading text={"One Fake Voice Can {Redirect} an Entire Shipment."} className="h2 mt-5 max-w-4xl" />
        <Reveal delay={0.1}>
          <p className="lede mt-6">Logistics runs on phone calls between people who rarely meet: brokers, carriers, dispatchers, drivers, warehouses. If the voice sounds right, the instruction gets followed.</p>
        </Reveal>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {PROBLEMS.map((p, i) => (
            <Reveal key={p.key} delay={i * 0.12}>
              <Tilt className="group h-full rounded-3xl">
                <article className="glass h-full overflow-hidden rounded-3xl">
                  <div className="relative h-56 border-b border-white/5 bg-gradient-to-b from-ink-3 to-ink-2">
                    {p.key === "clone" && <CloneVisual />}
                    {p.key === "route" && <RouteVisual />}
                    {p.key === "cargo" && <CargoVisual />}
                  </div>
                  <div className="p-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">{p.kicker}</p>
                    <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">{p.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-fg-2">{p.text}</p>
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

/* --- Card 1: human waveform turning into a synthetic, stepped one --- */
function CloneVisual() {
  const reduce = useReducedMotion();
  const N = 36;
  return (
    <div className="absolute inset-0 flex items-center px-6" aria-hidden>
      <div className="flex h-24 w-full items-center gap-[3px]">
        {Array.from({ length: N }, (_, i) => {
          const synthetic = i >= N / 2;
          const base = synthetic ? 0.25 + ((i * 7) % 5) / 6 : 0.3 + 0.55 * Math.abs(Math.sin(i * 0.55));
          return (
            <motion.span key={i}
              className={`flex-1 rounded-full ${synthetic ? "rounded-[2px] bg-danger" : "bg-cyan"}`}
              style={{ height: `${base * 100}%`, opacity: synthetic ? 0.9 : 0.85 }}
              animate={reduce ? {} : synthetic
                ? { height: [`${base * 100}%`, `${(1 - base * 0.6) * 100}%`, `${base * 100}%`] }
                : { height: [`${base * 100}%`, `${(base * 0.55) * 100}%`, `${base * 100}%`] }}
              transition={{ duration: synthetic ? 0.5 : 1.4, repeat: Infinity, delay: i * 0.04, ease: synthetic ? "linear" : "easeInOut" }}
            />
          );
        })}
      </div>
      <motion.div className="absolute inset-y-6 w-px bg-white/70 shadow-[0_0_20px_#fff]" initial={{ left: "10%" }}
        animate={reduce ? {} : { left: ["10%", "90%", "10%"] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />
      <span className="absolute left-6 top-5 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">Human</span>
      <span className="absolute right-6 top-5 font-mono text-[10px] uppercase tracking-[0.16em] text-danger">Synthetic</span>
    </div>
  );
}

/* --- Card 2: a truck route redirected on a map --- */
function RouteVisual() {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 320 200" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="rgba(255,255,255,.08)" /></pattern>
      </defs>
      <rect width="320" height="200" fill="url(#dots)" />
      <path d="M30 160 C 90 150, 120 90, 170 90 S 260 60, 290 40" fill="none" stroke="rgba(0,229,255,.25)" strokeWidth="2" strokeDasharray="4 6" />
      <motion.path d="M30 160 C 90 150, 120 90, 170 90" fill="none" stroke="#00E5FF" strokeWidth="2.5" strokeLinecap="round"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: false }}
        transition={{ duration: 1.6, ease: "easeInOut", repeat: reduce ? 0 : Infinity, repeatDelay: 2.6 }} />
      <motion.path d="M170 90 C 200 92, 220 130, 250 160" fill="none" stroke="#FF4D6D" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="5 5"
        initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: false }}
        transition={{ duration: 1.2, delay: 1.6, ease: "easeInOut", repeat: reduce ? 0 : Infinity, repeatDelay: 3 }} />
      <circle cx="30" cy="160" r="5" fill="#00E5FF" />
      <g transform="translate(290 40)"><circle r="6" fill="none" stroke="#00E5A8" strokeWidth="2" /><text x="-30" y="-12" fill="#00E5A8" fontSize="9" fontFamily="JetBrains Mono">REAL YARD</text></g>
      <g transform="translate(250 160)">
        <motion.circle r="14" fill="none" stroke="#FF4D6D" animate={reduce ? {} : { r: [8, 22], opacity: [0.9, 0] }} transition={{ duration: 1.4, repeat: Infinity }} />
        <circle r="6" fill="#FF4D6D" />
        <text x="-44" y="24" fill="#FF4D6D" fontSize="9" fontFamily="JetBrains Mono">“NEW ADDRESS”</text>
      </g>
    </svg>
  );
}

/* --- Card 3: a container flagged red --- */
function CargoVisual() {
  const reduce = useReducedMotion();
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden>
      <motion.svg viewBox="0 0 200 140" className="w-[70%]" animate={reduce ? {} : { y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
        <polygon points="20,60 120,30 180,55 80,88" fill="#13202f" stroke="rgba(255,77,109,.6)" />
        <polygon points="20,60 80,88 80,128 20,100" fill="#0e1824" stroke="rgba(255,77,109,.6)" />
        <polygon points="80,88 180,55 180,95 80,128" fill="#111d2b" stroke="rgba(255,77,109,.6)" />
        {Array.from({ length: 8 }, (_, i) => <line key={i} x1={90 + i * 11} y1={88 - i * 3.6 + 2} x2={90 + i * 11} y2={124 - i * 3.6} stroke="rgba(255,255,255,.08)" />)}
        <motion.polygon points="20,60 120,30 180,55 180,95 80,128 20,100" fill="none" stroke="#FF4D6D" strokeWidth="2"
          animate={reduce ? {} : { opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.6, repeat: Infinity }} />
      </motion.svg>
      <motion.div className="absolute right-5 top-5 flex items-center gap-1.5 rounded-full border border-danger/40 bg-danger/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-danger"
        animate={reduce ? {} : { opacity: [1, 0.5, 1] }} transition={{ duration: 1.2, repeat: Infinity }}>
        <AlertTriangle size={11} /> Unverified release
      </motion.div>
    </div>
  );
}
