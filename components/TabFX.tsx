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
    /* Icon paths — 14 branded icons, one per message                     */
    /* Each icon is rendered at 20×20 in the top-left of the favicon,    */
    /* the HJ mark occupies the full 64×64, icon overlays bottom-right.  */
    /* ------------------------------------------------------------------ */
    type IconDef = { path: string; color: string };

    // Icon paths extracted from handzj-icons.svg, scaled to fit a 20×20 box
    // rendered at translate(40 40) in the 64×64 favicon grid
    const ICONS: Record<string, IconDef> = {
      // Tagline cycle — Signal Green
      "build":      { color: "#16836A", path: `<g transform="translate(40 40) scale(1)" fill="none" stroke="#16836A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4.7" y="1" width="6.6" height="5.8" rx="0.8"/><rect x="1" y="9.3" width="6.6" height="5.8" rx="0.8"/><rect x="8.4" y="9.3" width="6.6" height="5.8" rx="0.8"/></g>` },
      "power":      { color: "#D99A2B", path: `<g transform="translate(40 40)" fill="none" stroke="#D99A2B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 0.5L2 7.5h4.5l-0.5 7 6-8H7.5z"/></g>` },
      "growth":     { color: "#16836A", path: `<g transform="translate(40 40)" fill="none" stroke="#16836A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M0.5 11.5l4-4 2.6 2.6 5.3-5.3"/><path d="M8.5 2.5h4v4"/></g>` },
      // Away contextual — Amber
      "waiting":    { color: "#D99A2B", path: `<g transform="translate(40 40)" fill="none" stroke="#D99A2B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 7.5a7 7 0 0 1-9.9 6.2L0.5 15l0.8-3.9A7 7 0 1 1 13.5 7.5z"/><circle cx="4" cy="7.5" r="0.7" fill="#D99A2B" stroke="none"/><circle cx="7" cy="7.5" r="0.7" fill="#D99A2B" stroke="none"/><circle cx="10" cy="7.5" r="0.7" fill="#D99A2B" stroke="none"/></g>` },
      "send":       { color: "#FF8C00", path: `<g transform="translate(40 40)" fill="none" stroke="#FF8C00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 0.5L6.5 8.5"/><path d="M14.5 0.5l-5 13.5-2.5-5.5-5.5-2.5z"/></g>` },
      "whatsapp":   { color: "#FF8C00", path: `<g transform="translate(40 40)" fill="none" stroke="#FF8C00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 7.5a7 7 0 0 1-9.9 6.2L0.5 15l0.8-3.9A7 7 0 1 1 13.5 7.5z"/><path d="M5 10a2.5 2.5 0 0 0 5 0" stroke-width="1.5"/></g>` },
      "diagnostic": { color: "#16836A", path: `<g transform="translate(40 40)" fill="none" stroke="#16836A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1.5" y="2" width="11" height="13" rx="1.5"/><rect x="4.5" y="0.5" width="5" height="3" rx="0.8"/><path d="M3.5 9h2l1-2 1.5 4.5 1-2.5H11"/></g>` },
      "resume":     { color: "#D99A2B", path: `<g transform="translate(40 40)" fill="none" stroke="#D99A2B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 7.5a6.5 6.5 0 1 0 2-4.8L1 4.5"/><path d="M1 1v3.5h3.5"/><path d="M5 4.5v5.5l4.5-2.8z"/></g>` },
      "products":   { color: "#D99A2B", path: `<g transform="translate(40 40)" fill="none" stroke="#D99A2B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 0.5L0.5 3.5v10.5a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5V3.5L11 0.5z"/><path d="M0.5 3.5h13"/><path d="M10 6a3.5 3.5 0 0 1-7 0"/></g>` },
      "talk":       { color: "#FF8C00", path: `<g transform="translate(40 40)" fill="none" stroke="#FF8C00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 7.5a7 7 0 0 1-9.9 6.2L0.5 15l0.8-3.9A7 7 0 1 1 13.5 7.5z"/><path d="M4 7.5h7"/><path d="M8.5 5l2.5 2.5-2.5 2.5"/></g>` },
      // Welcome / help — Lime + Signal Green
      "hello":      { color: "#BFFF00", path: `<g transform="translate(40 40)" fill="none" stroke="#BFFF00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 7.5a7 7 0 0 1-9.9 6.2L0.5 15l0.8-3.9A7 7 0 1 1 13.5 7.5z"/><path d="M4.5 9a3.5 3.5 0 0 0 7 0"/><circle cx="5" cy="6" r="0.7" fill="#BFFF00" stroke="none"/><circle cx="9" cy="6" r="0.7" fill="#BFFF00" stroke="none"/></g>` },
      "return":     { color: "#BFFF00", path: `<g transform="translate(40 40)" fill="none" stroke="#BFFF00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 10L2 7l3.5-3.5"/><path d="M2 7h7.5a4 4 0 0 1 0 8H7"/></g>` },
      "help":       { color: "#16836A", path: `<g transform="translate(40 40)" fill="none" stroke="#16836A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="7" r="6.5"/><circle cx="7" cy="7" r="2.5"/><path d="M2.4 2.4l2.9 2.9"/><path d="M8.7 5.3l2.9-2.9"/><path d="M8.7 8.7l2.9 2.9"/><path d="M5.3 8.7l-2.9 2.9"/></g>` },
      "welcome":    { color: "#BFFF00", path: `<g transform="translate(40 40)" fill="none" stroke="#BFFF00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M0.5 7l6.5-5.8 6.5 5.8"/><path d="M2 6.5v7h10v-7"/><path d="M5.5 13.5v-4h3v4"/></g>` },
    };

    /* Favicon with icon badge — used during TEASER and AWAY sequences    */
    function frameWithIcon(baseFrame: string, iconKey: string): string {
      const icon = ICONS[iconKey];
      if (!icon) return baseFrame;
      // Insert the icon group before the closing </svg>
      return baseFrame.replace(
        "data:image/svg+xml,",
        "data:image/svg+xml,"
      ).replace(
        encodeURIComponent("</svg>"),
        encodeURIComponent(
          // Semi-transparent dark circle behind the icon
          `<circle cx="51" cy="51" r="11" fill="rgba(16,24,32,0.85)"/>` +
          icon.path +
          `</svg>`
        )
      );
    }

    /* ------------------------------------------------------------------ */
    /* Voice — clean text, no emoji, consistent across all OS/browsers    */
    /* ------------------------------------------------------------------ */
    const TAG = [
      "» We Build Brands",
      "» We Power Systems",
      "» We Drive Growth",
    ];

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

    /* ------------------------------------------------------------------ */
    /* Engine                                                               */
    /* ------------------------------------------------------------------ */

    // Map each message to its icon key — drives favicon badge during animation
    const TITLE_ICON: Record<string, string> = {
      "» We Build Brands":            "build",
      "» We Power Systems":           "power",
      "» We Drive Growth":            "growth",
      "· Enquiry waiting — HandzJ":   "waiting",
      "· Send on WhatsApp":           "send",
      "· Kazi diagnostic":            "diagnostic",
      "· Pick up where you left":     "resume",
      "· Still browsing products?":   "products",
      "· Talk to HandzJ":             "talk",
      "· Say hello to HandzJ":        "hello",
      "· WhatsApp us":                "whatsapp",
      "· Come back to HandzJ":        "return",
      "· Still need help?":           "help",
      "· Welcome back — HandzJ":      "welcome",
    };

    function tick() {
      const title = titleFor(s);
      const baseFrame = FR[s % STEPS];
      const iconKey = TITLE_ICON[title];
      // During teaser/away, show the icon badge in the favicon
      svgLink.href   = (mode && iconKey) ? frameWithIcon(baseFrame, iconKey) : baseFrame;
      document.title = title;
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
      // Welcome burst frame with the welcome home icon
      svgLink.href   = frameWithIcon(BURST, "welcome");
      document.title = "· Welcome back — HandzJ";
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
