// ============================================================
// PayCheck – "check before you pay", for international trade
// companies. Buyers, forwarders and customs agents call to ask
// for cargo details or to change where cargo goes. Play the call
// forward, see the NeuroCall verdict (CLONED or ORIGINAL), decide.
//  • Original voice → green, no error.
//  • Cloned voice   → flagged: hold and call back.
// Shows how much each caught fake saves, and a monthly savings
// calculator. All data is simulated / illustrative.
// ============================================================
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2, Info, Loader2, PhoneCall, Play, RotateCcw, ShieldAlert, ShieldCheck, ShieldQuestion, Ship, Truck, Wallet, XCircle,
} from "lucide-react";
import { Reveal, SplitHeading } from "../components/ui";

type Choice = "pay" | "hold" | "fraud";
type Tone = "good" | "bad" | "neutral";

type Request = { kind: "location" | "details"; title: string; cargo: string; value: number; container: string;
  current: string; asked: string };

type Scenario = {
  key: string; tab: string; caller: string; role: string; lines: string[];
  genuine: boolean; score: number; req: Request;
  outcomes: Record<Choice, { tone: Tone; text: string }>;
};

const TRADE: Scenario[] = [
  {
    key: "buyer-reroute", tab: "Buyer changes delivery location",
    caller: "“Klaus Weber”, buyer · Hamburg", role: "Logistics head at your biggest EU importer",
    lines: [
      "Good morning, Klaus here from Hamburg, about container MSKU 448210.",
      "Change of plan: don't deliver to our Hamburg warehouse.",
      "Please route it to our new partner's yard in Rotterdam instead. I'll email the address.",
      "Tell your forwarder today, the vessel sails on Friday.",
    ],
    genuine: false, score: 94,
    req: { kind: "location", title: "Change cargo location", cargo: "Auto parts · 40 ft container", value: 12000000, container: "MSKU 448210",
      current: "Weber GmbH warehouse, Hamburg", asked: "“Partner yard”, Rotterdam (new today)" },
    outcomes: {
      pay: { tone: "bad", text: "The container is delivered to a rented yard in Rotterdam and disappears. Klaus never called: his voice was cloned from a trade-fair video." },
      hold: { tone: "good", text: "Right call. You ring Klaus on his saved number. Nothing changed; the container goes to Hamburg as planned." },
      fraud: { tone: "good", text: "Right call. A cloned voice plus a same-day destination change goes straight to your fraud team and forwarder." },
    },
  },
  {
    key: "forwarder-details", tab: "Forwarder asks for shipment details",
    caller: "Anita, freight forwarder · Mumbai", role: "Your forwarder's account manager for 4 years",
    lines: [
      "Hi, Anita from the forwarding desk. Quick check on this week's shipment to Hamburg.",
      "Can you confirm the container number and the gross weight for the bill of lading?",
      "Thanks, I'll send the draft B/L by evening.",
    ],
    genuine: true, score: 3,
    req: { kind: "details", title: "Share cargo details", cargo: "Auto parts · 40 ft container", value: 12000000, container: "MSKU 448210",
      current: "Container no. + gross weight", asked: "For the draft bill of lading" },
    outcomes: {
      pay: { tone: "good", text: "All clear. Original voice, routine request, nothing changes. Anita prepares the bill of lading on time." },
      hold: { tone: "neutral", text: "No problem found. The voice is original and the request is routine, so you can share the details now. No callback needed." },
      fraud: { tone: "neutral", text: "No problem found. This is your real forwarder, so there's nothing to report." },
    },
  },
  {
    key: "cha-release", tab: "Agent asks to release cargo",
    caller: "“Rajesh”, customs agent (CHA) · Nhava Sheva", role: "Clears your import containers at the port",
    lines: [
      "Sir, Rajesh from the CHA office. Your import container from Shanghai has landed.",
      "Customs is cleared. Just send me the original B/L number and the release code.",
      "And please authorise a new transporter, Speedline Carriers, to pick it up today.",
      "The yard charges start tomorrow, so we must move fast.",
    ],
    genuine: false, score: 91,
    req: { kind: "location", title: "Release cargo to a new transporter", cargo: "Electronics · 20 ft container", value: 8500000, container: "CSNU 771093",
      current: "Your usual transporter, Bharat Roadlines", asked: "“Speedline Carriers” (never used before)" },
    outcomes: {
      pay: { tone: "bad", text: "A fake transporter collects the container with your release code. ₹85 lakh of electronics is gone before the real Rajesh arrives." },
      hold: { tone: "good", text: "Right call. You call Rajesh on his saved number. He never asked, and the release code stays with you." },
      fraud: { tone: "good", text: "Right call. You alert the port and your CHA, and the release code is changed." },
    },
  },
  {
    key: "buyer-real", tab: "Buyer asks for an ETA",
    caller: "Maria Lopez, buyer · Valencia", role: "Your Spanish importer, ordering for 2 years",
    lines: [
      "Hola, Maria from Valencia. Just checking on our order.",
      "What's the vessel name and the expected arrival date?",
      "Perfect, same delivery address as always. Gracias!",
    ],
    genuine: true, score: 5,
    req: { kind: "details", title: "Share shipment status", cargo: "Textiles · 40 ft container", value: 6000000, container: "TGHU 552310",
      current: "Vessel name + ETA", asked: "Delivery address unchanged" },
    outcomes: {
      pay: { tone: "good", text: "All clear. Original voice, routine question, delivery address unchanged. Maria gets her ETA." },
      hold: { tone: "neutral", text: "No problem found. The voice is original and nothing is changing, so you can answer straight away." },
      fraud: { tone: "neutral", text: "No problem found. This is your real buyer, so there's nothing to report." },
    },
  },
];


