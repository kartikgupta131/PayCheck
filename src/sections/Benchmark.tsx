import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Server } from "lucide-react";
import { BENCH, BENCH_FACTS, DEPLOY, LINKS, SDKS } from "../lib/data";
import { Reveal, SplitHeading } from "../components/ui";

const MODES = {
  all: { label: "All mistakes", note: "per 1,000 voice clips", get: (r: (typeof BENCH)[number]) => (100 - r.acc) * 10 },
  fpr: { label: "False alarms", note: "real dispatchers wrongly flagged, per 1,000 real calls", get: (r: (typeof BENCH)[number]) => r.fpr * 10 },
  fnr: { label: "Missed clones", note: "fake voices let through, per 1,000 fake calls", get: (r: (typeof BENCH)[number]) => r.fnr * 10 },
} as const;
type Mode = keyof typeof MODES;

export default function Benchmark() {
  const [mode, setMode] = useState<Mode>("all");
  const m = MODES[mode];
  const max = Math.max(...BENCH.map(m.get));

  return (
    <section id="benchmark" className="section pt-0 md:pt-0">
      <div className="container-x">
        <Reveal><p className="eyebrow">Independent proof</p></Reveal>
        <SplitHeading text={"The detector that {almost never misses.}"} className="h2 mt-5 max-w-4xl" />
        <Reveal delay={0.1}>
          <p className="lede mt-6">Podonos tested 28 audio-deepfake detectors on the same 4,524 clips. Neural Defend's two models tied for first. For a dispatch desk, two numbers matter: how often a real caller is wrongly flagged, and how often a clone gets through.</p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div className="glass glow-border rounded-[28px] p-6 sm:p-8">
              <div role="tablist" aria-label="Benchmark measure" className="inline-flex flex-wrap rounded-full border border-white/10 bg-white/[.03] p-1">
                {(Object.keys(MODES) as Mode[]).map((k) => (
                  <button key={k} role="tab" type="button" aria-selected={mode === k} onClick={() => setMode(k)}
                    className={`relative rounded-full px-4 py-2 text-sm transition-colors ${mode === k ? "text-ink" : "text-fg-2 hover:text-fg"}`}>
                    {mode === k && <motion.span layoutId="benchpill" className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                    <span className="relative">{MODES[k].label}</span>
                  </button>
                ))}
              </div>
              <p className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-fg-2">{m.note} · lower is better</p>
              <ul className="mt-5 space-y-3.5">
                {BENCH.map((r, i) => {
                  const v = m.get(r);
                  return (
                    <li key={r.name} className="grid grid-cols-[minmax(0,7.5rem)_1fr_2.75rem] items-center gap-3 text-sm sm:grid-cols-[13rem_1fr_4rem]">
                      <span className={`truncate ${"us" in r ? "font-semibold text-fg" : "text-fg-2"}`}>{r.name}</span>
                      <span className="h-2.5 overflow-hidden rounded-full bg-white/5">
                        <motion.span
                          className={`block h-full rounded-full ${"us" in r ? "bg-gradient-to-r from-cyan to-ok shadow-[0_0_12px_#00E5FF]" : v / max > 0.5 ? "bg-danger/80" : "bg-fg-2/50"}`}
                          initial={{ width: 0 }} whileInView={{ width: `${Math.max(v / max * 100, v > 0 ? 1.2 : 0)}%` }}
                          viewport={{ once: false }} transition={{ duration: 1.1, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </span>
                      <span className={`text-right font-display tabular-nums ${"us" in r ? "text-cyan" : "text-fg"}`}>{v < 1 ? v.toFixed(1) : Math.round(v)}</span>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-6 text-xs leading-relaxed text-fg-2/80">
                Selected commercial systems from the Podonos leaderboard. Neural Defend shown is Arcas 290M; its smaller Arcas 90M scored the same. * Scored on part of the set: Hiya 4,420 files, Reality Defender 3,745.
                The test used English benchmark clips, not live phone audio; results on real calls may differ.
              </p>
              <a href={LINKS.podonos} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-fg-2 hover:text-cyan">
                Source: Podonos benchmark <ExternalLink size={11} />
              </a>
            </div>
          </Reveal>

          <div className="grid gap-4">
            {BENCH_FACTS.map((f, i) => (
              <Reveal key={f.small} delay={0.1 + i * 0.08}>
                <div className="glass rounded-2xl p-5">
                  <p className="font-display text-3xl font-semibold tracking-tight text-gradient">{f.big}</p>
                  <p className="mt-1 text-sm text-fg-2">{f.small}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.35}>
              <div className="glass rounded-2xl p-5">
                <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan"><Server size={14} /> Fits your stack</p>
                <p className="mt-3 text-xs text-fg-2">Deploy</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">{DEPLOY.map((d) => <span key={d} className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-fg">{d}</span>)}</div>
                <p className="mt-3 text-xs text-fg-2">Connect with</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">{SDKS.map((d) => <span key={d} className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-fg-2">{d}</span>)}</div>
                <a href={LINKS.neuralDefend} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-fg-2 hover:text-cyan">
                  Per the NeuroCall product page <ExternalLink size={11} />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
