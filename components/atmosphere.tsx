// Fixed full-viewport backdrop. Day and night layers are both always
// rendered; the .dark class crossfades between them so toggling theme
// feels like day turning to night rather than a background-color swap.
// Pure CSS — no JS, no cursor tracking, negligible perf cost.

const STAR_COUNT = 46;

// Deterministic pseudo-random so the star field is stable across every
// build/render instead of reshuffling on each static export.
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

const stars = Array.from({ length: STAR_COUNT }, (_, i) => {
  const top = seededRandom(i * 12.9898) * 100;
  const left = seededRandom(i * 78.233 + 1) * 100;
  const size = 1 + seededRandom(i * 37.719 + 2) * 1.6;
  const delay = seededRandom(i * 4.671 + 3) * 5;
  const maxOpacity = 0.4 + seededRandom(i * 91.345 + 4) * 0.5;
  return { top, left, size, delay, maxOpacity };
});

export function Atmosphere() {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden">
      <div className="atmosphere-day absolute inset-0" />
      <div className="atmosphere-night absolute inset-0">
        {stars.map((s, i) => (
          <span
            key={i}
            className="star-dot"
            style={{
              top: `${s.top}%`,
              left: `${s.left}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: `${s.delay}s`,
              "--star-max": s.maxOpacity,
            } as React.CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}
