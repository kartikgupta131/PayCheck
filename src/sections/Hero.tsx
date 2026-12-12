import { lazy, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion, useScroll } from "framer-motion";
import { ArrowRight, Fingerprint, PackageCheck, ScanEye } from "lucide-react";
import { Lazy3D, Magnetic } from "../components/ui";
import GlobeFallback from "../components/GlobeFallback";

const GlobeCanvas = lazy(() => import("../three/GlobeCanvas"));
const EASE = [0.16, 1, 0.3, 1] as const;

const PANELS = [
  { icon: Fingerprint, title: "Voice check", text: "Original or cloned, during the call", pos: "left-[2%] top-[18%] lg:left-[-4%] lg:top-[22%]", depth: 28, tone: "text-cyan", dot: "bg-cyan" },
  { icon: PackageCheck, title: "Location change", text: "Held until you call back", pos: "right-[0%] top-[8%] lg:right-[4%] lg:top-[12%]", depth: 44, tone: "text-ok", dot: "bg-ok" },
  { icon: ScanEye, title: "Release code", text: "Never shared with a clone", pos: "right-[4%] bottom-[12%] lg:right-[0%] lg:bottom-[18%]", depth: 36, tone: "text-violet", dot: "bg-violet" },
];

export default function Hero({ onDemo }: { onDemo: () => void }) {
  const reduce = useReducedMotion() ?? false;
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 }), sy = useSpring(my, { stiffness: 60, damping: 18 });
  const { scrollY } = useScroll();
  const globeY = useTransform(scrollY, [0, 800], [0, 160]);
  const globeScale = useTransform(scrollY, [0, 800], [1, 0.86]);
  const copyY = useTransform(scrollY, [0, 600], [0, -80]);
  const copyO = useTransform(scrollY, [0, 500], [1, 0]);

  useEffect(() => {
    if (reduce) return;
    const f = (e: PointerEvent) => { mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5); };
    window.addEventListener("pointermove", f, { passive: true });
    return () => window.removeEventListener("pointermove", f);
  }, [reduce, mx, my]);

  return (
    <section id="top" className="relative isolate min-h-[100svh] overflow-hidden">
      {/* ambient light + moving grid */}
      <div aria-hidden className="bg-grid absolute inset-0 -z-10" />
      <div aria-hidden className="absolute -z-10 left-[55%] top-[45%] size-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,229,255,.16),transparent_60%)] blur-2xl" />
      <div aria-hidden className="absolute -z-10 left-[80%] top-[70%] size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,.14),transparent_60%)] blur-2xl" />

      <div className="container-x grid min-h-[100svh] grid-rows-[auto_1fr] items-center px-5 pt-28 pb-16 sm:px-8 lg:grid-cols-[1.02fr_1fr] lg:grid-rows-1 lg:gap-6 lg:pt-20">
        {/* copy */}
        <motion.div style={reduce ? undefined : { y: copyY, opacity: copyO }} className="relative z-10 max-w-[640px]">
          <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
            className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-cyan">
            <span className="relative flex size-1.5"><span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan opacity-70" /><span className="relative inline-flex size-1.5 rounded-full bg-cyan" /></span>
            PayCheck · check before you pay
          </motion.span>

          <h1 className="mt-7 font-display text-[clamp(42px,6.2vw,84px)] font-semibold leading-[0.95] tracking-[-0.045em]">
            {[["Check the voice", " "], ["before your", " "], ["cargo moves.", "hi"]].map(([w, k], i) => (
              <span key={w} className={`block overflow-hidden pb-[0.08em] ${i === 1 || i === 3 ? "" : ""}`}>
                <motion.span className={`inline-block ${k === "hi" ? "text-gradient" : ""}`}
                  initial={reduce ? false : { y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1.1, ease: EASE, delay: 0.4 + i * 0.09 }}>
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.85 }} className="lede mt-7">
            For transport and international trade companies. When a caller asks for cargo details or to change where a truck or container goes, PayCheck tells your team, during the call, if the voice is original or an AI clone.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 1 }} className="mt-9 flex flex-wrap gap-3">
            <Magnetic href="#paycheck">Try PayCheck <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" /></Magnetic>
            <Magnetic variant="ghost" onClick={onDemo}>Book a 30-day pilot</Magnetic>
          </motion.div>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }} className="mt-8 max-w-md text-xs leading-relaxed text-fg-2/80">
            PayCheck is our go-to-market concept for Neural Defend's NeuroCall, built by students at The Next Bet. Not an official Neural Defend product or website.
          </motion.p>
        </motion.div>

        {/* globe + floating panels */}
        <motion.div style={reduce ? undefined : { y: globeY, scale: globeScale }}
          className="pointer-events-none absolute inset-x-0 -bottom-[12%] top-[60%] -z-0 opacity-55 sm:top-[40%] sm:opacity-70 lg:relative lg:inset-auto lg:top-auto lg:h-[min(86vh,820px)] lg:opacity-100">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.8, ease: EASE, delay: 0.2 }} className="absolute inset-0 lg:-left-[22%] lg:-right-[8%]">
            <Lazy3D load={GlobeCanvas} props={{ variant: "hero" as const, still: reduce }} fallback={<GlobeFallback />} className="h-full w-full" />
          </motion.div>
          <div className="absolute inset-0 hidden sm:block">
            {PANELS.map((p, i) => (
              <Panel key={p.title} {...p} i={i} sx={sx} sy={sy} reduce={reduce} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-fg-2 md:flex">
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-white/10"><motion.span className="absolute inset-x-0 h-4 bg-cyan" animate={reduce ? {} : { y: [-16, 40] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} /></span>
      </motion.div>
    </section>
  );
}

function Panel({ icon: Icon, title, text, pos, depth, tone, dot, i, sx, sy, reduce }: (typeof PANELS)[number] & {
  i: number; sx: ReturnType<typeof useSpring>; sy: ReturnType<typeof useSpring>; reduce: boolean;
}) {
  const x = useTransform(sx, (v) => v * -depth);
  const y = useTransform(sy, (v) => v * -depth);
  return (
    <motion.div style={reduce ? undefined : { x, y }} className={`absolute ${pos}`}>
      <motion.div
        initial={{ opacity: 0, y: 30, rotateX: 25 }} animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 1.2, ease: EASE, delay: 1 + i * 0.18 }}
      >
        <motion.div animate={reduce ? {} : { y: [0, -10, 0] }} transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
          className="glass glow-border w-[230px] rounded-2xl p-4 [transform:perspective(900px)_rotateY(-8deg)]">
          <div className="flex items-center justify-between">
            <span className={`grid size-9 place-items-center rounded-xl bg-white/5 ${tone}`}><Icon size={18} /></span>
            <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-fg-2">
              <span className={`size-1.5 animate-pulse rounded-full ${dot}`} /> Live · demo
            </span>
          </div>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-fg">{title}</p>
          <p className="mt-1 text-[13px] text-fg-2">{text}</p>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/5">
            <motion.div className={`h-full rounded-full ${dot}`} initial={{ width: "8%" }} animate={reduce ? { width: "72%" } : { width: ["18%", "86%", "54%", "92%"] }}
              transition={{ duration: 7 + i * 1.3, repeat: Infinity, ease: "easeInOut" }} />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
