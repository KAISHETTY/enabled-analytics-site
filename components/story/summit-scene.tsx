import * as React from "react"
import { cn } from "@/lib/utils"

/** Same outline as the site's Cloud, so the scene matches the sky clouds around it. */
const CLOUD = "M38 98c-19 0-32-12-32-28 0-15 12-27 28-28 3-19 19-33 39-33 13 0 25 6 32 16 6-5 14-8 22-8 18 0 33 13 35 30h2c17 0 30 12 30 26s-13 25-30 25H38z"

/** Soft edges so the ridge melts into whatever sky or card sits behind it, instead of ending in a box. */
const EDGE_FADE: React.CSSProperties = {
  maskImage: "linear-gradient(to right, transparent, black 14%, black 86%, transparent), linear-gradient(to bottom, black 78%, transparent)",
  maskComposite: "intersect",
  WebkitMaskImage: "linear-gradient(to right, transparent, black 14%, black 86%, transparent), linear-gradient(to bottom, black 78%, transparent)",
  WebkitMaskComposite: "source-in",
}

/**
 * Brand illustration that replaces the longhorn mascot (leadership, Dec 2026: no character or avatar).
 * A trail climbs to a summit flag carrying the Enabled Analytics cloud mark, a nod to Salesforce Summit
 * Partner status. Pure SVG + CSS: no video, no JavaScript. The trail draws once and the flag waves gently;
 * both stop under prefers-reduced-motion (see globals.css).
 */
export function SummitScene({ className, id = "summit" }: { className?: string; id?: string }) {
  const safe = id.replace(/[^a-zA-Z0-9-]/g, "")
  const g = (n: string) => `${safe}-${n}`
  return (
    <svg viewBox="0 0 480 340" className={cn("block h-auto w-full", className)} style={EDGE_FADE} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={g("peak")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-brand-500)" />
          <stop offset="1" stopColor="var(--color-brand-700)" />
        </linearGradient>
        <linearGradient id={g("ridge")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-brand-200)" />
          <stop offset="1" stopColor="var(--color-brand-100)" />
        </linearGradient>
        <linearGradient id={g("shade")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="white" stopOpacity="0.16" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id={g("trail")}>
          <path className="summit-trail" d="M118 330 C 170 300, 150 268, 196 246 S 250 214, 226 184 S 236 132, 262 112 S 268 82, 268 70" fill="none" stroke="white" strokeWidth="10" strokeLinecap="round" />
        </mask>
      </defs>

      {/* Back ridge */}
      <path d="M0 340 L0 250 L70 196 L118 226 L176 150 L226 200 L300 136 L372 190 L420 160 L480 206 L480 340 Z" fill={`url(#${g("ridge")})`} />

      {/* Main summit */}
      <path d="M30 340 L150 196 L196 224 L268 70 L340 178 L372 160 L456 340 Z" fill={`url(#${g("peak")})`} />
      {/* Sunlit face */}
      <path d="M268 70 L232 148 L250 166 L222 214 L196 224 L150 196 L30 340 L120 340 L210 250 L246 232 L268 70 Z" fill={`url(#${g("shade")})`} />
      {/* Snow caps */}
      <path d="M268 70 L243 124 L258 116 L270 130 L284 114 L300 124 Z" fill="white" />
      <path d="M150 196 L132 218 L146 214 L156 224 L170 208 Z" fill="white" opacity="0.9" />

      {/* Trail to the top: dashed line revealed by the drawing mask */}
      <path
        d="M118 330 C 170 300, 150 268, 196 246 S 250 214, 226 184 S 236 132, 262 112 S 268 82, 268 70"
        fill="none"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="2 9"
        mask={`url(#${g("trail")})`}
      />

      {/* Summit flag with the cloud mark */}
      <line x1="268" y1="72" x2="268" y2="14" stroke="var(--color-ink)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="268" cy="13" r="3.5" fill="var(--color-brand-400)" />
      <g className="animate-flag motion-reduce:animate-none" style={{ transformBox: "fill-box", transformOrigin: "left center" }}>
        <path d="M269 16 C 290 12, 304 22, 326 18 L326 54 C 304 58, 290 48, 269 52 Z" fill="white" stroke="var(--color-brand-200)" strokeWidth="1.5" />
        <path
          d="M285 44c-3.4 0-5.6-2.3-5.6-5.1 0-2.6 2.1-4.6 4.8-4.8.5-3.1 3.3-5.2 6.6-5.2 2.9 0 5.4 1.7 6.4 4.2 3.5.1 6.4 2.6 6.4 5.6 0 2.9-2.6 5.3-5.8 5.3H285z"
          fill="var(--color-brand-500)"
        />
        <circle cx="288.5" cy="39" r="1.3" fill="white" />
        <circle cx="296" cy="39" r="1.3" fill="white" />
      </g>

      {/* Foreground clouds */}
      <g transform="translate(-26 262) scale(0.78)" opacity="0.95">
        <path d={CLOUD} fill="white" />
      </g>
      <g transform="translate(300 270) scale(0.9)">
        <path d={CLOUD} fill="white" />
      </g>
      <g transform="translate(372 96) scale(0.34)" opacity="0.85">
        <path d={CLOUD} fill="white" />
      </g>
    </svg>
  )
}
