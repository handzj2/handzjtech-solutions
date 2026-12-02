"use client";

/**
 * HeaderLockup — full HandzJ brand identity for the site header.
 *
 * Composition (left → right):
 *   1. Official H/J symbol (logo-handzj-approved.png via BrandMark)
 *   2. Signature wordmark SVG (inline, animated on first visit)
 *   3. TECH SOLUTIONS supporting line (separated by a vertical rule)
 *
 * Animation plays once per session (sessionStorage flag).
 * Respects prefers-reduced-motion — shows static lockup immediately.
 *
 * Knockout colour is set to match the header background (#101820).
 * When the header scrolls and gains backdrop-filter, the knockout is still
 * close enough — the header stays very dark. If needed, pass knockoutColor.
 */

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SignatureWordmark from "@/components/brand/SignatureWordmark";

type HeaderLockupProps = {
  href?: string;
  className?: string;
};

const SESSION_KEY = "hj-reveal-played";

export default function HeaderLockup({ href = "/", className = "" }: HeaderLockupProps) {
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const [logoVisible, setLogoVisible] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setLogoVisible(true);
      return;
    }

    const played = sessionStorage.getItem(SESSION_KEY);
    if (played) {
      // Already played this session — show static immediately
      setLogoVisible(true);
      return;
    }

    // First visit — play the animation
    sessionStorage.setItem(SESSION_KEY, "1");
    setShouldAnimate(true);
    // Official logo fades in at phase 1 (before structural letters)
    setTimeout(() => setLogoVisible(true), 60);
  }, []);

  const inner = (
    <span
      className={`inline-flex items-center gap-3 sm:gap-4 ${className}`}
      aria-label="HandzJ Tech Solutions"
    >
      {/* Phase 1 — official H/J symbol */}
      <span
        className="shrink-0 transition-opacity duration-300"
        style={{ opacity: logoVisible ? 1 : 0 }}
        aria-hidden="true"
      >
        <Image
          src="/brand/logo-handzj-approved.png"
          alt=""
          width={200}
          height={205}
          className="h-10 w-auto object-contain sm:h-11"
          priority
        />
      </span>

      {/* Phase 2–3 — signature wordmark (animated internally) */}
      <SignatureWordmark
        surface="dark"
        knockoutColor="#101820"
        height={38}
        animate={shouldAnimate}
        className="hidden xs:block sm:block"
      />

      {/* Phase 4 — TECH SOLUTIONS supporting line */}
      <span
        className="hidden items-center gap-3 sm:flex"
        aria-hidden="true"
      >
        {/* Vertical separator */}
        <span className="h-7 w-px bg-white/15" />
        {/* Supporting text */}
        <span
          className="flex flex-col"
          style={{
            fontFamily: "'JetBrains Mono', 'Courier New', monospace",
            fontSize: "7.5px",
            fontWeight: 500,
            letterSpacing: "0.28em",
            lineHeight: 1.4,
            color: "#8A949E",
            textTransform: "uppercase",
          }}
        >
          <span>TECH</span>
          <span>SOLUTIONS</span>
        </span>
      </span>
    </span>
  );

  return (
    <Link
      href={href}
      className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
      aria-label="HandzJ Tech Solutions — home"
    >
      {inner}
    </Link>
  );
}
