import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/content";

type BrandMarkProps = {
  /** Use circular icon (header) or full logo asset */
  variant?: "icon" | "logo";
  /** Show wordmark text beside icon */
  showName?: boolean;
  href?: string | null;
  className?: string;
  priority?: boolean;
};

/**
 * Official HandzJ mark using existing production assets.
 * Does not redraw or replace the interlocked H/J logo — only references
 * /icon-192.png and /logo.png already in public/.
 */
export default function BrandMark({
  variant = "icon",
  showName = true,
  href = "/",
  className = "",
  priority = false,
}: BrandMarkProps) {
  const inner = (
    <>
      {variant === "icon" ? (
        <Image
          src="/icon-192.png"
          alt=""
          width={36}
          height={36}
          className="h-9 w-9 rounded-full ring-1 ring-white/10"
          priority={priority}
        />
      ) : (
        <Image
          src="/logo.png"
          alt=""
          width={48}
          height={48}
          className="h-12 w-12 object-contain"
          priority={priority}
        />
      )}
      {showName ? (
        <span className="text-base font-semibold tracking-tight text-white">
          {company.name}
        </span>
      ) : null}
      <span className="sr-only">{company.name}</span>
    </>
  );

  const classes = `inline-flex items-center gap-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }

  return <span className={classes}>{inner}</span>;
}
