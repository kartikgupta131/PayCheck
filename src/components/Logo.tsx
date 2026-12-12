export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#00E5FF" /><stop offset="1" stopColor="#8B5CF6" /></linearGradient>
        </defs>
        <path d="M16 3 27 7.2v8.3c0 6.7-4.6 11.5-11 13.5C9.6 27 5 22.2 5 15.5V7.2z" fill="rgba(0,229,255,.08)" stroke="url(#lg)" strokeWidth="1.6" />
        <path d="M10 16h2.4l1.8-3.6 3.6 7.2 1.8-3.6H22" fill="none" stroke="#00E5FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-[15px] font-semibold tracking-[0.18em]">PAYCHECK</span>
        <span className="block font-mono text-[9px] tracking-[0.22em] text-fg-2">BY NEUROCALL · CONCEPT</span>
      </span>
    </span>
  );
}
