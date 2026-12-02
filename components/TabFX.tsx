"use client";

import { useEffect } from "react";

/**
 * HandzJ Tab Effects — v2
 *
 * Animates the browser tab icon through the HJ build sequence.
 * Takes full control of all favicon links during animation,
 * restores them when done.
 */
export default function TabFX() {
  useEffect(() => {
    const win = window as Window & { __hjTabFx?: boolean };
    if (win.__hjTabFx) return;
    win.__hjTabFx = true;

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    /* ------------------------------------------------------------------ */
    /* Favicon control — take over ALL icon links                          */
    /* ------------------------------------------------------------------ */

    // Find or create the single SVG favicon link we'll animate
    function getOrCreateSvgLink(): HTMLLinkElement {
      // Remove all existing icon links — replace with our single animated one
      // We'll restore them on stop()
      let svgLink = document.querySelector(
        'link[rel="icon"][type="image/svg+xml"]'
      ) as HTMLLinkElement | null;
      if (!svgLink) {
        svgLink = document.createElement("link");
        svgLink.rel = "icon";
        svgLink.type = "image/svg+xml";
        document.head.appendChild(svgLink);
      }
      return svgLink;
    }

    function suppressOtherIcons(svgLink: HTMLLinkElement) {
      // Temporarily disable all non-SVG icon links so only SVG shows
      document
        .querySelectorAll('link[rel="icon"]:not([type="image/svg+xml"]), link[rel="shortcut icon"]')
        .forEach((el) => {
          const link = el as HTMLLinkElement;
          if (!link.dataset.hjSaved) {
            link.dataset.hjSaved = link.rel;
            link.rel = "icon-disabled-hj"; // non-standard rel — browser ignores it
          }
        });
    }

    function restoreOtherIcons() {
      document.querySelectorAll('link[rel="icon-disabled-hj"]').forEach((el) => {
        const link = el as HTMLLinkElement;
        link.rel = link.dataset.hjSaved ?? "icon";
        delete link.dataset.hjSaved;
      });
    }

    const svgLink   = getOrCreateSvgLink();
    const baseHref  = "/favicon.svg";
    const baseTitle = document.title;

    svgLink.href = baseHref;

    /* ------------------------------------------------------------------ */
    /* Frame generator                                                      */
    /* ------------------------------------------------------------------ */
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
        `<rect width="64" height="64" rx="14" fill="#101820"/>` +
        `<g fill="none" stroke="#F7F5EF" stroke-width="7" stroke-linecap="round">` +
          stem(15) + stem(32) +
          draw(bar, `<path d="M15 32h17" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1 - bar}"/>`) +
        `</g>` +
        (j > 0.02
          ? `<g opacity="${Math.min(1, j * 1.6)}" transform="translate(0 ${jy})" fill="none" stroke-linecap="round">` +
            `<path d="M48 15v22a10 10 0 0 1-10 10h-6" stroke="#101820" stroke-width="13"/>` +
            `<path d="M48 15v22a10 10 0 0 1-10 10h-6" stroke="#D99A2B" stroke-width="7"/>` +
            `</g>`
          : "") +
        (ring > 0
          ? `<circle cx="48" cy="15" r="${4 + ring * 12}" fill="none" stroke="#BFFF00" stroke-width="2.5" opacity="${1 - ring}"/>`
          : "") +
        (dot > 0
          ? `<circle cx="48" cy="15" r="${3.5 * dot}" fill="#BFFF00"/>`
          : "") +
        `</svg>`;

      return "data:image/svg+xml," + encodeURIComponent(svg);
    }

    const FR = [
      frame({ h: .25, bar: 0,  j: 0,   dot: 0               }),
      frame({ h: .6,  bar: 0,  j: 0,   dot: 0               }),
      frame({ h: 1,   bar: .5, j: 0,   dot: 0               }),
      frame({ h: 1,   bar: 1,  j: 0,   dot: 0               }),
      frame({ h: 1,   bar: 1,  j: .3,  dot: 0               }),
      frame({ h: 1,   bar: 1,  j: .65, dot: 0               }),
      frame({ h: 1,   bar: 1,  j: 1,   dot: 0               }),
      frame({ h: 1,   bar: 1,  j: 1,   dot: .5              }),
      frame({ h: 1,   bar: 1,  j: 1,   dot: 1.5,  ring: .2  }),
      frame({ h: 1,   bar: 1,  j: 1,   dot: 1,    ring: .55 }),
      frame({ h: 1,   bar: 1,  j: 1,   dot: 1.25, ring: .9  }),
      frame({ h: 1,   bar: 1,  j: 1,   dot: 1               }),
    ];

    const BURST = frame({ h: 1, bar: 1, j: 1, dot: 1.6, ring: .35 });

    const STEP_MS = 420;
    const STEPS   = 12;

    let timer:   ReturnType<typeof setInterval>  | null = null;
    let stopper: ReturnType<typeof setTimeout>   | null = null;
    let welcomeT: ReturnType<typeof setTimeout>  | null = null;
    let s    = 0;
    let mode: "teaser" | "away" | null = null;

    /* ------------------------------------------------------------------ */
    /* Voice                                                                */
    /* ------------------------------------------------------------------ */
    const TAG = ["🏗 We Build Brands", "⚡ We Power Systems", "📈 We Drive Growth"];

    function enquiryWaiting(): boolean {
      try {
        const x = JSON.parse(sessionStorage.getItem("hj.needhelp.v1") ?? "null");
        return !!(x && x.category);
      } catch { return false; }
    }

    function pageMsgs(): string[] {
      if (enquiryWaiting()) return ["📝 Your enquiry is waiting", "Finish on WhatsApp →"];
      const p = location.pathname.toLowerCase();
      if (p.includes("diagnostic")) return ["🧭 Your Kazi diagnostic", "Pick up where you stopped"];
      if (p.includes("product"))    return ["🧾 Still looking at our products?", "Talk to HandzJ →"];
      if (p.includes("contact"))    return ["👋 Say hello to HandzJ", "WhatsApp us →"];
      return ["👋 Come back to HandzJ", "Still need help?"];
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

    /* ------------------------------------------------------------------ */
    /* Engine                                                               */
    /* ------------------------------------------------------------------ */
    function tick() {
      svgLink.href   = FR[s % STEPS];
      document.title = titleFor(s);
      s++;
      if (mode === "teaser" && s >= STEPS) stop(true);
    }

    function run(m: "teaser" | "away") {
      stop();
      mode = m;
      s    = 0;
      suppressOtherIcons(svgLink); // ensure only SVG link is active
      tick();
      timer = setInterval(tick, STEP_MS);
      if (m === "away") stopper = setTimeout(() => stop(), 60_000);
    }

    function stop(keepFinal = false) {
      if (timer)   clearInterval(timer);
      if (stopper) clearTimeout(stopper);
      timer = stopper = null;
      mode  = null;
      s     = 0;
      restoreOtherIcons();
      if (keepFinal) {
        setTimeout(() => {
          svgLink.href   = baseHref;
          document.title = baseTitle;
        }, 900);
      } else {
        svgLink.href   = baseHref;
        document.title = baseTitle;
      }
    }

    function welcome() {
      if (welcomeT) clearTimeout(welcomeT);
      suppressOtherIcons(svgLink);
      svgLink.href   = BURST;
      document.title = "👋 Welcome back";
      welcomeT = setTimeout(() => {
        restoreOtherIcons();
        svgLink.href   = baseHref;
        document.title = baseTitle;
      }, 2500);
    }

    /* ------------------------------------------------------------------ */
    /* Triggers                                                             */
    /* ------------------------------------------------------------------ */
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
      if (document.hidden) {
        run("away");
      } else {
        const wasAway = mode === "away";
        stop();
        if (wasAway) welcome();
      }
    }

    document.addEventListener("mouseleave",       onMouseLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      stop();
      if (welcomeT) clearTimeout(welcomeT);
      document.removeEventListener("mouseleave",       onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      delete win.__hjTabFx;
    };
  }, []);

  return null;
}
