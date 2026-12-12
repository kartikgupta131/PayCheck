// Shown while the 3D globe loads, or instead of it when WebGL is unavailable.
export default function GlobeFallback({ tint = "#00E5FF" }: { tint?: string }) {
  return (
    <div className="relative grid h-full w-full place-items-center" aria-hidden>
      <div className="relative aspect-square w-[70%] max-w-[560px] rounded-full"
        style={{
          background: `radial-gradient(circle at 35% 30%, ${tint}33, transparent 55%), radial-gradient(circle, #071421 60%, #05070b 72%)`,
          boxShadow: `0 0 120px -20px ${tint}66, inset 0 0 60px ${tint}22`,
        }}>
        <div className="absolute inset-0 rounded-full opacity-60"
          style={{ backgroundImage: `radial-gradient(${tint} 1px, transparent 1.4px)`, backgroundSize: "14px 14px", maskImage: "radial-gradient(circle, #000 55%, transparent 70%)" }} />
        <div className="absolute -inset-[12%] rounded-full border border-cyan/20" />
      </div>
    </div>
  );
}
