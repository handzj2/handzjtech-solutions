import Link from "next/link";
import { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost" | "onDark" | "cta";

/*
 * Base: static string, fully scannable by Tailwind JIT.
 * D2 (hover) + D3 (click) interaction is handled via .hj-btn-* CSS classes
 * in globals.css — those rules reference :hover/:active directly, so they
 * don't depend on JIT scanning.
 */
const base =
  "hj-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded px-5 text-sm font-medium tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:   "hj-btn-primary bg-brand text-white shadow-sm",
  secondary: "hj-btn-secondary border border-mist bg-white text-ink",
  ghost:     "hj-btn-ghost border border-transparent bg-transparent text-brand",
  onDark:    "hj-btn-on-dark border border-white/20 bg-white/5 text-white",
  // Sunset Orange — decisive primary action (header CTA, diagnostic entry)
  cta:       "hj-btn-cta bg-brand-orange text-white shadow-sm",
};

type LinkButtonProps = {
  variant?: Variant;
  href: string;
  external?: boolean;
} & AnchorHTMLAttributes<HTMLAnchorElement>;

type NativeButtonProps = {
  variant?: Variant;
  href?: undefined;
} & ButtonHTMLAttributes<HTMLButtonElement>;

type ButtonProps = LinkButtonProps | NativeButtonProps;

export default function Button(props: ButtonProps) {
  const { variant = "primary", className = "", ...rest } = props;
  const classes = `${base} ${variants[variant]} ${className}`;

  if ("href" in props && props.href) {
    const { href, external, ...anchorRest } = rest as LinkButtonProps;
    if (external) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
          {...anchorRest}
        />
      );
    }
    return (
      <Link href={href} className={classes} {...anchorRest}>
        {props.children}
      </Link>
    );
  }

  const { ...buttonRest } = rest as NativeButtonProps;
  return <button className={classes} {...buttonRest} />;
}
