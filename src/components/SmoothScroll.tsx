// Lenis smooth scrolling (skipped for reduced-motion users).
import { useEffect } from "react";
import Lenis from "lenis";

let lenis: Lenis | null = null;

export function scrollToHash(hash: string) {
  const el = document.querySelector(hash);
  if (!el) return;
  if (lenis) { lenis.resize(); lenis.scrollTo(el as HTMLElement, { offset: -72, duration: 1.4 }); }
  else (el as HTMLElement).scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", hash);
}

export default function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let raf = 0;
    const loop = (t: number) => { lenis?.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis?.destroy(); lenis = null; };
  }, []);
  useEffect(() => {
    const f = (e: Event) => scrollToHash((e as CustomEvent<string>).detail);
    window.addEventListener("scroll-to", f);
    return () => window.removeEventListener("scroll-to", f);
  }, []);
  return null;
}
