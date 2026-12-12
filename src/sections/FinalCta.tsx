import { lazy } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Lazy3D, Magnetic, Reveal, SplitHeading } from "../components/ui";
import GlobeFallback from "../components/GlobeFallback";

const GlobeCanvas = lazy(() => import("../three/GlobeCanvas"));

export default function FinalCta({ onDemo, onTeam }: { onDemo: () => void; onTeam: () => void }) {
  const reduce = useReducedMotion() ?? false;
  return (
    <section className="relative isolate overflow-hidden px-5 pb-32 pt-24 sm:px-8">
      <div aria-hidden className="bg-grid absolute inset-0 -z-20" />
      <div className="pointer-events-none absolute inset-x-0 top-[12%] -z-10 mx-auto h-[640px] max-w-[900px] opacity-90">
        <Lazy3D load={GlobeCanvas} props={{ variant: "cta" as const, still: reduce }} fallback={<GlobeFallback tint="#8B5CF6" />} className="h-full w-full" />
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[45%] bg-gradient-to-t from-ink via-ink/85 to-transparent" />
      <div className="container-x flex min-h-[640px] flex-col items-center justify-end text-center">
        <SplitHeading text={"Check before you pay. {Check before cargo moves.}"} className="h2 max-w-4xl" />
        <Reveal delay={0.15}><p className="lede mx-auto mt-6">One cloned call can send a truck or a container to the wrong place. PayCheck tells your team before it happens.</p></Reveal>
        <Reveal delay={0.25}>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Magnetic onClick={onDemo}>Book a 30-day pilot <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" /></Magnetic>
            <Magnetic variant="ghost" onClick={onTeam}>Talk to Our Team</Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
