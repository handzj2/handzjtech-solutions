"use client";

/**
 * HeaderLockup — HandzJ header brand identity.
 *
 * Uses AnimatedLogo for the initial page load draw sequence.
 * On route change, TabFX adds .hj-logo-enter to [data-hj-header]
 * which triggers the CSS re-entrance slide on .hj-logo-lockup.
 */

import Link from "next/link";
import AnimatedLogo from "@/components/brand/AnimatedLogo";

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
      <span className="hj-logo-lockup">
        <AnimatedLogo height={38} />
      </span>
    </Link>
  );
}
