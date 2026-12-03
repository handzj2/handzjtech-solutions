"use client";

/**
 * HeaderLockup — new HandzJ engineered geometric logo in the header.
 *
 * Uses handzj-logo-compact-on-dark.svg which contains:
 *   symbol  +  wordmark  +  TECH SOLUTIONS line
 * — all in one perfectly proportioned SVG file.
 *
 * Fades in on first visit (single session, respects reduced-motion).
 */

import { useEffect, useState } from "react";
import Link from "next/link";
import BrandMark from "@/components/brand/BrandMark";

type HeaderLockupProps = {
  href?: string;
  className?: string;
};

const SESSION_KEY = "hj-logo-visible";

export default function HeaderLockup({ href = "/", className = "" }: HeaderLockupProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || sessionStorage.getItem(SESSION_KEY)) {
      setVisible(true);
      return;
    }
    sessionStorage.setItem(SESSION_KEY, "1");
    // Short delay so the logo feels like it arrives, not just appears
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <Link
      href={href}
      className={`inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ${className}`}
      aria-label="HandzJ Tech Solutions — home"
    >
      <span
        className="transition-opacity duration-500"
        style={{ opacity: visible ? 1 : 0 }}
      >
        <BrandMark
          variant="compact"
          surface="dark"
          href={null}
          priority
        />
      </span>
    </Link>
  );
}
