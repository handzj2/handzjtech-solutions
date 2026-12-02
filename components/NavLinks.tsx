"use client";

/**
 * NavLinks — header navigation link with Lime active/hover underline.
 *
 * Per the header spec: Lime (#BFFF00) for active link and hover treatment.
 * Uses usePathname to detect active route.
 */

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinksProps = {
  href: string;
  children: React.ReactNode;
};

export default function NavLinks({ href, children }: NavLinksProps) {
  const pathname = usePathname();
  const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <Link
      href={href}
      className="hj-nav-link-lime"
      aria-current={isActive ? "page" : undefined}
      data-active={isActive ? "true" : undefined}
    >
      {children}
    </Link>
  );
}
