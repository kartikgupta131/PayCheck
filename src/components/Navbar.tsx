import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV } from "../lib/data";
import { Logo } from "./Logo";
import { Magnetic } from "./ui";
import { navigate, usePath } from "../lib/router";

export default function Navbar({ onDemo }: { onDemo: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const path = usePath();
  const go = (href: string) => { setOpen(false); setTimeout(() => navigate(href), open ? 250 : 0); };
  const active = (href: string) => !href.includes("#") && href === path;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <motion.nav
        initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className={`mx-auto flex h-16 max-w-[1240px] items-center justify-between rounded-2xl px-4 transition-all duration-500 sm:px-5 ${scrolled ? "glass bg-ink/70" : "border border-transparent"}`}
        aria-label="Main"
      >
        <a href="/" onClick={(e) => { e.preventDefault(); go("/"); }} aria-label="Home"><Logo /></a>
        <ul className="hidden items-center gap-0.5 xl:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href} onClick={(e) => { e.preventDefault(); go(n.href); }}
                aria-current={active(n.href) ? "page" : undefined}
                className={`relative rounded-full px-3 py-2 text-[13.5px] transition-colors hover:text-fg after:absolute after:inset-x-3 ${active(n.href) ? "text-cyan after:scale-x-100" : "text-fg-2"} after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-cyan after:transition-transform after:duration-300 hover:after:scale-x-100`}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <span className="hidden sm:block"><Magnetic className="h-10 px-5 text-sm" onClick={onDemo}>Book a pilot</Magnetic></span>
          <button type="button" className="grid size-10 place-items-center rounded-full text-fg xl:hidden" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="glass mx-auto mt-2 max-w-[1240px] rounded-2xl !bg-ink/95 p-3 xl:hidden"
          >
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={(e) => { e.preventDefault(); go(n.href); }}
                className={`block rounded-xl px-4 py-3 font-display text-lg hover:bg-white/5 ${active(n.href) ? "text-cyan" : ""}`}>{n.label}</a>
            ))}
            <button type="button" onClick={() => { setOpen(false); onDemo(); }} className="mt-2 w-full rounded-xl bg-cyan px-4 py-3 font-semibold text-ink">Book a pilot</button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
