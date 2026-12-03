"use client";

/**
 * HeaderLockup — new HandzJ engineered geometric logo in the header.
 *
 * Uses handzj-logo-compact-on-dark.svg (symbol + wordmark + TECH SOLUTIONS).
 *
 * Animations:
 *   - First load: fades in after 80ms (once per session)
 *   - Route change: TabFX adds .hj-logo-enter to [data-hj-header],
 *     which triggers the CSS re-entrance on the logo span
 */

import Link from "next/link";
import BrandMark from "@/components/brand/BrandMark";

type HeaderLockupProps = {
  href?: string;
  className?: string;
};

export default function HeaderLockup({ href = "/", className = "" }: HeaderLockupProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ${className}`}
      aria-label="HandzJ Tech Solutions — home"
    >
      {/* hj-logo-lockup — targeted by .hj-logo-enter animation in CSS */}
      <span className="hj-logo-lockup">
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
