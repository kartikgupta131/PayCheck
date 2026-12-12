// Reusable UI pieces: reveal, split headings, magnetic buttons,
// tilt cards, counters, modal and the lazy 3D wrapper.
import {
  Suspense, useEffect, useRef, useState, type ComponentType, type ReactNode,
  type ButtonHTMLAttributes, type AnchorHTMLAttributes,
} from "react";
import { motion, useInView, useMotionValue, useSpring, useReducedMotion, AnimatePresence, animate } from "framer-motion";
import { X } from "lucide-react";
import { hasWebGL } from "../lib/webgl";
import { scrollToHash } from "./SmoothScroll";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Reveal({ children, delay = 0, y = 32, className = "" }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Heading whose words rise one by one through a mask. Wrap words to highlight in {}. */
export function SplitHeading({ text, className = "", as = "h2" }: { text: string; className?: string; as?: "h1" | "h2" }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const parts = text.split(/(\{[^}]+\}|\n)/).filter(Boolean);
  let i = 0;
  return (
    <Tag className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}>
      {parts.map((part, pi) => {
        if (part === "\n") return <br key={pi} />;
        const hi = part.startsWith("{");
        const words = (hi ? part.slice(1, -1) : part).split(" ").filter(Boolean);
        return words.map((w, wi) => {
          const idx = i++;
          return (
            <span key={`${pi}-${wi}`} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
              <motion.span
                className={`inline-block ${hi ? "text-gradient" : ""}`}
                variants={{ hidden: reduce ? {} : { y: "110%", rotate: 3 }, show: { y: 0, rotate: 0 } }}
                transition={{ duration: 1, delay: idx * 0.06, ease: EASE }}
              >
                {w}
              </motion.span>
              {" "}
            </span>
          );
        });
      })}
    </Tag>
  );
}

type BtnBase = { variant?: "primary" | "ghost"; children: ReactNode; className?: string };
const btnCls = (v: "primary" | "ghost") =>
  v === "primary"
    ? "bg-cyan text-ink shadow-[0_0_0_1px_rgba(0,229,255,.5),0_12px_40px_-10px_rgba(0,229,255,.7)] hover:shadow-[0_0_0_1px_rgba(0,229,255,.8),0_18px_60px_-10px_rgba(0,229,255,.9)]"
    : "glass text-fg hover:bg-white/10";

/** Button/link that leans toward the cursor. */
export function Magnetic({ variant = "primary", children, className = "", href, ...rest }:
  BtnBase & { href?: string } & ButtonHTMLAttributes<HTMLButtonElement> & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const ref = useRef<HTMLElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const reduce = useReducedMotion();
  const move = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.25);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  };
  const leave = () => { x.set(0); y.set(0); };
  const cls = `group relative inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold tracking-tight transition-[box-shadow,background-color] duration-300 ${btnCls(variant)} ${className}`;
  const inner = <span className="relative z-10 inline-flex items-center gap-2">{children}</span>;
  if (href) {
    const isHash = href.startsWith("#");
    return (
      <motion.a ref={ref as React.Ref<HTMLAnchorElement>} href={href} style={{ x, y }} onPointerMove={move} onPointerLeave={leave} className={cls}
        onClick={isHash ? (e) => { e.preventDefault(); scrollToHash(href); } : undefined}
        {...(isHash ? {} : { target: "_blank", rel: "noopener noreferrer" })}
        {...(rest as object)}>
        {inner}
      </motion.a>
    );
  }
  return (
    <motion.button ref={ref as React.Ref<HTMLButtonElement>} type="button" style={{ x, y }} onPointerMove={move} onPointerLeave={leave} className={cls} {...(rest as object)}>
      {inner}
    </motion.button>
  );
}

/** Card that tilts in 3D toward the cursor with a moving sheen. */
export function Tilt({ children, className = "", max = 8 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 160, damping: 16 });
  const ry = useSpring(0, { stiffness: 160, damping: 16 });
  const [glow, setGlow] = useState({ x: 50, y: 50, o: 0 });
  const reduce = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        ry.set((px - 0.5) * max * 2); rx.set(-(py - 0.5) * max * 2);
        setGlow({ x: px * 100, y: py * 100, o: 1 });
      }}
      onPointerLeave={() => { rx.set(0); ry.set(0); setGlow((g) => ({ ...g, o: 0 })); }}
      className={`relative [transform-style:preserve-3d] ${className}`}
    >
      {children}
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{ opacity: glow.o, background: `radial-gradient(420px circle at ${glow.x}% ${glow.y}%, rgba(0,229,255,.12), transparent 45%)` }} />
    </motion.div>
  );
}

/** Number that counts up when it scrolls into view. */
export function Counter({ value, prefix = "", suffix = "", decimals = 0 }: { value: number; prefix?: string; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const fmt = (n: number) => `${prefix}${n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
  useEffect(() => {
    if (!inView || !ref.current) return;
    if (reduce) { ref.current.textContent = fmt(value); return; }
    const c = animate(0, value, { duration: 1.8, ease: EASE, onUpdate: (v) => { if (ref.current) ref.current.textContent = fmt(v); } });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);
  return <span ref={ref}>{fmt(0)}</span>;
}

/** Accessible modal dialog. */
export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", key);
    setTimeout(() => panel.current?.focus(), 30);
    return () => { window.removeEventListener("keydown", key); prev?.focus(); };
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[90] flex items-end justify-center p-4 sm:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-ink/70 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            ref={panel} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1}
            className="glass glow-border relative w-full max-w-lg rounded-3xl bg-ink-2/90 p-7 outline-none"
            initial={{ y: 40, scale: 0.97, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: 30, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 grid size-9 place-items-center rounded-full text-fg-2 hover:bg-white/10 hover:text-fg">
              <X size={18} />
            </button>
            <h3 className="pr-10 font-display text-2xl font-semibold tracking-tight">{title}</h3>
            <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-fg-2">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Mounts a heavy 3D scene only when near the viewport and WebGL exists. */
export function Lazy3D<P extends object>({ load, props, fallback, className = "" }: {
  load: ComponentType<P>; props: P; fallback: ReactNode; className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { margin: "200px" });
  const [gl] = useState(() => (typeof window === "undefined" ? false : hasWebGL()));
  const Comp = load;
  return (
    <div ref={ref} className={className}>
      {gl && near ? <Suspense fallback={fallback}><Comp {...props} /></Suspense> : fallback}
    </div>
  );
}
