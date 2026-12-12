// ============================================================
// BusinessCase – everything the Neural Defend brief asks for,
// in the order a founder would read it:
//   use case (one line) → find the money (10 scored, 9 dropped)
//   → the buyer → the cost → the price → the doubts → first 10.
// Scores and prospects are our team's judgement, and say so.
// ============================================================
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Crown, ExternalLink, Headphones, Wallet } from "lucide-react";
import { Reveal, SplitHeading } from "../components/ui";
import { navigate } from "../lib/router";

const USE_CASES = [
  { c: "India", u: "Transport companies: a cloned client or broker diverts a truck or orders a mid-route swap", s: [4, 4, 4, 5, 4], win: true },
  { c: "India", u: "Trade companies: a cloned buyer or customs agent reroutes a container or asks for the release code", s: [5, 3, 4, 4, 4], win: true },
  { c: "USA", u: "Freight brokers: a fake carrier calls to collect a load", s: [5, 4, 4, 3, 4], why: "Strong, but we can't reach US brokers yet. Our phase 2." },
  { c: "India", u: "Digital lender: a fake loan approved on a verification call", s: [3, 4, 4, 4, 3], why: "Real victim, but most of this fraud runs on edited documents, not voice." },
  { c: "USA", u: "IT help desk: a password reset for a fake “employee”", s: [5, 3, 4, 2, 4], why: "Neural Defend already sells this. We'd add nothing new." },
  { c: "UAE", u: "Jebel Ali traders: a cloned importer changes the consignee", s: [5, 2, 3, 4, 3], why: "High value but rare, and we have no contacts there yet." },
  { c: "USA", u: "Annuity payouts: a caller changes the bank account", s: [4, 3, 4, 2, 4], why: "Good money, but the buyers are out of our reach." },
  { c: "Singapore", u: "Shipping lines: a bill of lading released on a phone request", s: [5, 2, 3, 3, 3], why: "High value, but releases are mostly digital now." },
  { c: "India", u: "Bank: a caller changes the registered mobile number", s: [3, 4, 3, 3, 3], why: "Banks already use OTPs. Crowded and slow to sell." },
  { c: "Hong Kong", u: "A CFO's assistant told to wire money urgently", s: [5, 1, 3, 2, 4], why: "It's one of the brief's own examples. Copying it starts us behind." },
];
const CRITERIA = ["Money", "How often", "Who pays", "Reach", "Why now"];

const BUYERS = [
  { seg: "Transportation", feels: "Dispatcher or fleet supervisor", feelsD: "Takes 100+ calls a day and has seconds to decide.", pays: "Owner, COO or Head of Operations", paysD: "Answers to clients when a load goes missing." },
  { seg: "International trade", feels: "Logistics executive or CHA coordinator", feelsD: "Handles buyers, forwarders and agents across time zones.", pays: "Head of Logistics, CFO or Head of Risk", paysD: "Signs off on insurance claims and client penalties." },
];

const DOUBTS = [
  { q: "Will it flag my real callers?", a: "Rarely. In the Podonos test, Neural Defend wrongly flagged 0.1% of real voices. And PayCheck never blocks a call; your team decides." },
  { q: "Is our call audio safe?", a: "NeuroCall can run in Neural Defend's cloud, your own private cloud, on your servers, or fully offline (air-gapped)." },
  { q: "How long does setup take?", a: "Under 24 hours and two lines of code, according to Neural Defend. Start with one desk." },
  { q: "Does it work in Hindi and regional languages?", a: "The Podonos test was in English. Measuring accuracy on Hindi and regional-language calls is a key goal of the pilot." },
  { q: "What if a real person reads a fraudster's script?", a: "PayCheck checks the voice, not the request. Keep a callback rule for any change to delivery or release, whoever calls." },
];

const FIRST10 = [
  { n: "TCI", seg: "Transport", why: "A pan-India road freight network where branches coordinate loads by phone." },
  { n: "VRL Logistics", seg: "Transport", why: "Runs a large own fleet, so driver and dispatch calls happen all day." },
  { n: "Safexpress", seg: "Transport", why: "Moves high-value B2B consignments where one diversion is costly." },
  { n: "Delhivery", seg: "Transport", why: "Works with many partner truckers it doesn't know personally." },
  { n: "BlackBuck", seg: "Transport", why: "A platform onboarding thousands of truckers and shippers who never meet." },
  { n: "Allcargo Logistics", seg: "Trade", why: "Consolidates containers for many shippers, so release calls are routine." },
  { n: "Mahindra Logistics", seg: "Trade", why: "Runs transport for corporate clients who expect zero losses." },
  { n: "DHL Global Forwarding", seg: "Trade", why: "Changes to consignees and delivery points happen across borders daily." },
  { n: "Kuehne+Nagel", seg: "Trade", why: "Sea and air freight with many handovers between parties." },
  { n: "Expeditors", seg: "Trade", why: "Forwarding plus customs brokerage, where release codes matter." },
];

