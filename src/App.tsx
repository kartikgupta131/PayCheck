import { useCallback, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ExternalLink } from "lucide-react";
import SmoothScroll from "./components/SmoothScroll";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Modal } from "./components/ui";
import Hero from "./sections/Hero";
import Problem from "./sections/Problem";
import NeuroCallDemo from "./sections/NeuroCallDemo";
import HowItWorks from "./sections/HowItWorks";
import Industries from "./sections/Industries";
import GlobalMap from "./sections/GlobalMap";
import Why from "./sections/Why";
import Benchmark from "./sections/Benchmark";
import FinalCta from "./sections/FinalCta";
import PayCheck from "./sections/PayCheck";
import WhoNeeds from "./sections/WhoNeeds";
import WhyNow from "./sections/WhyNow";
import Buy from "./sections/Buy";
import BusinessCase from "./sections/BusinessCase";
import VideoSlot from "./sections/VideoSlot";
import { INDUSTRIES, LINKS } from "./lib/data";
import { usePath, navigate } from "./lib/router";
import PageShell from "./components/PageShell";

type ModalKey = "demo" | "team" | "about" | "privacy" | `ind:${string}` | null;

export default function App() {
  const [modal, setModal] = useState<ModalKey>(null);
  const close = useCallback(() => setModal(null), []);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const path = usePath();
  const ind = modal?.startsWith("ind:") ? INDUSTRIES.find((i) => `ind:${i.key}` === modal) : undefined;

  return (
    <div className="noise">
      <SmoothScroll />
      <motion.div aria-hidden style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-cyan via-blue to-violet" />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-cyan focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>
      <Navbar onDemo={() => setModal("demo")} />
      <main id="main" key={path}>
        {path === "/network" ? (
          <PageShell title="Global Network" next={{ label: "Independent Proof", href: "/proof" }}>
            <GlobalMap />
          </PageShell>
        ) : path === "/proof" ? (
          <PageShell title="Independent Proof" next={{ label: "Try PayCheck", href: "/#paycheck" }}>
            <Benchmark />
          </PageShell>
        ) : path === "/business-case" ? (
          <PageShell title="Business case" next={{ label: "Independent Proof", href: "/proof" }}>
            <BusinessCase />
          </PageShell>
        ) : path === "/platform" ? (
          <PageShell title="Platform" next={{ label: "Independent Proof", href: "/proof" }}>
            <Problem />
            <NeuroCallDemo />
            <Industries onExplore={(k) => setModal(`ind:${k}`)} />
            <Why />
          </PageShell>
        ) : (
          <>
            <Hero onDemo={() => setModal("demo")} />
            <VideoSlot />
            <WhoNeeds />
            <PayCheck />
            <WhyNow />
            <HowItWorks />
            <Buy onPilot={() => setModal("demo")} />
            <FinalCta onDemo={() => setModal("demo")} onTeam={() => setModal("team")} />
          </>
        )}
      </main>
      <Footer onAbout={() => setModal("about")} onContact={() => setModal("team")} onPrivacy={() => setModal("privacy")} />

      <Modal open={modal === "demo"} onClose={close} title="Book a 30-day pilot">
        <p>PayCheck is a student concept built on Neural Defend's NeuroCall, so this site doesn't take bookings or collect your details.</p>
        <p>To start a real pilot on one desk, contact Neural Defend about NeuroCall. Or try PayCheck right here first.</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a href={LINKS.neuralDefend} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-cyan px-5 py-2.5 text-sm font-semibold text-ink">See NeuroCall on neuraldefend.com <ExternalLink size={14} /></a>
          <button type="button" onClick={() => { close(); setTimeout(() => navigate("/#paycheck"), 200); }} className="rounded-full border border-white/15 px-5 py-2.5 text-sm text-fg hover:bg-white/5">Try PayCheck</button>
        </div>
      </Modal>

      <Modal open={modal === "team"} onClose={close} title="Talk to our team">
        <p>We're a student team at The Next Bet hackathon in Tumkur, working on Neural Defend's go-to-market brief.</p>
        <p>Find us at our desk during the event. We'd love feedback on the freight and logistics use case.</p>
      </Modal>

      <Modal open={modal === "about"} onClose={close} title="About this concept">
        <p>Neural Defend's brief asked teams to find where a cloned voice costs someone the most money. This site explores freight and logistics as a market for NeuroCall.</p>
        <p>Detection results quoted (#1 of 28 in the Podonos benchmark) are Neural Defend's published figures. Features marked “Proposed” are our ideas, not current product capabilities.</p>
        <p>Not an official Neural Defend website.</p>
      </Modal>

      <Modal open={modal === "privacy"} onClose={close} title="Privacy">
        <p>This site collects no personal data, sets no cookies and has no forms. Nothing you do here is sent anywhere.</p>
        <p>The call simulation uses scripted sample data and does not record or process audio.</p>
      </Modal>

      <Modal open={!!ind} onClose={close} title={ind?.title ?? ""}>
        {ind && (<>
          <p>{ind.text}</p>
          <div className="rounded-2xl border border-danger/25 bg-danger/5 p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-danger">Fraud scenario</p>
            <p className="mt-1 text-fg">{ind.scenario}</p>
          </div>
          <div className="rounded-2xl border border-cyan/25 bg-cyan/5 p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">Potential NeuroCall application</p>
            <p className="mt-1 text-fg">{ind.fit}</p>
          </div>
          <p className="text-xs">Potential applications, not validated results. Priority: {ind.priority}.</p>
        </>)}
      </Modal>
    </div>
  );
}
