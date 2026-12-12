import { Container, Truck } from "lucide-react";
import { Reveal, SplitHeading, Tilt } from "../components/ui";

const CUSTOMERS = [
  {
    icon: Truck, name: "Transportation companies",
    who: "Fleet owners, transporters, freight brokers, digital freight platforms",
    calls: ["A “client” changes the unloading point", "A “broker” asks for a mid-route truck swap", "Drivers ask for gate passes and dock details"],
    signs: "Owner, COO or Head of Operations",
    risk: "A full truckload on one call",
  },
  {
    icon: Container, name: "International trade companies",
    who: "Exporters, importers, freight forwarders, customs agents (CHAs)",
    calls: ["A “buyer” reroutes a container to a new yard", "An “agent” asks for the B/L number and release code", "Forwarders ask for container and weight details"],
    signs: "Head of Logistics, CFO or Head of Risk & Compliance",
    risk: "A whole container on one call",
  },
];

export default function WhoNeeds() {
  return (
    <section id="who" className="section">
      <div className="container-x">
        <Reveal><p className="eyebrow">Who needs PayCheck</p></Reveal>
        <SplitHeading text={"Built for the people who {move cargo on calls.}"} className="h2 mt-5 max-w-4xl" />
        <Reveal delay={0.1}><p className="lede mt-6">Two kinds of companies act on what they hear on the phone every day, often from people they've never met.</p></Reveal>
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {CUSTOMERS.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.1}>
              <Tilt className="h-full rounded-3xl" max={5}>
                <article className="glass glow-border flex h-full flex-col rounded-3xl p-7 sm:p-9">
                  <span className="grid size-12 place-items-center rounded-2xl bg-cyan/10 text-cyan"><c.icon size={22} /></span>
                  <h3 className="mt-6 font-display text-3xl font-semibold tracking-tight">{c.name}</h3>
                  <p className="mt-2 text-[15px] text-fg-2">{c.who}</p>
                  <p className="mt-7 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-2">Risky calls they get</p>
                  <ul className="mt-3 space-y-2.5">
                    {c.calls.map((x) => (
                      <li key={x} className="flex gap-3 text-[15px] text-fg"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan" />{x}</li>
                    ))}
                  </ul>
                  <dl className="mt-auto grid grid-cols-2 gap-3 pt-8">
                    <div className="rounded-2xl border border-white/8 bg-white/[.03] p-4">
                      <dt className="text-xs text-fg-2">Who signs the cheque</dt><dd className="mt-1 text-[15px] font-medium">{c.signs}</dd>
                    </div>
                    <div className="rounded-2xl border border-white/8 bg-white/[.03] p-4">
                      <dt className="text-xs text-fg-2">At stake</dt><dd className="mt-1 text-[15px] font-medium">{c.risk}</dd>
                    </div>
                  </dl>
                </article>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
