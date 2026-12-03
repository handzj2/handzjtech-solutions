"use client";

/**
 * AnimatedLogo — the HandzJ compact logo with a real SVG draw animation.
 *
 * Animation sequence (matches the favicon tab sequence):
 *   Phase 1 (0-300ms)   Symbol: H green slab reveals upward
 *   Phase 2 (200-500ms) Symbol: J silver bracket slides down
 *   Phase 3 (350-600ms) Divider line grows down
 *   Phase 4 (400-700ms) Wordmark: H, A, N, D, Z wipe in left-to-right
 *   Phase 5 (600-800ms) Wordmark: J drops with green colour
 *   Phase 6 (750-950ms) Amber dot pops with scale burst
 *   Phase 7 (900ms+)    Settled — no more motion
 *
 * Uses clipPath animation (translateY reveal) on each shape group.
 * Falls back to immediate full visibility when prefers-reduced-motion.
 * Plays once per session (sessionStorage flag).
 *
 * After first play, renders the static <img> for performance.
 */

import { useEffect, useId, useState } from "react";
import Image from "next/image";

type AnimatedLogoProps = {
  /** px height of the logo */
  height?: number;
  className?: string;
  /** Force animation even if already played */
  forceAnimate?: boolean;
};

const SESSION_KEY = "hj-logo-animated";

