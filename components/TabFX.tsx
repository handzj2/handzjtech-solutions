"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * HandzJ Tab Effects — v3
 *
 * Favicon: original monoline 12-frame build sequence (designed for tab size).
 * Route change: favicon micro-flash + header logo re-entrance trigger.
 */
export default function TabFX() {
  const pathname = usePathname();
  const prevPath = useRef<string | null>(null);

  useEffect(() => {
    const win = window as Window & { __hjTabFx?: boolean };
    if (win.__hjTabFx) return;
    win.__hjTabFx = true;

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    /* ── Favicon link management ─────────────────────────────────────── */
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
        if (!l.dataset.hjSaved) { l.dataset.hjSaved = l.rel; l.rel = "icon-disabled-hj"; }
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

    /* ── Original monoline frame generator ───────────────────────────── */
    /*
     * This is the ORIGINAL sequence from the design specification.
     * It uses monoline strokes because they read clearly at 16-32px tab size.
     * The real logo geometry is used on the page — the tab icon uses
     * this simplified construction optimised for tiny display sizes.
     *
     * Sequence: H builds (1-4) → J drops in (5-8) → dot pops (9-12)
     */
    function draw(p: number, d: string) { return p <= 0.02 ? "" : d; }

    function frame(o: {
      h: number; bar: number; j: number; dot: number; ring?: number;
    }): string {
      const { h, bar, j, dot } = o;
      const ring = o.ring ?? 0;
      const jy   = (1 - j) * -22;

      const stem = (x: number) =>
        draw(h, `<path d="M${x} 15v34" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1 - h}"/>`);

      const svg =
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">` +
        // Background: dark rounded square matching the real app icon
        `<defs><linearGradient id="fbg" x1="0" y1="0" x2="1" y2="1">` +
        `<stop offset="0" stop-color="#0E1D19"/>` +
        `<stop offset="1" stop-color="#050B10"/>` +
        `</linearGradient></defs>` +
        `<rect width="64" height="64" rx="14" fill="url(#fbg)"/>` +
        // H stems and crossbar — Ivory monoline strokes
        `<g fill="none" stroke="#F7F5EF" stroke-width="7" stroke-linecap="round">` +
          stem(15) + stem(32) +
          draw(bar, `<path d="M15 32h17" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1 - bar}"/>`) +
        `</g>` +
        // J — Amber, drops in from above
        (j > 0.02
          ? `<g opacity="${Math.min(1, j * 1.6).toFixed(2)}" transform="translate(0 ${jy.toFixed(1)})" fill="none" stroke-linecap="round">` +
            `<path d="M48 15v22a10 10 0 0 1-10 10h-6" stroke="#050B10" stroke-width="13"/>` +
            `<path d="M48 15v22a10 10 0 0 1-10 10h-6" stroke="#D99A2B" stroke-width="7"/>` +
            `</g>`
          : "") +
        // Lime ring burst
        (ring > 0
          ? `<circle cx="48" cy="15" r="${(4 + ring * 12).toFixed(1)}" fill="none" stroke="#BFFF00" stroke-width="2.5" opacity="${(1 - ring).toFixed(2)}"/>`
          : "") +
        // Lime dot
        (dot > 0
          ? `<circle cx="48" cy="15" r="${(3.5 * dot).toFixed(1)}" fill="#BFFF00"/>`
          : "") +
        `</svg>`;

      return "data:image/svg+xml," + encodeURIComponent(svg);
    }

    // The original 12-frame sequence — exactly as specified in the design
    const FR = [
      frame({ h: .25, bar: 0,  j: 0,    dot: 0               }), // 1
      frame({ h: .6,  bar: 0,  j: 0,    dot: 0               }), // 2
      frame({ h: 1,   bar: .5, j: 0,    dot: 0               }), // 3
      frame({ h: 1,   bar: 1,  j: 0,    dot: 0               }), // 4
      frame({ h: 1,   bar: 1,  j: .3,   dot: 0               }), // 5
      frame({ h: 1,   bar: 1,  j: .65,  dot: 0               }), // 6
      frame({ h: 1,   bar: 1,  j: 1,    dot: 0               }), // 7
      frame({ h: 1,   bar: 1,  j: 1,    dot: .5              }), // 8
      frame({ h: 1,   bar: 1,  j: 1,    dot: 1.5, ring: .2   }), // 9
      frame({ h: 1,   bar: 1,  j: 1,    dot: 1,   ring: .55  }), // 10
      frame({ h: 1,   bar: 1,  j: 1,    dot: 1.25, ring: .9  }), // 11
      frame({ h: 1,   bar: 1,  j: 1,    dot: 1               }), // 12
    ];

    const BURST = frame({ h: 1, bar: 1, j: 1, dot: 1.6, ring: .35 });

    const STEP_MS = 420;
    const STEPS   = 12;

    let timer:    ReturnType<typeof setInterval>  | null = null;
    let stopper:  ReturnType<typeof setTimeout>   | null = null;
    let welcomeT: ReturnType<typeof setTimeout>   | null = null;
    let routeT:   ReturnType<typeof setTimeout>   | null = null;
    let s    = 0;
    let mode: "teaser" | "away" | null = null;

    /* ── Route flash ─────────────────────────────────────────────────── */
    function routeFlash(path: string) {
      if (routeT) clearTimeout(routeT);
      // Play frames 1→4 (H build only) as a quick 3-frame flash
      suppressOtherIcons();
      svgLink.href = FR[0];
      setTimeout(() => { svgLink.href = FR[2]; }, 140);
      setTimeout(() => { svgLink.href = FR[11]; }, 280);
      routeT = setTimeout(() => { restoreOtherIcons(); svgLink.href = baseHref; }, 800);
    }

    /* ── Voice ───────────────────────────────────────────────────────── */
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

    /* ── Engine ──────────────────────────────────────────────────────── */
    function tick() {
      svgLink.href   = FR[s % STEPS];
      document.title = titleFor(s);
      s++;
      if (mode === "teaser" && s >= STEPS) stop(true);
    }

    function run(m: "teaser" | "away") {
      stop(); mode = m; s = 0;
      suppressOtherIcons();
      tick();
      timer = setInterval(tick, STEP_MS);
      if (m === "away") stopper = setTimeout(() => stop(), 60_000);
    }

    function stop(keepFinal = false) {
      if (timer)   clearInterval(timer);
      if (stopper) clearTimeout(stopper);
      timer = stopper = null; mode = null; s = 0;
      restoreOtherIcons();
      if (keepFinal) {
        setTimeout(() => { svgLink.href = baseHref; document.title = baseTitle; }, 900);
      } else {
        svgLink.href = baseHref; document.title = baseTitle;
      }
    }

    function welcome() {
      if (welcomeT) clearTimeout(welcomeT);
      suppressOtherIcons();
      svgLink.href   = BURST;
      document.title = "· Welcome back — HandzJ";
      welcomeT = setTimeout(() => {
        restoreOtherIcons();
        svgLink.href = baseHref; document.title = baseTitle;
      }, 2500);
    }

    /* ── Triggers ────────────────────────────────────────────────────── */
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
      if (document.hidden) run("away");
      else { const was = mode === "away"; stop(); if (was) welcome(); }
    }

    // Expose route flash for the pathname effect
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

  /* ── Route change ────────────────────────────────────────────────── */
  useEffect(() => {
    if (prevPath.current === null) { prevPath.current = pathname; return; }
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;

    // Favicon flash
    const fn = (window as Window & { __hjRouteFlash?: (p: string) => void }).__hjRouteFlash;
    if (fn) fn(pathname);

    // Header logo re-entrance
    const header = document.querySelector("[data-hj-header]");
    if (header) {
      header.classList.remove("hj-logo-enter");
      void (header as HTMLElement).offsetHeight;
      header.classList.add("hj-logo-enter");
    }
  }, [pathname]);

  return null;
}