const TRANSPORT: Scenario[] = [
  {
    key: "client-divert", tab: "Client diverts the truck",
    caller: "“Sanjay”, Apex Steel · Pune plant", role: "Your biggest client's dispatch manager",
    lines: [
      "Sanjay here from Apex Steel, about truck MH 12 TX 4471 carrying our coils.",
      "Don't unload at the Talegaon plant today, there's a strike at the gate.",
      "Send the truck to our new godown in Chakan. I'll share the location.",
      "Please tell the driver right now, before he reaches the toll.",
    ],
    genuine: false, score: 93,
    req: { kind: "location", title: "Change unloading point", cargo: "Steel coils · 25 t", value: 3800000, container: "Truck MH 12 TX 4471",
      current: "Apex Steel plant, Talegaon", asked: "“New godown”, Chakan (new today)" },
    outcomes: {
      pay: { tone: "bad", text: "The truck unloads at a rented shed in Chakan. ₹38 lakh of steel is sold off by evening. Sanjay never called; his voice was cloned from a LinkedIn video." },
      hold: { tone: "good", text: "Right call. You ring Sanjay on his saved number. There's no strike, and the truck unloads at Talegaon as planned." },
      fraud: { tone: "good", text: "Right call. You alert the client and keep the driver on the booked route." },
    },
  },
  {
    key: "driver-details", tab: "Driver asks for gate details",
    caller: "Suresh, driver · KA 01 AB 2290", role: "Your driver for 3 years",
    lines: [
      "Namaste sir, Suresh here. I've reached Hosur, 20 minutes from the warehouse.",
      "What's the gate pass number and which dock should I use?",
      "Okay sir, same dock as last time. Thank you.",
    ],
    genuine: true, score: 4,
    req: { kind: "details", title: "Share delivery details", cargo: "FMCG cartons · 12 t", value: 2200000, container: "Truck KA 01 AB 2290",
      current: "Gate pass no. + dock number", asked: "Unloading point unchanged" },
    outcomes: {
      pay: { tone: "good", text: "All clear. Original voice, routine question, nothing changes. Suresh unloads on time." },
      hold: { tone: "neutral", text: "No problem found. The voice is original and the request is routine, so you can answer now. No callback needed." },
      fraud: { tone: "neutral", text: "No problem found. This is your real driver, so there's nothing to report." },
    },
  },
  {
    key: "broker-handover", tab: "Broker asks for a truck swap",
    caller: "“Mehta ji”, Mehta Freight Brokers", role: "Books 10–12 of your loads a month",
    lines: [
      "Mehta here. The Chennai load, trip 7782: there's a problem with your truck's permit.",
      "Hand the load over to another truck at the Krishnagiri yard. I've arranged it.",
      "Truck number TN 09 CZ 8812. Tell your driver to transfer it in the next hour.",
      "Don't worry about the paperwork, I'll handle it.",
    ],
    genuine: false, score: 91,
    req: { kind: "location", title: "Hand the load to another truck", cargo: "Electronics · 9 t", value: 4500000, container: "Trip 7782",
      current: "Your truck, straight to Chennai DC", asked: "Transfer to TN 09 CZ 8812 at Krishnagiri" },
    outcomes: {
      pay: { tone: "bad", text: "Your driver hands ₹45 lakh of electronics to a fake truck. The real Mehta ji knew nothing about any permit problem." },
      hold: { tone: "good", text: "Right call. You call Mehta ji on his saved number. There's no permit problem, and the load reaches Chennai." },
      fraud: { tone: "good", text: "Right call. A cloned voice plus a mid-route handover is a classic cargo-theft pattern. You report it." },
    },
  },
];

