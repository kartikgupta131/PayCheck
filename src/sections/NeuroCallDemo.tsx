import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { CheckCircle2, Loader2, PhoneIncoming, Play, RotateCcw, ShieldAlert, ShieldCheck } from "lucide-react";
import { SIM_SCENARIOS, SIM_STAGES } from "../lib/data";
import { Magnetic, Reveal, SplitHeading } from "../components/ui";

type Scenario = keyof typeof SIM_SCENARIOS;
type Phase = "idle" | "running" | "done";

export default function NeuroCallDemo() {
  const [scenario, setScenario] = useState<Scenario>("clone");
  const [phase, setPhase] = useState<Phase>("idle");
  const [stage, setStage] = useState(-1);
  const [risk, setRisk] = useState(0);
  const timers = useRef<number[]>([]);
  const reduce = useReducedMotion();
  const sc = SIM_SCENARIOS[scenario];

  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => clear, []);

  const run = () => {
    clear();
    setPhase("running"); setStage(0); setRisk(0);
    const step = reduce ? 250 : 1050;
    SIM_STAGES.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => {
        setStage(i);
        if (i === 2) setRisk(Math.round(sc.risk * 0.6));
        if (i === 3) setRisk(sc.risk);
      }, i * step));
    });
    timers.current.push(window.setTimeout(() => { setStage(SIM_STAGES.length); setPhase("done"); }, SIM_STAGES.length * step));
  };
  const pick = (s: Scenario) => { clear(); setScenario(s); setPhase("idle"); setStage(-1); setRisk(0); };

  const suspicious = scenario === "clone";
  const status = phase === "idle" ? "Waiting for call" : phase === "running" ? "Analysing…" : suspicious ? "Potential impersonation" : "Identity checks passed";

  return (
    <section id="neurocall" className="section overflow-hidden" aria-labelledby="nc-h">
      <div aria-hidden className="absolute left-1/2 top-1/3 -z-10 size-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,.18),transparent_60%)] blur-2xl" />
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <Reveal><p className="eyebrow">Introducing NeuroCall</p></Reveal>
          <SplitHeading text={"Meet {NeuroCall.}"} className="h2 mt-5" />
          <Reveal delay={0.1}>
            <p className="lede mt-6">An intelligent voice security layer for modern logistics. It listens to a copy of the call audio and gives your team a signal while the call is still happening, before a load moves.</p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-2">Choose the caller</p>
              <div role="radiogroup" aria-label="Caller" className="mt-3 inline-flex rounded-full border border-white/10 bg-white/[.03] p-1">
                {([["genuine", "Real dispatcher"], ["clone", "Cloned voice"]] as const).map(([k, label]) => (
                  <button key={k} type="button" role="radio" aria-checked={scenario === k} onClick={() => pick(k)}
                    className={`relative rounded-full px-4 py-2 text-sm transition-colors ${scenario === k ? "text-ink" : "text-fg-2 hover:text-fg"}`}>
                    {scenario === k && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                    <span className="relative">{label}</span>
                  </button>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Magnetic onClick={run} disabled={phase === "running"} aria-live="polite">
                  {phase === "done" ? <><RotateCcw size={16} /> Run again</> : <><Play size={16} /> Simulate Secure Call</>}
                </Magnetic>
              </div>
              <p className="mt-6 max-w-md text-xs leading-relaxed text-fg-2/80">
                Product demonstration with simulated data. This is not a live deepfake detection engine and no audio is processed. NeuroCall gives a signal; the business decides.
              </p>
            </div>
          </Reveal>
        </div>

        {/* holographic console */}
        <Reveal delay={0.1}>
          <div className="relative [perspective:1400px]">
            <motion.div initial={{ rotateY: -14, rotateX: 6 }} whileInView={{ rotateY: -6, rotateX: 2 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
              className="glass glow-border relative rounded-[28px] p-5 sm:p-7">
              <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[28px] bg-[linear-gradient(transparent_50%,rgba(0,229,255,.025)_50%)] bg-[length:100%_4px]" />
              {/* header */}
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">
                  <PhoneIncoming size={14} /> Incoming call
                </span>
                <span className="tag-demo">Simulated</span>
              </div>
              <div className="mt-5 grid gap-1">
                <p className="text-sm text-fg-2">Caller</p>
                <p className="font-display text-xl font-semibold tracking-tight">{sc.caller}</p>
                <p className="text-sm text-fg-2">Request: <span className="text-fg">{sc.request}</span></p>
              </div>

              <Waveform active={phase === "running"} synthetic={suspicious && stage >= 2} />

              <div className="mt-2 grid grid-cols-2 gap-3 text-sm">
                <Field label="Call status" value={status} tone={phase === "done" ? (suspicious ? "danger" : "ok") : "cyan"} />
                <Field label="Voice authenticity" value={stage < 2 ? (phase === "idle" ? "—" : "Under analysis") : suspicious ? "Synthetic risk high" : "No synthetic signals"} tone={stage >= 2 ? (suspicious ? "danger" : "ok") : "muted"} />
                <Field label="Identity verification" value={stage < 3 ? (phase === "idle" ? "—" : "Pending") : suspicious ? "Does not match" : "Matched"} tone={stage >= 3 ? (suspicious ? "danger" : "ok") : "muted"} />
                <div className="rounded-xl border border-white/5 bg-white/[.02] p-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-2">Risk score</p>
                  <div className="mt-2 flex items-end gap-2">
                    <span className={`font-display text-2xl font-semibold ${risk > 60 ? "text-danger" : risk > 0 ? "text-ok" : "text-fg-2"}`}>{risk}</span>
                    <span className="mb-1 text-xs text-fg-2">/ 100</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/5">
                    <motion.div className={`h-full rounded-full ${risk > 60 ? "bg-danger" : "bg-ok"}`} animate={{ width: `${risk}%` }} transition={{ duration: 0.8 }} />
                  </div>
                </div>
              </div>

              {/* stages */}
              <ol className="mt-5 grid gap-2">
                {SIM_STAGES.map((s, i) => {
                  const state = stage > i || phase === "done" ? "done" : stage === i ? "now" : "wait";
                  return (
                    <li key={s} className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors ${state === "now" ? "bg-cyan/10 text-fg" : state === "done" ? "text-fg" : "text-fg-2/60"}`}>
                      <span className="grid size-5 place-items-center">
                        {state === "done" ? <CheckCircle2 size={16} className="text-ok" /> : state === "now" ? <Loader2 size={16} className="animate-spin text-cyan" /> : <span className="size-1.5 rounded-full bg-white/20" />}
                      </span>
                      <span className="font-mono text-[10px] text-fg-2">0{i + 1}</span> {s}
                    </li>
                  );
                })}
              </ol>

              {/* outcome */}
              <AnimatePresence mode="wait">
                {phase === "done" && (
                  <motion.div key={scenario} initial={{ opacity: 0, y: 14, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className={`mt-5 flex gap-3 rounded-2xl border p-4 ${suspicious ? "border-danger/40 bg-danger/10" : "border-ok/40 bg-ok/10"}`} role="status">
                    {suspicious ? <ShieldAlert className="mt-0.5 shrink-0 text-danger" /> : <ShieldCheck className="mt-0.5 shrink-0 text-ok" />}
                    <div>
                      <p className={`font-mono text-[11px] uppercase tracking-[0.18em] ${suspicious ? "text-danger" : "text-ok"}`}>{suspicious ? "Suspicious" : "Verified"}</p>
                      <p className="mt-1 text-[15px] text-fg">
                        {suspicious
                          ? "Potential impersonation indicators detected. Pause the requested change and verify through an independent trusted channel."
                          : "Identity checks passed. Continue with the required operational authorisation."}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, value, tone }: { label: string; value: string; tone: "ok" | "danger" | "cyan" | "muted" }) {
  const c = { ok: "text-ok", danger: "text-danger", cyan: "text-cyan", muted: "text-fg-2" }[tone];
  return (
    <div className="rounded-xl border border-white/5 bg-white/[.02] p-3">
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-2">{label}</p>
      <AnimatePresence mode="wait">
        <motion.p key={value} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className={`mt-2 font-medium ${c}`}>{value}</motion.p>
      </AnimatePresence>
    </div>
  );
}

/** Canvas waveform: smooth when idle/human, jagged and red when synthetic. */
function Waveform({ active, synthetic }: { active: boolean; synthetic: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const state = useRef({ active, synthetic, amp: 0.15, mix: 0 });
  state.current.active = active; state.current.synthetic = synthetic;
  useEffect(() => {
    const c = ref.current!; const ctx = c.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, t = 0;
    const draw = () => {
      const dpr = Math.min(devicePixelRatio, 2); const w = c.clientWidth, h = c.clientHeight;
      if (c.width !== w * dpr) { c.width = w * dpr; c.height = h * dpr; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
      const s = state.current;
      s.amp += ((s.active ? 1 : 0.18) - s.amp) * 0.06;
      s.mix += ((s.synthetic ? 1 : 0) - s.mix) * 0.05;
      t += reduce ? 0 : 0.035;
      const bars = Math.floor(w / 5);
      for (let i = 0; i < bars; i++) {
        const x = i * 5 + 1;
        const env = Math.sin((i / bars) * Math.PI);
        const human = (Math.sin(i * 0.23 + t * 2) * 0.5 + Math.sin(i * 0.07 - t) * 0.5) * 0.5 + 0.5;
        const synth = Math.round((Math.sin(i * 0.9 + t * 6) * 0.5 + 0.5) * 4) / 4;
        const v = (human * (1 - s.mix) + synth * s.mix) * env * s.amp;
        const bh = Math.max(2, v * h * 0.9);
        ctx.fillStyle = s.mix > 0.5 ? `rgba(255,77,109,${0.5 + v * 0.5})` : `rgba(0,229,255,${0.45 + v * 0.55})`;
        ctx.fillRect(x, (h - bh) / 2, 3, bh);
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} className="mt-5 h-20 w-full" aria-hidden />;
}
