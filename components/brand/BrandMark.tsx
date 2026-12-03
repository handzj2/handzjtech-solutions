import Image from "next/image";
import Link from "next/link";

type BrandMarkProps = {
  /**
   * symbol      — HJ mark only (square, used in tight spaces)
   * compact     — symbol + wordmark + TECH SOLUTIONS (header default)
   * wordmark    — wordmark + TECH SOLUTIONS, no symbol (about page hero)
   * lockup      — alias for compact (backward compat)
   * icon        — alias for symbol (backward compat)
   */
  variant?: "symbol" | "compact" | "wordmark" | "lockup" | "icon";
  surface?: "dark" | "light";
  href?: string | null;
  className?: string;
  priority?: boolean;
  showSrName?: boolean;
};

/**
 * Official HandzJ logo — engineered geometric direction (D1).
 * Assets: /public/brand/handzj-*.svg  (and companion PNGs)
 *
 * Uses SVG files directly — scales perfectly at any size,
 * no rasterisation artefacts, no quality loss.
 *
 * Do not substitute a CSS approximation for this mark.
 */
export default function BrandMark({
  variant = "compact",
  surface = "dark",
  href = "/",
  className = "",
  priority = false,
  showSrName = true,
}: BrandMarkProps) {
  // Normalise aliases
  const v = variant === "lockup" ? "compact" : variant === "icon" ? "symbol" : variant;

  type AssetDef = { src: string; w: number; h: number; cls: string };

  const assets: Record<string, Record<string, AssetDef>> = {
    symbol: {
      dark:  { src: "/brand/handzj-symbol-on-dark.svg",        w: 730,  h: 698,  cls: "h-10 w-auto sm:h-11" },
      light: { src: "/brand/handzj-symbol-on-light.svg",       w: 730,  h: 698,  cls: "h-10 w-auto sm:h-11" },
    },
    compact: {
      dark:  { src: "/brand/handzj-logo-compact-on-dark.svg",  w: 4845, h: 1166, cls: "h-9 w-auto sm:h-10" },
      light: { src: "/brand/handzj-logo-compact-on-light.svg", w: 4845, h: 1166, cls: "h-9 w-auto sm:h-10" },
    },
    wordmark: {
      dark:  { src: "/brand/handzj-wordmark-on-dark.svg",      w: 4845, h: 1166, cls: "h-14 w-auto sm:h-16" },
      light: { src: "/brand/handzj-wordmark-on-light.svg",     w: 4845, h: 1166, cls: "h-14 w-auto sm:h-16" },
    },
  };

  const asset = assets[v]?.[surface] ?? assets.compact.dark;

  const visual = (
    <Image
      src={asset.src}
      alt={showSrName ? "HandzJ Tech Solutions" : ""}
      width={asset.w}
      height={asset.h}
      className={`${asset.cls} object-contain object-left`}
      priority={priority}
    />
  );

  const linkClasses = `inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${className}`;

  if (href) {
    return (
      <Link href={href} className={linkClasses} aria-label="HandzJ Tech Solutions home">
        {visual}
      </Link>
    );
  }

  return <span className={`inline-flex items-center ${className}`}>{visual}</span>;
}
