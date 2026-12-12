import { motion, useReducedMotion } from "framer-motion";
import { AudioWaveform, PlugZap, ShieldCheck, UserCheck } from "lucide-react";
import { STEPS } from "../lib/data";
import { Reveal, SplitHeading } from "../components/ui";

const ICONS = [PlugZap, AudioWaveform, UserCheck, ShieldCheck];

export default function HowItWorks() {
  const reduce = useReducedMotion();
  return (
    <section id="how" className="section">
      <div className="container-x">
        <Reveal><p className="eyebrow">How it works</p></Reveal>
        <SplitHeading text={"Four steps, {one signal.}"} className="h2 mt-5" />
        <div className="relative mt-16">
          {/* glowing connector (horizontal on desktop, vertical on mobile) */}
          <div aria-hidden className="absolute left-[27px] top-0 h-full w-px bg-white/8 lg:left-0 lg:right-0 lg:top-[27px] lg:h-px lg:w-full" />
          <motion.div aria-hidden className="absolute left-[27px] top-0 w-px origin-top bg-gradient-to-b from-cyan via-blue to-violet shadow-[0_0_16px_#00E5FF] lg:hidden"
            initial={{ height: 0 }} whileInView={{ height: "100%" }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 2, ease: "easeInOut" }} />
          <motion.div aria-hidden className="absolute top-[27px] hidden h-px origin-left bg-gradient-to-r from-cyan via-blue to-violet shadow-[0_0_16px_#00E5FF] lg:block"
            initial={{ width: 0 }} whileInView={{ width: "100%" }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 2, ease: "easeInOut" }} />
          {!reduce && (
            <motion.span aria-hidden className="absolute top-[24px] hidden size-[7px] rounded-full bg-white shadow-[0_0_14px_#00E5FF] lg:block"
              animate={{ left: ["0%", "100%"] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }} />
          )}
          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((s, i) => {
              const Icon = ICONS[i];
              return (
                <motion.li key={s.n} className="relative pl-20 lg:pl-0"
                  initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.35, ease: [0.16, 1, 0.3, 1] }}>
                  <div className="absolute left-0 top-0 lg:relative">
                    <div className="glass glow-border relative grid size-14 place-items-center rounded-2xl text-cyan">
                      <motion.span animate={reduce ? {} : { scale: [1, 1.12, 1] }} transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.6 }}>
                        <Icon size={22} />
                      </motion.span>
                      <span className="absolute inset-0 -z-10 rounded-2xl bg-cyan/20 blur-xl" />
                    </div>
                  </div>
                  <p className="font-mono text-[11px] tracking-[0.2em] text-fg-2 lg:mt-7">STEP {s.n}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-fg-2">{s.text}</p>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