export default function BusinessCase() {
  return (
    <div>
      {/* 1. the use case */}
      <section className="px-5 pb-16 pt-8 sm:px-8 md:pt-12">
        <div className="container-x">
          <Reveal><p className="eyebrow">The business case</p></Reveal>
          <SplitHeading text={"Where a cloned voice {costs the most.}"} className="h2 mt-5 max-w-4xl" />
          <Reveal delay={0.1}>
            <blockquote className="glass glow-border mt-10 rounded-3xl p-7 sm:p-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">Our use case, in one line</p>
              <p className="mt-4 font-display text-[clamp(22px,2.6vw,32px)] font-medium leading-snug tracking-tight">
                In <b className="text-cyan">India</b>, a <b className="text-cyan">transport or international trade company</b> could lose{" "}
                <b className="text-cyan">a full truckload or container (₹38 lakh to ₹1.2 crore)</b> when someone calls pretending to be a{" "}
                <b className="text-cyan">client, broker or customs agent</b> and asks to <b className="text-cyan">change where the cargo goes or for its release code</b>.
              </p>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* 2. find the money */}
      <Block eyebrow="Find the money" title="We scored 10 use cases in 5 countries." sub="Each scored 1–5 on the brief's five questions. The two Indian cargo cases share one pattern, so they became PayCheck.">
        <ScoreTable />
        <p className="mt-3 text-xs text-fg-2/80">Scores are our team's judgement, not measurements.</p>
      </Block>

      {/* 3. buyer */}
      <Block eyebrow="The buyer" title="The agent feels the pain. Someone else pays.">
        <div className="grid gap-4 md:grid-cols-2">
          {BUYERS.map((b) => (
            <div key={b.seg} className="glass rounded-3xl p-6 sm:p-7">
              <p className="font-display text-xl font-semibold">{b.seg}</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div><p className="flex items-center gap-2 text-xs text-fg-2"><Headphones size={13} /> Feels the pain</p><p className="mt-1 font-medium">{b.feels}</p><p className="mt-1 text-sm text-fg-2">{b.feelsD}</p></div>
                <div><p className="flex items-center gap-2 text-xs text-fg-2"><Wallet size={13} /> Pays to fix it</p><p className="mt-1 font-medium text-cyan">{b.pays}</p><p className="mt-1 text-sm text-fg-2">{b.paysD}</p></div>
              </div>
            </div>
          ))}
        </div>
      </Block>

      {/* 4 + 5. cost and price */}
      <Block eyebrow="The cost and the price" title="One fake call vs. a month of checks.">
        <div className="grid gap-4 md:grid-cols-3">
          <Fact big="₹38L – ₹1.2Cr" label="What one fake call can cost" note="A truckload or container in our sample calls, plus client penalties and insurance hassle." />
          <Fact big="$273,990" label="Average value of one cargo theft" note="US & Canada, 2025." href="https://www.ic3.gov/PSA/2026/PSA260430" src="FBI IC3" />
          <Fact big="₹7,500 / month" label="What a busy desk might pay" note="150 calls × ₹50 per check. Our assumption; Neural Defend sets the real price per check." />
        </div>
        <p className="mt-4 text-[15px] text-fg-2">Stopping one diverted truck pays for years of checks. <button type="button" onClick={() => navigate("/#buy")} className="text-cyan hover:underline">Try the savings calculator →</button></p>
      </Block>

      {/* 6. doubts */}
      <Block eyebrow="The doubts" title="What a buyer will ask, answered.">
        <Accordion items={DOUBTS} />
      </Block>

      {/* 7. first 10 */}
      <Block eyebrow="The first 10" title="Who we'd call first, and why they'd say yes." last>
        <ul className="grid gap-3 sm:grid-cols-2">
          {FIRST10.map((f, i) => (
            <li key={f.n} className="glass flex gap-4 rounded-2xl p-5">
              <span className="font-mono text-[12px] text-fg-2">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="flex flex-wrap items-center gap-2 font-display text-lg font-semibold">{f.n} <span className={f.seg === "Transport" ? "tag-live" : "tag-proposed"}>{f.seg}</span></p>
                <p className="mt-1 text-[15px] text-fg-2">{f.why}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-fg-2/80">Prospects we would approach, based on their public business model. Not customers, partners or endorsements.</p>
      </Block>
    </div>
  );
}

function Block({ eyebrow, title, sub, children, last }: { eyebrow: string; title: string; sub?: string; children: React.ReactNode; last?: boolean }) {
  return (
    <section className={`border-t border-white/5 py-16 md:py-20 ${last ? "pb-24" : ""}`}>
      <div className="container-x px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-3 max-w-3xl font-display text-[clamp(26px,3.2vw,40px)] font-semibold leading-tight tracking-tight">{title}</h2>
          {sub && <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-fg-2">{sub}</p>}
        </Reveal>
        <Reveal delay={0.08}><div className="mt-8">{children}</div></Reveal>
      </div>
    </section>
  );
}

function Fact({ big, label, note, href, src }: { big: string; label: string; note: string; href?: string; src?: string }) {
  return (
    <div className="glass rounded-3xl p-6">
      <p className="font-display text-3xl font-semibold tracking-tight text-gradient">{big}</p>
      <p className="mt-2 font-medium">{label}</p>
      <p className="mt-1 text-sm text-fg-2">{note}</p>
      {href && <a href={href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-2 hover:text-cyan">{src} <ExternalLink size={10} /></a>}
    </div>
  );
}

function ScoreTable() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      {/* desktop: table */}
      <div className="hidden overflow-hidden rounded-3xl border border-white/8 md:block">
        <table className="w-full text-left text-[14px]">
          <thead className="bg-white/[.03] font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-2">
            <tr><th className="px-4 py-3">#</th><th className="px-4 py-3">Country</th><th className="px-4 py-3">Use case</th>{CRITERIA.map((c) => <th key={c} className="px-2 py-3 text-center">{c}</th>)}<th className="px-4 py-3 text-right">Total</th></tr>
          </thead>
          <tbody>
            {USE_CASES.map((u, i) => {
              const total = u.s.reduce((a, b) => a + b, 0);
              return (
                <tr key={i} className={`border-t border-white/5 ${u.win ? "bg-cyan/[.06]" : ""}`}>
                  <td className="px-4 py-3 text-fg-2">{i + 1}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{u.c}</td>
                  <td className="px-4 py-3">
                    <span className={u.win ? "font-medium text-fg" : "text-fg-2"}>{u.u}</span>
                    {u.win ? <span className="ml-2 inline-flex items-center gap-1 align-middle font-mono text-[10px] uppercase tracking-[0.12em] text-cyan"><Crown size={11} /> PayCheck</span>
                      : <span className="mt-0.5 block text-[12.5px] text-fg-2/70">Dropped: {u.why}</span>}
                  </td>
                  {u.s.map((v, j) => <td key={j} className="px-2 py-3 text-center tabular-nums">{v}</td>)}
                  <td className={`px-4 py-3 text-right font-display text-lg font-semibold tabular-nums ${u.win ? "text-cyan" : ""}`}>{total}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {/* mobile: tap-to-open cards */}
      <ul className="space-y-2 md:hidden">
        {USE_CASES.map((u, i) => {
          const total = u.s.reduce((a, b) => a + b, 0);
          const isOpen = open === i;
          return (
            <li key={i} className={`rounded-2xl border ${u.win ? "border-cyan/40 bg-cyan/[.06]" : "border-white/8"}`}>
              <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} className="flex w-full items-start gap-3 p-4 text-left">
                <span className={`font-display text-xl font-semibold tabular-nums ${u.win ? "text-cyan" : ""}`}>{total}</span>
                <span className="flex-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg-2">{u.c}{u.win && " · PayCheck"}</span>
                  <span className="mt-0.5 block text-[14.5px] leading-snug">{u.u}</span>
                </span>
                <ChevronDown size={18} className={`mt-1 shrink-0 text-fg-2 transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <div className="grid grid-cols-5 gap-1 px-4 pb-3 text-center">
                      {CRITERIA.map((c, j) => <div key={c}><p className="text-[10px] text-fg-2">{c}</p><p className="font-semibold">{u.s[j]}</p></div>)}
                    </div>
                    {!u.win && <p className="px-4 pb-4 text-[13px] text-fg-2">Dropped: {u.why}</p>}
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-white/8 rounded-3xl border border-white/8">
      {items.map((d, i) => (
        <div key={d.q}>
          <button type="button" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}
            className="flex w-full items-center justify-between gap-4 p-5 text-left font-display text-lg font-medium hover:bg-white/[.02]">
            {d.q}<ChevronDown size={18} className={`shrink-0 text-cyan transition-transform ${open === i ? "rotate-180" : ""}`} />
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden px-5 pb-5 text-[15px] leading-relaxed text-fg-2">{d.a}</motion.p>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