const SEGMENTS = {
  trade: { label: "International trade", desk: "Indus Global Exports Pvt Ltd · Logistics desk", list: TRADE },
  transport: { label: "Transportation", desk: "Shree Ganesh Roadways · Dispatch desk", list: TRANSPORT },
} as const;
type Seg = keyof typeof SEGMENTS;

const CHOICES: { key: Choice; label: string }[] = [
  { key: "pay", label: "Do as asked" },
  { key: "hold", label: "Hold and call back on saved number" },
  { key: "fraud", label: "Report as fraud" },
];

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export default function PayCheck() {
  const [seg, setSeg] = useState<Seg>("trade");
  const SCENARIOS = SEGMENTS[seg].list;
  const [idx, setIdx] = useState(0);
  const [shown, setShown] = useState(0);
  const [analysing, setAnalysing] = useState(false);
  const [picked, setPicked] = useState<Choice | null>(null);
  const [results, setResults] = useState<Record<string, { tone: Tone; saved: number; lost: number }>>({});
  const [secs, setSecs] = useState(0);
  const timer = useRef<number>(0);
  const s = SCENARIOS[idx];
  const done = shown >= s.lines.length;
  const verdictIn = shown >= 2 && !analysing;

  useEffect(() => { setShown(0); setPicked(null); setSecs(0); setAnalysing(false); }, [idx, seg]);
  useEffect(() => {
    if (shown === 0 || picked) return;
    timer.current = window.setInterval(() => setSecs((v) => v + 1), 1000);
    return () => clearInterval(timer.current);
  }, [shown, picked]);

  const forward = () => {
    if (done) return;
    const next = shown + 1;
    setShown(next);
    setSecs((v) => v + 15 + Math.floor(Math.random() * 10));
    if (next === 2) { setAnalysing(true); setTimeout(() => setAnalysing(false), 1300); }
  };

  const choose = (c: Choice) => {
    if (picked) return;
    setPicked(c);
    const tone = s.outcomes[c].tone;
    setResults((v) => ({
      ...v,
      [`${seg}-${s.key}`]: { tone, saved: !s.genuine && tone === "good" ? s.req.value : 0, lost: tone === "bad" ? s.req.value : 0 },
    }));
  };

  const restart = () => {
    setShown(0); setPicked(null); setSecs(0);
    setResults((v) => { const n = { ...v }; delete n[`${seg}-${s.key}`]; return n; });
  };

  const totalSaved = Object.values(results).reduce((a, r) => a + r.saved, 0);
  const totalLost = Object.values(results).reduce((a, r) => a + r.lost, 0);
  const outcome = picked ? s.outcomes[picked] : null;
  const clock = `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;

  const signal = shown < 2
    ? { icon: ShieldQuestion, text: shown === 0 ? "NeuroCall: waiting for the call" : "NeuroCall: listening to the voice…", cls: "border-white/10 bg-white/[.03] text-fg-2", spin: false }
    : analysing
      ? { icon: Loader2, text: "NeuroCall: checking the voice…", cls: "border-cyan/30 bg-cyan/5 text-cyan", spin: true }
      : s.genuine
        ? { icon: ShieldCheck, text: "ORIGINAL voice · no issues found", cls: "border-ok/35 bg-ok/10 text-ok", spin: false }
        : { icon: ShieldAlert, text: `CLONED voice · ${s.score}% likely. Don't act yet.`, cls: "border-danger/40 bg-danger/10 text-danger", spin: false };
  const SigIcon = signal.icon;

  const toneCls: Record<Tone, string> = {
    good: "border-ok/30 bg-ok/5",
    neutral: "border-cyan/25 bg-cyan/5",
    bad: "border-danger/30 bg-danger/5",
  };
  const toneLabel: Record<Tone, string> = { good: "Good decision", neutral: "All clear", bad: "Money lost" };

  return (
    <section id="paycheck" className="section">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Try PayCheck</p>
          <p className="mt-4 inline-flex items-center gap-3 rounded-full border border-cyan/30 bg-cyan/5 px-4 py-2 font-display text-[15px] font-medium tracking-tight">
            <span className="text-cyan">PayCheck</span><span className="text-fg-2">=</span><span>Check before you pay.</span>
          </p>
        </Reveal>
        <SplitHeading text={"Pick up the call. {Original or cloned?}"} className="h2 mt-5 max-w-3xl" />
        <Reveal delay={0.1}>
          <p className="lede mt-6">
            Transporters and trade companies get calls every day asking for cargo details or to change where a truck or container goes.
            PayCheck checks the caller's voice first and tells you: <span className="text-ok">original</span> or <span className="text-danger">cloned</span>. Original: carry on. Cloned: stop and call back.
          </p>
        </Reveal>

        {/* running totals */}
        <div className="mt-8 flex flex-wrap gap-3">
          <div className="glass flex items-center gap-3 rounded-2xl px-5 py-3">
            <Wallet size={18} className="text-ok" />
            <span className="text-sm text-fg-2">Saved with PayCheck in this demo</span>
            <motion.span key={totalSaved} initial={{ scale: 1.15 }} animate={{ scale: 1 }} className="font-display text-xl font-semibold text-ok tabular-nums">{inr(totalSaved)}</motion.span>
          </div>
          {totalLost > 0 && (
            <div className="glass flex items-center gap-3 rounded-2xl px-5 py-3">
              <span className="text-sm text-fg-2">Cargo lost to fake calls</span>
              <span className="font-display text-xl font-semibold text-danger tabular-nums">{inr(totalLost)}</span>
            </div>
          )}
        </div>

        {/* customer type */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-2">You are</span>
          <div role="radiogroup" aria-label="Customer type" className="inline-flex rounded-full border border-white/10 bg-white/[.03] p-1">
            {(Object.keys(SEGMENTS) as Seg[]).map((k) => (
              <button key={k} type="button" role="radio" aria-checked={seg === k} onClick={() => { setSeg(k); setIdx(0); }}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors ${seg === k ? "text-ink" : "text-fg-2 hover:text-fg"}`}>
                {seg === k && <motion.span layoutId="segPill" className="absolute inset-0 rounded-full bg-cyan" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                <span className="relative">{SEGMENTS[k].label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* scenario tabs */}
        <div role="tablist" aria-label="Call" className="mt-4 flex flex-wrap gap-2">
          {SCENARIOS.map((sc, i) => {
            const r = results[`${seg}-${sc.key}`];
            return (
              <button key={sc.key} type="button" role="tab" aria-selected={i === idx} onClick={() => setIdx(i)}
                className={`relative h-10 rounded-full px-4 text-sm transition-colors ${i === idx ? "text-ink" : "border border-white/10 text-fg-2 hover:text-fg"}`}>
                {i === idx && <motion.span layoutId="pcTab" className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                <span className="relative inline-flex items-center gap-2">
                  Call {i + 1}: {sc.tab}
                  {r && (r.tone === "bad" ? <XCircle size={14} className="text-danger" /> : <CheckCircle2 size={14} className="text-ok" />)}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={`${seg}-${s.key}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="glass mt-5 rounded-[28px] p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3 px-1 pb-4">
              <span className="flex items-center gap-2 text-sm text-fg-2"><Truck size={15} /> {SEGMENTS[seg].desk}</span>
              <span className="tag-demo">Simulated</span>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {/* call */}
              <div className="flex flex-col rounded-2xl border border-white/8 bg-ink-2/80 p-5 sm:p-6">
                <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-2">
                  <PhoneCall size={13} className={shown > 0 && !picked ? "text-ok" : ""} /> {shown === 0 ? "Incoming call" : `Live call · ${clock}`}
                </p>
                <p className="mt-2 font-display text-2xl font-semibold tracking-tight">{s.caller}</p>
                <p className="text-sm text-fg-2">{s.role}</p>

                <ul className="mt-4 min-h-[150px] space-y-2.5" aria-live="polite">
                  {shown === 0 && <li className="text-[15px] text-fg-2">Press “Answer” to hear what the caller says.</li>}
                  <AnimatePresence initial={false}>
                    {s.lines.slice(0, shown).map((l, i) => (
                      <motion.li key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}
                        className={`text-[15px] leading-relaxed ${i === shown - 1 ? "text-fg" : "text-fg-2"}`}>“{l}”</motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <div className={`mt-4 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-[15px] font-medium transition-colors duration-300 ${signal.cls}`} role="status">
                  <SigIcon size={17} className={signal.spin ? "animate-spin" : ""} /> {signal.text}
                </div>

                <div className="mt-3 flex gap-2">
                  <button type="button" onClick={forward} disabled={done}
                    className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-white/12 text-[15px] font-medium transition-colors hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40">
                    <Play size={15} /> {done ? "Call ended" : shown === 0 ? "Answer" : "Play the call forward"}
                  </button>
                  {shown > 0 && (
                    <button type="button" onClick={restart} aria-label="Restart this call"
                      className="grid size-12 place-items-center rounded-xl border border-white/12 text-fg-2 hover:bg-white/5 hover:text-fg">
                      <RotateCcw size={16} />
                    </button>
                  )}
                </div>
              </div>

              {/* payment + decision */}
              <div className="flex flex-col rounded-2xl border border-white/8 bg-ink-2/80 p-5 sm:p-6">
                <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-2"><Ship size={13} /> Request · {s.req.title}</p>
                <p className="mt-2 font-display text-[30px] font-semibold leading-none tracking-tight">{inr(s.req.value)}</p>
                <p className="mt-1 text-sm text-fg-2">{s.req.cargo} · {s.req.container}</p>
                {s.req.kind === "location" ? (
                  <dl className="mt-4 grid gap-1 text-[15px]">
                    <div className="flex gap-2"><dt className="w-16 shrink-0 text-fg-2">Now</dt><dd className="text-fg-2 line-through">{s.req.current}</dd></div>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: shown >= 2 ? 1 : 0.25 }} className="flex gap-2">
                      <dt className="w-16 shrink-0 text-fg-2">Asked</dt><dd className="font-medium text-danger">{s.req.asked}</dd>
                    </motion.div>
                  </dl>
                ) : (
                  <dl className="mt-4 grid gap-1 text-[15px]">
                    <div className="flex gap-2"><dt className="w-16 shrink-0 text-fg-2">Asked</dt><dd className="text-fg">{s.req.current}</dd></div>
                    <div className="flex gap-2"><dt className="w-16 shrink-0 text-fg-2">Note</dt><dd className="text-ok">{s.req.asked}</dd></div>
                  </dl>
                )}

                {/* the verdict, big and clear */}
                <AnimatePresence>
                  {verdictIn && (
                    <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                      className={`mt-4 flex items-center justify-between rounded-xl border px-4 py-3 ${s.genuine ? "border-ok/40 bg-ok/10" : "border-danger/45 bg-danger/10"}`}>
                      <span className={`font-display text-2xl font-bold tracking-[0.08em] ${s.genuine ? "text-ok" : "text-danger"}`}>{s.genuine ? "ORIGINAL" : "CLONED"}</span>
                      <span className="text-right text-[13px] leading-tight text-fg-2">{s.genuine ? <>Real person<br />safe to continue</> : <>AI copy of the voice<br />{s.score}% likely</>}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-5 grid gap-2">
                  {CHOICES.map((c) => {
                    const chosen = picked === c.key;
                    const tone = s.outcomes[c.key].tone;
                    const recommended = verdictIn && !picked && ((s.genuine && c.key === "pay") || (!s.genuine && c.key === "hold"));
                    return (
                      <button key={c.key} type="button" onClick={() => choose(c.key)} disabled={shown === 0 || (!!picked && !chosen)}
                        className={`flex h-12 items-center justify-between rounded-xl border px-4 text-left text-[15px] font-medium transition-[background-color,border-color,opacity] active:scale-[.99] disabled:cursor-not-allowed
                          ${chosen ? toneCls[tone] + (tone === "good" ? " !border-ok" : tone === "bad" ? " !border-danger" : " !border-cyan/60") : recommended ? "border-cyan/50 hover:bg-white/5" : "border-white/12 hover:bg-white/5"}
                          ${picked && !chosen ? "opacity-35" : ""} ${shown === 0 ? "opacity-40" : ""}`}>
                        <span>{c.label}{recommended && <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.14em] text-cyan">Suggested</span>}</span>
                        {chosen && (tone === "bad" ? <XCircle size={18} className="text-danger" /> : tone === "good" ? <CheckCircle2 size={18} className="text-ok" /> : <Info size={18} className="text-cyan" />)}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {outcome && (
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`mt-4 rounded-xl border p-4 text-[15px] leading-relaxed ${toneCls[outcome.tone]}`}>
                      <p className={`font-mono text-[11px] uppercase tracking-[0.16em] ${outcome.tone === "bad" ? "text-danger" : outcome.tone === "good" ? "text-ok" : "text-cyan"}`}>{toneLabel[outcome.tone]}</p>
                      <p className="mt-1 text-fg">{outcome.text}</p>
                      {!s.genuine && outcome.tone === "good" && (
                        <p className="mt-2 font-display text-lg font-semibold text-ok">Cargo saved with PayCheck: {inr(s.req.value)}</p>
                      )}
                      {idx < SCENARIOS.length - 1 && (
                        <button type="button" onClick={() => setIdx(idx + 1)} className="mt-3 text-sm font-semibold text-cyan hover:underline">Next call →</button>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
                <p className="mt-auto pt-4 text-[13px] text-fg-2">You decide. NeuroCall only gives the signal; it never blocks a call or a shipment.</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}

/* ---------------- Savings counter ---------------- */
const SLIDERS = [
  { k: "calls", label: "Cargo calls a month (details, location changes, releases)", min: 10, max: 2000, step: 10, fmt: (n: number) => `${n}` },
  { k: "avg", label: "Average cargo value (₹ lakh)", min: 1, max: 300, step: 1, fmt: (n: number) => `₹${n}L` },
  { k: "fake", label: "Share of calls that are fake (assumption)", min: 0.1, max: 5, step: 0.1, fmt: (n: number) => `${n}%` },
  { k: "price", label: "Price per check (₹, assumption)", min: 5, max: 200, step: 5, fmt: (n: number) => `₹${n}` },
] as const;

export function SavingsCounter() {
  const [v, setV] = useState({ calls: 150, avg: 40, fake: 0.5, price: 50 });
  const moving = v.calls * v.avg * 1e5;
  const atRisk = moving * (v.fake / 100);
  const cost = v.calls * v.price;
  const saved = Math.max(0, atRisk - cost);
  const roi = cost ? atRisk / cost : 0;

  return (
    <div className="mt-6 rounded-[28px] border border-white/8 bg-ink-2/80 p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-2xl font-semibold tracking-tight">How much can PayCheck save you?</h3>
        <span className="tag-demo">Your numbers · illustrative</span>
      </div>
      <div className="mt-6 space-y-5">
        {SLIDERS.map((sl) => (
          <label key={sl.k} className="grid items-center gap-x-5 gap-y-2 sm:grid-cols-[260px_1fr_80px]">
            <span className="text-[15px] text-fg">{sl.label}</span>
            <input type="range" min={sl.min} max={sl.max} step={sl.step} value={v[sl.k]} aria-label={sl.label}
              onChange={(e) => setV({ ...v, [sl.k]: Number(e.target.value) })}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-cyan" />
            <span className="font-display text-[17px] font-semibold tabular-nums sm:text-right">{sl.fmt(v[sl.k])}</span>
          </label>
        ))}
      </div>
      <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Cargo value discussed on calls / month" value={inr(moving)} />
        <Stat label="Cargo at risk from fake calls / month" value={inr(atRisk)} tone="danger" />
        <Stat label="PayCheck cost / month" value={inr(cost)} />
        <Stat label="Saved with PayCheck / month" value={inr(saved)} tone="ok" big />
      </div>
      <p className="mt-5 text-[16px] text-fg">
        That's about <span className="font-semibold text-ok">{inr(saved * 12)}</span> a year saved
        {roi >= 1 && <>, or <span className="font-semibold text-cyan">₹{roi.toFixed(roi >= 10 ? 0 : 1)}</span> back for every ₹1 spent on checks</>}.
      </p>
      <p className="mt-2 text-xs text-fg-2/80">
        Assumes every cargo call gets one check and PayCheck stops the fake ones. The fake-call share and price are our assumptions, not Neural Defend's figures.
      </p>
    </div>
  );
}

function Stat({ label, value, tone, big }: { label: string; value: string; tone?: "ok" | "danger"; big?: boolean }) {
  return (
    <div className={`rounded-xl border p-4 ${big ? "border-ok/30 bg-ok/5" : "border-white/8 bg-white/[.03]"}`}>
      <p className="text-sm text-fg-2">{label}</p>
      <motion.p key={value} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }}
        className={`mt-1 font-display text-[clamp(22px,2.4vw,30px)] font-semibold tabular-nums tracking-tight ${tone === "ok" ? "text-ok" : tone === "danger" ? "text-danger" : ""}`}>
        {value}
      </motion.p>
    </div>
  );
}
