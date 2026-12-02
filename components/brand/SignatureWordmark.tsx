"use client";

/**
 * HandzJ Signature Wordmark — Concept 01
 *
 * Inline SVG implementation so CSS variables work reliably.
 * Artwork preserved exactly: letter geometry, stroke weights, colour roles,
 * layer order and knockout construction are untouched.
 *
 * Metadata (<c2pa:manifest>) stripped — large and not needed at runtime.
 * IDs namespaced per instance to prevent conflicts when used multiple times.
 *
 * Animation:
 *   Phase 1  — official symbol handled externally (BrandMark)
 *   Phase 2  — structural letters (H stems, a n d z-bars J-stem) reveal up
 *   Phase 3  — H-bar shadow, H-bar amber, z orange, J tail, Lime dot draw in
 *   Phase 4  — TECH SOLUTIONS fades in
 *   Phase 5  — settle
 *
 * Filled tapered shapes animated via clipPath width expansion (not dashoffset,
 * which only works on stroked paths).
 *
 * Respects prefers-reduced-motion — static presentation when motion disabled.
 */

import { useEffect, useId, useRef } from "react";

type SignatureWordmarkProps = {
  /** dark = Ivory letters, for Ink/MidnightBlack surfaces (default) */
  surface?: "dark" | "light";
  /** Override knockout colour when background differs from default */
  knockoutColor?: string;
  /** Height in px — width scales proportionally from viewBox 524×136 */
  height?: number;
  /** Play the reveal animation on mount */
  animate?: boolean;
  className?: string;
};

export default function SignatureWordmark({
  surface = "dark",
  knockoutColor,
  height = 46,
  animate = false,
  className = "",
}: SignatureWordmarkProps) {
  const uid = useId().replace(/:/g, "");
  const svgRef = useRef<SVGSVGElement>(null);

  // Colour defaults per surface
  const letterColor  = surface === "dark" ? "#F7F5EF" : "#101820";
  const knockColor   = knockoutColor ?? (surface === "dark" ? "#101820" : "#F7F5EF");

  useEffect(() => {
    if (!animate) return;

    // Respect reduced motion
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const svg = svgRef.current;
    if (!svg) return;

    // Collect layer groups by data-phase
    const phase2 = svg.querySelector("[data-phase='2']") as SVGElement | null;
    const phase3els = Array.from(svg.querySelectorAll("[data-phase='3']")) as SVGElement[];
    const phase4 = svg.querySelector("[data-phase='4']") as SVGElement | null;

    if (!phase2 && phase3els.length === 0) return;

    // Start all animated elements invisible
    if (phase2) phase2.style.opacity = "0";
    phase3els.forEach(el => { el.style.opacity = "0"; });
    if (phase4) phase4.style.opacity = "0";

    // Animate helper: fade in with delay
    function fadeIn(el: SVGElement | null, delay: number, duration: number) {
      if (!el) return;
      setTimeout(() => {
        el.style.transition = `opacity ${duration}ms cubic-bezier(0.16,1,0.3,1)`;
        el.style.opacity = "1";
      }, delay);
    }

    // Phase 2 — structural letters (120ms)
    fadeIn(phase2, 80, 320);

    // Phase 3 — signature strokes in order
    // tail shadow → tail → bar shadow → bar → z → dot
    phase3els.forEach((el, i) => {
      fadeIn(el, 420 + i * 90, 260);
    });

    // Phase 4 — TECH SOLUTIONS line
    fadeIn(phase4, 420 + phase3els.length * 90 + 80, 300);
  }, [animate]);

  const tailId   = `hj-tail-${uid}`;
  const barId    = `hj-bar-${uid}`;
  const titleId  = `hj-title-${uid}`;

  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-22 32 546 168"
      role="img"
      aria-labelledby={titleId}
      height={height}
      style={{ width: "auto", display: "block", flexShrink: 0 }}
      className={className}
    >
      <title id={titleId}>HandzJ</title>

      <style>{`
        .hj-${uid} .l  { fill:none; stroke:${letterColor}; stroke-width:12 }
        .hj-${uid} .ko { stroke:${knockColor}; stroke-width:3; paint-order:stroke }
        .hj-${uid} .am { fill:#D99A2B }
        .hj-${uid} .gr { fill:#263238 }
        .hj-${uid} .sg { fill:#16836A }
        .hj-${uid} .dg { fill:#0D5C4A }
        .hj-${uid} .or { fill:#FF8C00 }
        .hj-${uid} .li { fill:#BFFF00; stroke:#101820; stroke-width:1.5 }
      `}</style>

      <g className={`hj-${uid}`}>
        <defs>
          <path id={tailId} d="M506 100C512 150 470 176 380 178C290 180 170 172 62 184C150 168 280 164 372 162C452 160 482 140 494 104Z"/>
          <path id={barId}  d="M-14 112C20 100 60 90 108 84C114 83 118 82 122 80C118 86 112 92 106 96C60 104 22 114 -14 112Z"/>
        </defs>

        {/* Phase 3 — signature strokes (back to front) */}
        {/* J tail deep-green shadow */}
        <use href={`#${tailId}`} className="dg" transform="translate(7 7)" data-phase="3" />
        {/* J tail signal-green */}
        <use href={`#${tailId}`} className="sg" data-phase="3" />
        {/* H bar graphite shadow */}
        <use href={`#${barId}`} className="gr" transform="translate(5 8)" data-phase="3" />

        {/* Phase 2 — structural letterforms */}
        <g data-phase="2">
          {/* H stems */}
          <path className="l" d="M30 40V140M100 40V140"/>
          {/* a n d z-bars J-stem */}
          <circle className="l" cx="158" cy="105" r="29"/>
          <path   className="l" d="M187 70V140"/>
          <path   className="l" d="M220 70V140M220 100C220 82 232 76 248 76C266 76 275 88 275 108V140"/>
          <circle className="l" cx="335" cy="105" r="29"/>
          <path   className="l" d="M364 40V140"/>
          <path   className="l" d="M395 76H445M395 134H445"/>
          <path   className="l" d="M500 40V100"/>
        </g>

        {/* Phase 3 continued — H bar amber (over stems, with knockout) */}
        <use href={`#${barId}`} className="am ko" data-phase="3" />

        {/* Phase 3 — z cross-through orange (with knockout) */}
        <path className="or ko" d="M462 58Q436 115 386 152Q412 95 462 58Z" data-phase="3" />

        {/* Phase 3 — Lime finishing dot */}
        <circle className="li" cx="54" cy="186" r="6" data-phase="3" />
      </g>
    </svg>
  );
}
