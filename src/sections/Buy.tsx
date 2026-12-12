import { ArrowRight, CalendarCheck, Clock, IndianRupee, LineChart } from "lucide-react";
import { navigate } from "../lib/router";
import { Magnetic, Reveal, SplitHeading } from "../components/ui";
import { SavingsCounter } from "./PayCheck";

const PLAN = [
  { icon: CalendarCheck, t: "Free 30-day pilot on one desk", d: "Start with your dispatch or logistics desk: only the calls that change where cargo goes or who collects it.", tag: "Our proposal" },
  { icon: Clock, t: "Live in under 24 hours", d: "Two lines of code to connect your phone system. Nothing changes for your callers.", tag: "Per Neural Defend" },
  { icon: IndianRupee, t: "Pay per check", d: "No big licence. You pay only for the calls PayCheck checks, so cost grows with use.", tag: "Pricing model per brief" },
  { icon: LineChart, t: "See the results, then decide", d: "After 30 days: calls checked, clones flagged, cargo held. Keep it only if it paid for itself.", tag: "Our proposal" },
];

export default function Buy({ onPilot }: { onPilot: () => void }) {
  return (
    <section id="buy" className="section">
      <div className="container-x">
        <Reveal><p className="eyebrow">How to get started</p></Reveal>
        <SplitHeading text={"Easy to try. {Easy to say yes.}"} className="h2 mt-5 max-w-4xl" />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PLAN.map((p, i) => (
            <Reveal key={p.t} delay={i * 0.08}>
              <div className="glass flex h-full flex-col rounded-3xl p-6">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-cyan/10 text-cyan"><p.icon size={20} /></span>
                  <span className="font-mono text-[11px] text-fg-2">0{i + 1}</span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">{p.t}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-fg-2">{p.d}</p>
                <span className={`mt-4 w-fit ${p.tag.startsWith("Our") ? "tag-proposed" : "tag-live"}`}>{p.tag}</span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal><SavingsCounter /></Reveal>

        <Reveal>
          <p className="mt-8 text-[15px] text-fg-2">
            Questions about false alarms, privacy, setup or languages? Who we'd call first?{" "}
            <a href="/business-case" onClick={(e) => { e.preventDefault(); navigate("/business-case"); }} className="font-medium text-cyan hover:underline">Read the business case →</a>
          </p>
        </Reveal>

        <Reveal>
          <div className="glass glow-border mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl p-8 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">Start with one desk for 30 days.</p>
              <p className="mt-2 text-[15px] text-fg-2">If PayCheck doesn't stop a single risky call, you've lost nothing.</p>
            </div>
            <Magnetic onClick={onPilot}>Book a 30-day pilot <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" /></Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
