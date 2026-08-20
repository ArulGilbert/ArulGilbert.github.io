"use client";

import * as React from "react";

// Illustrated hero backdrop — low-poly day/night scene, a trail-path
// margin with a small walking mascot. The SVG scenes below are a
// built-in fallback; if /public/hero-light.png or /public/hero-dark.png
// exist, they render on top automatically (and fall back to the SVG if
// either file is missing — no code changes needed either way). The real
// hero-light.png is a 3:2 landscape illustration, so the frame matches
// that ratio rather than a portrait crop.

export function HeroScene() {
  const [dayFailed, setDayFailed] = React.useState(false);
  const [nightFailed, setNightFailed] = React.useState(false);

  return (
    <div className="relative aspect-[3/2] w-full max-w-md" aria-hidden>
      {/* Day layer */}
      <svg
        viewBox="0 0 440 440"
        preserveAspectRatio="none"
        className="absolute inset-0 rounded-2xl opacity-100 shadow-2xl transition-opacity duration-700 dark:opacity-0"
      >
        <defs>
          <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#BFE3F5" />
            <stop offset="100%" stopColor="#EAF6EC" />
          </linearGradient>
          <filter id="sunGlow"><feGaussianBlur stdDeviation="10" /></filter>
        </defs>
        <rect width="440" height="440" fill="url(#skyDay)" />
        <ellipse cx="90" cy="80" rx="46" ry="18" fill="#FFFFFF" opacity="0.55" />
        <ellipse cx="150" cy="60" rx="30" ry="13" fill="#FFFFFF" opacity="0.4" />
        <circle cx="350" cy="75" r="50" fill="#F4B93E" opacity="0.25" filter="url(#sunGlow)" />
        <circle cx="350" cy="75" r="30" fill="#F4B93E" />
        <polygon points="0,260 90,190 180,250 260,170 340,240 440,200 440,440 0,440" fill="#9AD1AE" />
        <polygon points="0,305 70,245 160,295 250,225 340,285 440,255 440,440 0,440" fill="#6FBE8A" />
        <polygon points="0,345 60,305 150,340 240,295 330,335 440,315 440,440 0,440" fill="#3FA34D" />
        {[70, 150, 260, 360].map((x, i) => (
          <g key={i} transform={`translate(${x} ${330 + (i % 2) * 10})`}>
            <polygon points="0,0 10,-26 20,0" fill="#2F7A46" />
            <rect x="8" y="0" width="4" height="6" fill="#5B4632" />
          </g>
        ))}
      </svg>

      {/* Night layer */}
      <svg
        viewBox="0 0 440 440"
        preserveAspectRatio="none"
        className="absolute inset-0 rounded-2xl opacity-0 shadow-2xl transition-opacity duration-700 dark:opacity-100"
      >
        <defs>
          <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#12162c" />
            <stop offset="100%" stopColor="#262c52" />
          </linearGradient>
          <mask id="moonMask">
            <rect width="440" height="440" fill="white" />
            <circle cx="364" cy="68" r="26" fill="black" />
          </mask>
        </defs>
        <rect width="440" height="440" fill="url(#skyNight)" />
        {[
          [40, 40, 1.2], [90, 100, 0.9], [180, 55, 1], [230, 130, 0.8],
          [300, 45, 1.1], [380, 110, 0.9], [130, 150, 0.7], [260, 90, 0.8],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="#F5F1E3" opacity="0.85" />
        ))}
        <circle cx="350" cy="75" r="29" fill="#EDE6C2" mask="url(#moonMask)" />
        <polygon points="0,345 60,305 150,340 240,295 330,335 440,315 440,440 0,440" fill="#1c2142" />
        {[20, 70, 130, 190, 250, 310, 370].map((x, i) => {
          const h = 30 + ((i * 37) % 55);
          return <rect key={i} x={x} y={380 - h} width="34" height={h} fill="#0d1120" />;
        })}
        {[[34, 350], [82, 330], [204, 340], [326, 320], [384, 300]].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="5" height="5" fill="#F4B93E" opacity="0.8" />
        ))}
      </svg>

      {!dayFailed && (
        <img
          src="/hero-light.png"
          alt=""
          onError={() => setDayFailed(true)}
          className="absolute inset-0 h-full w-full rounded-2xl object-cover opacity-100 shadow-2xl transition-opacity duration-700 dark:opacity-0"
        />
      )}
      {!nightFailed && (
        <img
          src="/hero-dark.png"
          alt=""
          onError={() => setNightFailed(true)}
          className="absolute inset-0 h-full w-full rounded-2xl object-cover opacity-0 shadow-2xl transition-opacity duration-700 dark:opacity-100"
        />
      )}

    </div>
  );
}

export function TrailPath() {
  const [mascotFailed, setMascotFailed] = React.useState(false);

  return (
    <div className="pointer-events-none absolute -left-14 top-6 hidden h-[26rem] w-14 xl:block" aria-hidden>
      <svg viewBox="0 0 60 480" className="h-full w-full">
        <path
          d="M30 0 L30 60 L14 100 L30 150 L44 210 L28 270 L34 340 L20 400 L30 460"
          fill="none"
          className="trail-line"
          strokeWidth="1.5"
          strokeDasharray="3 6"
          strokeLinecap="round"
        />
        {[60, 150, 270, 400].map((y, i) => (
          <circle key={i} cx={i % 2 === 0 ? 30 : 28} cy={y} r="2.5" className="trail-dot" />
        ))}
        <g transform="translate(18 40)" opacity="0.8">
          <polygon points="0,10 5,-10 10,10" className="trail-dot" />
        </g>
      </svg>
      {!mascotFailed && (
        <img
          src="/mascot-full.png"
          alt=""
          onError={() => setMascotFailed(true)}
          className="absolute -bottom-2 left-1/2 w-10 -translate-x-1/2 object-contain"
        />
      )}
    </div>
  );
}