export default function AnimatedLogo({
  height = 40,
  className = "",
  forceAnimate = false,
}: AnimatedLogoProps) {
  const uid = useId().replace(/:/g, "");
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { setDone(true); return; }

    const played = sessionStorage.getItem(SESSION_KEY);
    if (played && !forceAnimate) { setDone(true); return; }

    sessionStorage.setItem(SESSION_KEY, "1");
    setShouldAnimate(true);

    // After animation completes, switch to static img
    const t = setTimeout(() => setDone(true), 1200);
    return () => clearTimeout(t);
  }, [forceAnimate]);

  // After animation, render static image for performance
  if (done) {
    return (
      <Image
        src="/brand/handzj-logo-compact-on-dark.svg"
        alt="HandzJ Tech Solutions"
        width={4845}
        height={1166}
        style={{ height, width: "auto" }}
        className={`object-contain object-left ${className}`}
        priority
      />
    );
  }

  if (!shouldAnimate) return null;

  /*
   * Inline SVG with clip-path animations.
   *
   * The compact logo viewBox: -62.46 -62.46 4844.73 1165.92
   *
   * Layer breakdown:
   *   g#sym  — HJ symbol (3 paths: H green, J bracket top, J foot)
   *   rect#div — green divider line
   *   g#wm   — wordmark (H,A,N,D,Z ivory + J green + amber dot)
   *
   * Each group is wrapped in a clipPath that reveals via translateY.
   */

  const c = (id: string) => `${id}-${uid}`;

  const style = `
    @keyframes ${c("reveal-up")} {
      0%   { transform: translateY(100%); }
      100% { transform: translateY(0); }
    }
    @keyframes ${c("reveal-down")} {
      0%   { transform: translateY(-30px); opacity: 0; }
      100% { transform: translateY(0);     opacity: 1; }
    }
    @keyframes ${c("wipe-right")} {
      0%   { transform: translateX(-100%); }
      100% { transform: translateX(0); }
    }
    @keyframes ${c("dot-pop")} {
      0%   { transform: scale(0);   opacity: 0; }
      60%  { transform: scale(1.4); opacity: 1; }
      100% { transform: scale(1);   opacity: 1; }
    }
    @keyframes ${c("j-drop")} {
      0%   { transform: translateY(-40px); opacity: 0; }
      100% { transform: translateY(0);     opacity: 1; }
    }

    #${c("h-green")}    { animation: ${c("reveal-up")}   0.32s cubic-bezier(0.16,1,0.3,1) 0ms    both; }
    #${c("j-silver")}   { animation: ${c("reveal-down")} 0.30s cubic-bezier(0.16,1,0.3,1) 200ms  both; }
    #${c("j-foot")}     { animation: ${c("reveal-down")} 0.28s cubic-bezier(0.16,1,0.3,1) 240ms  both; }
    #${c("divider")}    { animation: ${c("reveal-up")}   0.22s cubic-bezier(0.16,1,0.3,1) 300ms  both; }
    #${c("wm-letters")} { animation: ${c("wipe-right")}  0.35s cubic-bezier(0.16,1,0.3,1) 380ms  both; }
    #${c("wm-j")}       { animation: ${c("j-drop")}      0.28s cubic-bezier(0.16,1,0.3,1) 580ms  both; }
    #${c("wm-dot")}     { animation: ${c("dot-pop")}     0.30s cubic-bezier(0.16,1,0.3,1) 720ms  both; }

    /* Clip wrappers */
    .${c("clip-h")} { overflow: hidden; }
    .${c("clip-wm")} { overflow: hidden; }
  `;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-62.46 -62.46 4844.73 1165.92"
      style={{ height, width: "auto" }}
      className={`block object-contain object-left ${className}`}
      aria-label="HandzJ Tech Solutions"
      role="img"
    >
      <style>{style}</style>

      {/* Clip paths for reveal animations */}
      <defs>
        <clipPath id={c("cp-h")}>
          <rect x="-100" y="-100" width="1000" height="1300" />
        </clipPath>
        <clipPath id={c("cp-j")}>
          <rect x="-100" y="-100" width="1000" height="1300" />
        </clipPath>
        <clipPath id={c("cp-wm")}>
          <rect x="1200" y="-100" width="3700" height="1300" />
        </clipPath>
      </defs>

      {/* ── HJ Symbol ── */}
      <g transform="translate(0 35)">
        <g transform="translate(0 0) scale(1.61477) translate(-35 -35)">
          {/* H green slab — reveals upward */}
          <g clipPath={`url(#${c("cp-h")})`}>
            <g id={c("h-green")}>
              <path
                d="M35 100A65 65 0 0 1 100 35H135V185H480A65 65 0 0 1 545 250V365A65 65 0 0 1 480 430H450V285H135V470A60 60 0 0 1 75 530H35Z"
                fill="#019765"
              />
            </g>
          </g>
          {/* J bracket top — drops in */}
          <g id={c("j-silver")}>
            <path
              d="M345 150L470 35H655A35 35 0 0 1 690 70V495A35 35 0 0 1 655 530H450V470H590V95H455V150Z"
              fill="#E3E5E7"
            />
          </g>
          {/* J foot — drops in slightly after */}
          <g id={c("j-foot")}>
            <path
              d="M305 315H405V548A110 110 0 0 1 295 658H205L305 558Z"
              fill="#E3E5E7"
            />
          </g>
        </g>

        {/* ── Divider line ── */}
        <g clipPath={`url(#${c("cp-h")})`}>
          <g id={c("divider")}>
            <rect x="1228.69" y="0" width="16.1" height="1006" fill="#019765" />
          </g>
        </g>

        {/* ── Wordmark ── */}
        <g clipPath={`url(#${c("cp-wm")})`}>
          {/* H, A, N, D, Z — ivory, wipe right */}
          <g id={c("wm-letters")} transform="translate(1415.81 153)" fill="#F1F2F0" fillRule="evenodd">
            {/* H */}
            <path transform="translate(0 0)"       d="M0 0L150 0L150 275L350 275L350 0L500 0L500 700L350 700L350 405L150 405L150 700L0 700L0 0Z" />
            {/* A */}
            <path transform="translate(544.75 0)"  d="M0 700L212.5 0L377.5 0L590 700L440 700L399.02 565L190.98 565L150 700L0 700ZM227.41 445L295 222.35L362.59 445L227.41 445Z" />
            {/* N */}
            <path transform="translate(1178.75 0)" d="M0 0L150 0L360 408.33L360 0L510 0L510 700L360 700L150 291.67L150 700L0 700L0 0Z" />
            {/* D */}
            <path transform="translate(1810.75 0)" d="M0 0H310A235 235 0 0 1 545 235V465A235 235 0 0 1 310 700H0ZM150 130H310A85 105 0 0 1 395 235V465A85 105 0 0 1 310 570H150Z" />
            {/* Z */}
            <path transform="translate(2373 0)"    d="M0 0L500 0L500 130L436.86 130L223.14 570L500 570L500 700L0 700L0 570L63.14 570L276.86 130L0 130L0 0Z" />
          </g>

          {/* J — green, drops in */}
          <g id={c("wm-j")} transform="translate(1415.81 153)">
            <path
              transform="translate(2909 0)"
              d="M245 0H395V463A245 245 0 0 1 150 708H0L130 578H150A95 115 0 0 0 245 463Z"
              fill="#019765"
            />
          </g>

          {/* Amber dot — pops last */}
          <g id={c("wm-dot")} transform="translate(1415.81 153)">
            <circle cx="3229" cy="-117" r="71" fill="#FEB71F" />
          </g>
        </g>
      </g>
    </svg>
  );
}
