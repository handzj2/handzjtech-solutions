import Image from "next/image";
import Link from "next/link";

type BrandMarkProps = {
  /**
   * icon — compact circular monogram (nav)
   * lockup — full approved HandzJ logo (HJ + wordmark + tagline)
   * wordmark — approved logo without forcing tagline scale (same asset, larger)
   */
  variant?: "icon" | "lockup" | "wordmark";
  href?: string | null;
  className?: string;
  priority?: boolean;
  /** Accessible name; visual logo already contains text */
  showSrName?: boolean;
};

/**
 * Official approved HandzJ logo artwork.
 * Source: owner-approved hzj.png → /public/brand/logo-handzj-approved.png
 * Do not redraw or replace this mark with a CSS approximation.
 */
export default function BrandMark({
  variant = "icon",
  href = "/",
  className = "",
  priority = false,
  showSrName = true,
}: BrandMarkProps) {
  let visual: JSX.Element;

  if (variant === "icon") {
    visual = (
      <Image
        src="/icon-192.png"
        alt=""
        width={36}
        height={36}
        className="h-9 w-9 shrink-0 rounded-full ring-1 ring-white/15"
        priority={priority}
      />
    );
  } else if (variant === "lockup") {
    visual = (
      <Image
        src="/brand/logo-handzj-approved.png"
        alt="HandzJ Tech Solutions"
        width={200}
        height={205}
        className="h-11 w-auto object-contain object-left sm:h-12"
        priority={priority}
      />
    );
  } else {
    visual = (
      <Image
        src="/brand/logo-handzj-approved.png"
        alt="HandzJ Tech Solutions"
        width={280}
        height={287}
        className="h-16 w-auto object-contain object-left sm:h-20"
        priority={priority}
      />
    );
  }

  const classes = `inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${className}`;

  const content = (
    <>
      {visual}
      {showSrName && variant === "icon" ? (
        <span className="sr-only">HandzJ Tech Solutions</span>
      ) : null}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} aria-label="HandzJ Tech Solutions home">
        {content}
      </Link>
    );
  }

  return <span className={classes}>{content}</span>;
}
