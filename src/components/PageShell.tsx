// Wrapper for the standalone pages (/network, /proof): back link + next page link.
import { useEffect, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { navigate } from "../lib/router";

type Props = { title: string; next: { label: string; href: string }; children: ReactNode };

export default function PageShell({ title, next, children }: Props) {
  useEffect(() => {
    const prev = document.title;
    document.title = `${title} · PayCheck by NeuroCall`;
    return () => { document.title = prev; };
  }, [title]);
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="pt-28">
      <div className="container-x px-5 sm:px-8">
        <a href="/" onClick={(e) => { e.preventDefault(); navigate("/"); }}
          className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-2 hover:text-cyan">
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" /> Back to home
        </a>
      </div>
      <div className="[&>section]:pt-10 md:[&>section]:pt-14">{children}</div>
      <div className="container-x px-5 pb-24 sm:px-8">
        <a href={next.href} onClick={(e) => { e.preventDefault(); navigate(next.href); }}
          className="glass group flex items-center justify-between gap-4 rounded-3xl p-7 transition-colors hover:bg-white/[.06]">
          <span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-2">Next</span>
            <span className="mt-1 block font-display text-2xl font-semibold tracking-tight sm:text-3xl">{next.label}</span>
          </span>
          <ArrowRight className="shrink-0 text-cyan transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </motion.div>
  );
}
