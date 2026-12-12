// Shows your 60–90 s video only if public/media/paycheck-video.mp4 exists.
// No file = this section doesn't appear at all (no empty placeholder).
import { useEffect, useState } from "react";
import { Reveal, SplitHeading } from "../components/ui";

const SRC = "/media/paycheck-video.mp4";

export default function VideoSlot() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    fetch(SRC, { method: "HEAD" })
      .then((r) => setOk(r.ok && (r.headers.get("content-type") ?? "").startsWith("video")))
      .catch(() => setOk(false));
  }, []);
  if (!ok) return null;
  return (
    <section id="video" className="section !pt-0">
      <div className="container-x">
        <Reveal><p className="eyebrow">Watch · 60 seconds</p></Reveal>
        <SplitHeading text={"One call. {One container.}"} className="h2 mt-5 max-w-3xl" />
        <Reveal delay={0.1}>
          <video className="glass mt-10 aspect-video w-full rounded-3xl object-cover" src={SRC} controls playsInline preload="metadata" />
        </Reveal>
      </div>
    </section>
  );
}
