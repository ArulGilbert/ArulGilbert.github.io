// A thin elevation-profile line used as a section divider — the trekking/
// exploration motif rendered as texture rather than literal mountain art.

export function TrailDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`container ${className}`} aria-hidden>
      <svg
        viewBox="0 0 400 28"
        preserveAspectRatio="none"
        className="h-6 w-full opacity-70"
        fill="none"
      >
        <path
          className="trail-line"
          d="M0 20 L40 20 L64 8 L92 16 L120 6 L150 18 L184 12 L220 20 L256 4 L292 14 L330 9 L364 19 L400 15"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="256" cy="4" r="2.5" className="trail-dot" />
      </svg>
    </div>
  );
}
