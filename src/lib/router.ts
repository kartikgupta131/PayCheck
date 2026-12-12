// Tiny path router (no library). Pages: "/", "/network", "/proof".
import { useEffect, useState } from "react";

export function usePath() {
  const [path, setPath] = useState(() => window.location.pathname);
  useEffect(() => {
    const f = () => setPath(window.location.pathname);
    window.addEventListener("popstate", f);
    window.addEventListener("navigate", f);
    return () => { window.removeEventListener("popstate", f); window.removeEventListener("navigate", f); };
  }, []);
  return path;
}

/** Go to a page ("/proof") or to a section on the home page ("/#how"). */
export function navigate(to: string) {
  const [path, hash] = to.split("#");
  const target = path || "/";
  if (window.location.pathname !== target) {
    history.pushState(null, "", target + (hash ? `#${hash}` : ""));
    window.dispatchEvent(new Event("navigate"));
    window.scrollTo(0, 0);
  }
  // wait for the home page to render (two frames + a beat) before scrolling to the section
  if (hash) setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(() =>
    window.dispatchEvent(new CustomEvent("scroll-to", { detail: `#${hash}` })))), 250);
  else window.scrollTo({ top: 0 });
}
