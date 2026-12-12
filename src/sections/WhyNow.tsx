import { AlertTriangle, ExternalLink } from "lucide-react";
import { Counter, Reveal, SplitHeading } from "../components/ui";

const NUMBERS = [
  { value: 725, prefix: "$", suffix: "M", label: "cargo stolen in the US & Canada in 2025", delta: "↑ 60% in one year", source: "FBI IC3 advisory, Apr 2026", href: "https://www.ic3.gov/PSA/2026/PSA260430" },
  { value: 273990, prefix: "$", suffix: "", label: "average value of one theft", delta: "↑ 36%", source: "FBI IC3 advisory, Apr 2026", href: "https://www.ic3.gov/PSA/2026/PSA260430" },
  { value: 304.6, prefix: "$", suffix: "M", decimals: 1, label: "lost in Q2 2026 alone", delta: "vs $135.7M a year earlier", source: "Verisk CargoNet", href: "https://www.verisk.com/company/newsroom/cargo-theft-losses-more-than-double-to-$304-million-in-q2-despite-a-drop-in-thefts-driven-by-high-value-metals-and-technology-heists/" },
  { value: 1300, prefix: "", suffix: "%", label: "rise in deepfake fraud attempts in 2024", delta: "Pindrop 2025 report", source: "Shared in Neural Defend's brief", href: "" },
];

const REASONS = [
  { t: "Cloning a voice now takes minutes.", d: "A few seconds of a video or voice note is enough. Anyone can do it, and a busy desk can't hear the difference." },
  { t: "Cargo thieves have started using it.", d: "Organised networks are adding AI-generated voices to get past verification calls.", src: "FreightWaves", href: "https://www.freightwaves.com/?p=566981" },
  { t: "Detection is finally good enough.", d: "Neural Defend ranked #1 of 28 in an independent test, at 99.93%: 3 mistakes in 4,524 clips." },
];

export default function WhyNow() {
  return (
    <section id="why-now" className="section">
      <div className="container-x">
        <Reveal><p className="eyebrow">Why now</p></Reveal>
        <SplitHeading text={"Cargo theft is rising. {Voices are the new key.}"} className="h2 mt-5 max-w-4xl" />
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/5 bg-white/5 sm:grid-cols-2 lg:grid-cols-4">
          {NUMBERS.map((n, i) => (
            <Reveal key={n.label} delay={i * 0.08} className="bg-ink-2 p-7">
              <p className="font-display text-[clamp(36px,4vw,52px)] font-semibold tracking-[-0.04em]">
                <Counter value={n.value} prefix={n.prefix} suffix={n.suffix} decimals={n.decimals ?? 0} />
              </p>
              <p className="mt-1 text-sm font-medium text-ok">{n.delta}</p>
              <p className="mt-3 text-[15px]">{n.label}</p>
              {n.href ? (
                <a href={n.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-2 hover:text-cyan">{n.source} <ExternalLink size={10} /></a>
              ) : <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-2">{n.source}</p>}
            </Reveal>
          ))}
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {REASONS.map((r, i) => (
            <Reveal key={r.t} delay={i * 0.08}>
              <div className="glass h-full rounded-2xl p-6">
                <p className="font-mono text-[11px] text-cyan">0{i + 1}</p>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">{r.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-fg-2">{r.d}</p>
                {r.href && <a href={r.href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-2 hover:text-cyan">{r.src} <ExternalLink size={10} /></a>}
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-5 flex gap-3 rounded-2xl border border-warn/20 bg-warn/5 p-5 text-sm leading-relaxed text-fg-2">
            <AlertTriangle size={17} className="mt-0.5 shrink-0 text-warn" />
            The theft figures cover all cargo theft, much of it through email and stolen logins. They show the size of the problem, not losses from voice cloning alone.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
