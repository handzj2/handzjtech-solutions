"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * HandzJ Tab Effects — v3
 *
 * Uses the real new HJ logo geometry in every frame.
 *
 * Favicon animation:
 *   TEASER  — cursor exits via top edge → one build sequence
 *   AWAY    — tab hidden → loops tagline + page messages (max 60s)
 *   WELCOME — tab returns → Lime burst + "Welcome back"
 *   ROUTE   — page navigation → 3-frame flash of the page icon, settles
 *
 * Header logo:
 *   Triggers a CSS class on <header> at every route change so the
 *   HeaderLockup can play a re-entrance animation.
 *
 * Respects prefers-reduced-motion throughout.
 * No network calls. No tracking.
 */
export default function TabFX() {
  const pathname = usePathname();
  const prevPath = useRef<string | null>(null);

  /* ── Core effect: set up all event listeners once ─────────────────── */
  useEffect(() => {
    const win = window as Window & { __hjTabFx?: boolean };
    if (win.__hjTabFx) return;
    win.__hjTabFx = true;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ── Favicon link management ──────────────────────────────────────── */
    function getOrCreateSvgLink(): HTMLLinkElement {
      let el = document.querySelector(
        'link[rel="icon"][type="image/svg+xml"]'
      ) as HTMLLinkElement | null;
      if (!el) {
        el = document.createElement("link");
        el.rel  = "icon";
        el.type = "image/svg+xml";
        document.head.appendChild(el);
      }
      return el;
    }

    function suppressOtherIcons() {
      document.querySelectorAll(
        'link[rel="icon"]:not([type="image/svg+xml"]), link[rel="shortcut icon"]'
      ).forEach((el) => {
        const l = el as HTMLLinkElement;
        if (!l.dataset.hjSaved) {
          l.dataset.hjSaved = l.rel;
          l.rel = "icon-disabled-hj";
        }
      });
    }

    function restoreOtherIcons() {
      document.querySelectorAll('link[rel="icon-disabled-hj"]').forEach((el) => {
        const l = el as HTMLLinkElement;
        l.rel = l.dataset.hjSaved ?? "icon";
        delete l.dataset.hjSaved;
      });
    }

    const svgLink   = getOrCreateSvgLink();
    const baseHref  = "/favicon.svg";
    const baseTitle = document.title;
    svgLink.href    = baseHref;

    /* ── Frame generator — real HJ geometry ──────────────────────────── */
    /*
     * The new logo (Engineered Geometric D1) has:
     *   H — green filled slab (two vertical slabs + crossbar)
     *   J — silver bracket shape (inverted-U bracket + descending foot)
     *   Amber diagonal stripe — corner to corner bottom-right
     *   Lime dot — accent (used in burst / dot frames)
     *
     * We render into a 64×64 viewBox (browser favicon size).
     * The HJ mark occupies ~40×36 centred, leaving room for the dot.
     *
     * Build sequence (12 frames):
     *   1-3  H left slab builds up
     *   4    H crossbar snaps in
     *   5-7  J bracket drops in from above
     *   8    Amber stripe draws across
     *   9-11 Lime dot pops with ring burst
     *   12   Final settled state
     */

    // Scale factor: fit the ~656-unit mark into 42px of the 64px canvas
    const S  = 42 / 656;
    const OX = 11; // x offset to centre horizontally
    const OY = 11; // y offset to centre vertically

    // Transform a point from logo units to favicon units
    const tx = (x: number) => (OX + x * S).toFixed(2);
    const ty = (y: number) => (OY + y * S).toFixed(2);

    // Rounded rect background (matches app icon)
    const BG =
      `<defs>` +
      `<linearGradient id="fbg" x1="0" y1="0" x2="1" y2="1">` +
      `<stop offset="0" stop-color="#0E1D19"/>` +
      `<stop offset="1" stop-color="#050B10"/>` +
      `</linearGradient></defs>` +
      `<rect width="64" height="64" rx="14" fill="url(#fbg)"/>`;

    // Amber diagonal stripe (scales with logo progress)
    function stripe(progress: number): string {
      if (progress <= 0) return "";
      // Diagonal from bottom-right corner area, like the app icon
      const x1 = 64, y1 = 64 * (1 - progress);
      const x2 = 64 * (1 - progress), y2 = 64;
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#FEB71F" stroke-width="3.5" opacity="0.9"/>`;
    }

    // H slab — green filled shape, progress 0→1 reveals height
    function hShape(progress: number): string {
      if (progress <= 0.01) return "";
      // Left stem: x=35→100, full height 35→530 (logo units), scaled
      const lx1 = +tx(35), ly1 = +ty(35 + (1 - progress) * 240);
      const lx2 = +tx(100);
      const lh  = +ty(530) - ly1;
      // Right stem shares the crossbar connection
      const rx1 = +tx(450), ry1 = ly1;
      const rx2 = +tx(545);
      const bar_y1 = +ty(250), bar_y2 = +ty(365);
      const bar_x1 = +tx(135), bar_x2 = +tx(480);

      if (lh <= 0) return "";
      return (
        // Left slab
        `<rect x="${lx1}" y="${ly1.toFixed(2)}" width="${(lx2 - lx1).toFixed(2)}" height="${lh.toFixed(2)}" rx="2" fill="#019765"/>` +
        // Crossbar (only once H is mostly built)
        (progress > 0.6
          ? `<rect x="${bar_x1}" y="${bar_y1.toFixed(2)}" width="${(bar_x2 - bar_x1).toFixed(2)}" height="${(bar_y2 - bar_y1).toFixed(2)}" rx="1.5" fill="#019765"/>`
          : "") +
        // Right slab (only once crossbar is in)
        (progress > 0.75
          ? `<rect x="${rx1}" y="${ry1.toFixed(2)}" width="${(rx2 - rx1).toFixed(2)}" height="${lh.toFixed(2)}" rx="2" fill="#019765"/>`
          : "")
      );
    }

    // J bracket — silver, drops in from above, progress 0→1
    function jShape(progress: number): string {
      if (progress <= 0.01) return "";
      const drop = (1 - progress) * 20; // drops in from above
      const op   = Math.min(1, progress * 2);
      // Top bar of bracket
      const bx1 = +tx(345), by1 = +ty(150) - drop;
      const bx2 = +tx(690), bw = bx2 - bx1;
      // Right column
      const cx  = +tx(655), cy1 = by1, cy2 = +ty(530) - drop, ch = cy2 - cy1;
      const cw  = +tx(690) - cx;
      // Bottom foot (J descender)
      const fx1 = +tx(305), fy1 = +ty(315) - drop;
      const fw  = +tx(405) - fx1, fh = +ty(658) - fy1;

      return (
        `<g opacity="${op.toFixed(2)}">` +
        // Top bar
        `<rect x="${bx1.toFixed(2)}" y="${by1.toFixed(2)}" width="${bw.toFixed(2)}" height="${(+tx(690) - bx2 + 3).toFixed(2)}" rx="1.5" fill="#E3E5E7"/>` +
        // Right column
        `<rect x="${cx.toFixed(2)}" y="${cy1.toFixed(2)}" width="${Math.max(cw, 2).toFixed(2)}" height="${ch.toFixed(2)}" rx="1.5" fill="#E3E5E7"/>` +
        // Foot
        `<rect x="${fx1.toFixed(2)}" y="${fy1.toFixed(2)}" width="${fw.toFixed(2)}" height="${Math.abs(fh).toFixed(2)}" rx="1.5" fill="#E3E5E7"/>` +
        `</g>`
      );
    }

    function dot(scale: number): string {
      if (scale <= 0) return "";
      return `<circle cx="54" cy="11" r="${(3.5 * scale).toFixed(1)}" fill="#BFFF00"/>`;
    }

    function ring(r: number): string {
      if (r <= 0) return "";
      return `<circle cx="54" cy="11" r="${(4 + r * 12).toFixed(1)}" fill="none" stroke="#BFFF00" stroke-width="2" opacity="${(1 - r).toFixed(2)}"/>`;
    }

    function makeFrame(o: {
      h: number; j: number; stripe: number; dot: number; ring?: number;
    }): string {
      const rr = o.ring ?? 0;
      return "data:image/svg+xml," + encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">` +
        BG +
        stripe(o.stripe) +
        hShape(o.h) +
        jShape(o.j) +
        ring(rr) +
        dot(o.dot) +
        `</svg>`
      );
    }

    // 12-frame build sequence
    const FR = [
      makeFrame({ h: .2,  j: 0,    stripe: 0,   dot: 0              }),
      makeFrame({ h: .45, j: 0,    stripe: 0,   dot: 0              }),
      makeFrame({ h: .75, j: 0,    stripe: 0,   dot: 0              }),
      makeFrame({ h: 1,   j: 0,    stripe: 0,   dot: 0              }),
      makeFrame({ h: 1,   j: .3,   stripe: 0,   dot: 0              }),
      makeFrame({ h: 1,   j: .65,  stripe: 0,   dot: 0              }),
      makeFrame({ h: 1,   j: 1,    stripe: 0,   dot: 0              }),
      makeFrame({ h: 1,   j: 1,    stripe: .6,  dot: 0              }),
      makeFrame({ h: 1,   j: 1,    stripe: 1,   dot: 0              }),
      makeFrame({ h: 1,   j: 1,    stripe: 1,   dot: .8, ring: .25  }),
      makeFrame({ h: 1,   j: 1,    stripe: 1,   dot: 1,  ring: .65  }),
      makeFrame({ h: 1,   j: 1,    stripe: 1,   dot: 1              }),
    ];

    const BURST = makeFrame({ h: 1, j: 1, stripe: 1, dot: 1.5, ring: .3 });

    const STEP_MS = 400;
    const STEPS   = 12;

    let timer:    ReturnType<typeof setInterval>  | null = null;
    let stopper:  ReturnType<typeof setTimeout>   | null = null;
    let welcomeT: ReturnType<typeof setTimeout>   | null = null;
    let routeT:   ReturnType<typeof setTimeout>   | null = null;
    let s    = 0;
    let mode: "teaser" | "away" | "route" | null = null;

    /* ── Context icons (page-flash) ───────────────────────────────────── */
    // 3-frame route flash: show context icon briefly then settle to full mark
    function routeFlash(pathname: string) {
      if (reduced) return;
      if (routeT) clearTimeout(routeT);
      suppressOtherIcons();

      // Pick a tinted version of the final frame based on the page
      const tint = pageTint(pathname);
      const f1 = makeFrame({ h: .4, j: 0, stripe: 0, dot: 0 });
      const f2 = makeFrame({ h: .8, j: .4, stripe: .3, dot: 0 });
      const full = makeFrame({ h: 1, j: 1, stripe: 1, dot: 1 });

      svgLink.href = f1;
      setTimeout(() => { svgLink.href = f2; }, 160);
      setTimeout(() => { svgLink.href = full; }, 320);
      routeT = setTimeout(() => {
        restoreOtherIcons();
        svgLink.href = baseHref;
      }, 900);

      // Also flash title briefly
      const prev = document.title;
      document.title = tint;
      setTimeout(() => { document.title = prev; }, 1200);
    }

    function pageTint(p: string): string {
      if (p.includes("diagnostic")) return "· Kazi — HandzJ";
      if (p.includes("product"))    return "· Products — HandzJ";
      if (p.includes("solution"))   return "· Solutions — HandzJ";
      if (p.includes("project"))    return "· Projects — HandzJ";
      if (p.includes("contact"))    return "· Contact — HandzJ";
      if (p.includes("about"))      return "· About — HandzJ";
      return "· HandzJ Tech Solutions";
    }

    /* ── Voice ────────────────────────────────────────────────────────── */
    const TAG = ["» We Build Brands", "» We Power Systems", "» We Drive Growth"];

    function enquiryWaiting(): boolean {
      try {
        const x = JSON.parse(sessionStorage.getItem("hj.needhelp.v1") ?? "null");
        return !!(x && x.category);
      } catch { return false; }
    }

    function pageMsgs(): string[] {
      if (enquiryWaiting()) return ["· Enquiry waiting — HandzJ", "· Send on WhatsApp"];
      const p = location.pathname.toLowerCase();
      if (p.includes("diagnostic")) return ["· Kazi diagnostic", "· Pick up where you left"];
      if (p.includes("product"))    return ["· Still browsing products?", "· Talk to HandzJ"];
      if (p.includes("contact"))    return ["· Say hello to HandzJ", "· WhatsApp us"];
      return ["· Come back to HandzJ", "· Still need help?"];
    }

    function titleFor(n: number): string {
      const step = n % STEPS;
      const loop = (n / STEPS) | 0;
      if (mode === "away" && loop % 2 === 1) {
        const m = pageMsgs();
        return m[(step >> 1) % m.length];
      }
      return TAG[(step / 4) | 0];
    }

    /* ── Engine ───────────────────────────────────────────────────────── */
    function tick() {
      svgLink.href   = FR[s % STEPS];
      document.title = titleFor(s);
      s++;
      if (mode === "teaser" && s >= STEPS) stop(true);
    }

    function run(m: "teaser" | "away") {
      stop();
      mode = m; s = 0;
      suppressOtherIcons();
      tick();
      timer = setInterval(tick, STEP_MS);
      if (m === "away") stopper = setTimeout(() => stop(), 60_000);
    }

    function stop(keepFinal = false) {
      if (timer)   clearInterval(timer);
      if (stopper) clearTimeout(stopper);
      timer = stopper = null;
      mode  = null; s = 0;
      restoreOtherIcons();
      if (keepFinal) {
        setTimeout(() => { svgLink.href = baseHref; document.title = baseTitle; }, 900);
      } else {
        svgLink.href   = baseHref;
        document.title = baseTitle;
      }
    }

    function welcome() {
      if (welcomeT) clearTimeout(welcomeT);
      suppressOtherIcons();
      svgLink.href   = BURST;
      document.title = "· Welcome back — HandzJ";
      welcomeT = setTimeout(() => {
        restoreOtherIcons();
        svgLink.href   = baseHref;
        document.title = baseTitle;
      }, 2500);
    }

    /* ── Triggers ─────────────────────────────────────────────────────── */
    let last = 0;
    const TEASER_KEY = "hj.tabfx.teaser";

    function onMouseLeave(e: MouseEvent) {
      if (e.clientY > 0 || document.hidden || mode) return;
      if (!matchMedia("(hover:hover)").matches) return;
      const now = Date.now();
      let n = 0;
      try { n = +(sessionStorage.getItem(TEASER_KEY) ?? "0") || 0; } catch { /**/ }
      if (now - last < 20_000 || n >= 3) return;
      last = now;
      try { sessionStorage.setItem(TEASER_KEY, String(n + 1)); } catch { /**/ }
      run("teaser");
    }

    function onVisibilityChange() {
      if (document.hidden) { run("away"); }
      else { const was = mode === "away"; stop(); if (was) welcome(); }
    }

    // Expose route flash so the pathname effect can call it
    (win as Window & { __hjRouteFlash?: (p: string) => void }).__hjRouteFlash = routeFlash;

    document.addEventListener("mouseleave",       onMouseLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      stop();
      if (welcomeT) clearTimeout(welcomeT);
      if (routeT)   clearTimeout(routeT);
      document.removeEventListener("mouseleave",       onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      delete win.__hjTabFx;
      delete (win as Window & { __hjRouteFlash?: unknown }).__hjRouteFlash;
    };
  }, []);

  /* ── Route change effect ──────────────────────────────────────────── */
  useEffect(() => {
    if (prevPath.current === null) {
      // First render — just record path, no flash
      prevPath.current = pathname;
      return;
    }
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;

    // Trigger the favicon flash via the exposed function
    const fn = (window as Window & { __hjRouteFlash?: (p: string) => void }).__hjRouteFlash;
    if (fn) fn(pathname);

    // Signal the header to play its entrance animation
    const header = document.querySelector("[data-hj-header]");
    if (header) {
      header.classList.remove("hj-logo-enter");
      // Force reflow so the class removal takes effect before re-adding
      void (header as HTMLElement).offsetHeight;
      header.classList.add("hj-logo-enter");
    }
  }, [pathname]);

  return null;
}
