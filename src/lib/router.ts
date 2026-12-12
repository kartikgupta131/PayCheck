// Tiny path router (no library). Pages: "/", "/network", "/proof".
import { useEffect, useState } from "react";

export function usePath() {
  const [path, setPath] = useState(currentPath);
  useEffect(() => {
    const f = () => setPath(currentPath());
    window.addEventListener("popstate", f);
    window.addEventListener("navigate", f);
    return () => { window.removeEventListener("popstate", f); window.removeEventListener("navigate", f); };
  }, []);
  return path;
}

function currentPath() {
  const base = import.meta.env.BASE_URL;
  const pathname = window.location.pathname;
  const path = base !== "/" && pathname.startsWith(base)
    ? `/${pathname.slice(base.length)}`
    : pathname;
  return path === "" ? "/" : path;
}

/** Go to a page ("/proof") or to a section on the home page ("/#how"). */
export function navigate(to: string) {
  const [path, hash] = to.split("#");
  const target = path || "/";
  const base = import.meta.env.BASE_URL;
  const destination = `${base === "/" ? "" : base.slice(0, -1)}${target}`;
  if (window.location.pathname !== destination) {
    history.pushState(null, "", destination + (hash ? `#${hash}` : ""));
    window.dispatchEvent(new Event("navigate"));
    window.scrollTo(0, 0);
  }
  // wait for the home page to render (two frames + a beat) before scrolling to the section
  if (hash) setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(() =>
    window.dispatchEvent(new CustomEvent("scroll-to", { detail: `#${hash}` })))), 250);
  else window.scrollTo({ top: 0 });
}
