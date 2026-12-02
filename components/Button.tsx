import Link from "next/link";
import { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost" | "onDark";

const base =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded px-5 text-sm font-medium tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60";

/*
 * D2 (Hover) + D3 (Click) interaction classes per variant.
 * Lift, press feedback and transition timing follow the HandzJ motion spec.
 */
const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-white shadow-sm " +
    "transition-all duration-200 " +
    "hover:bg-brand-dark hover:-translate-y-px hover:shadow-[0_4px_16px_rgba(22,131,106,0.3)] " +
    "active:translate-y-0 active:scale-[0.985] active:shadow-none active:transition-none",
  secondary:
    "border border-mist bg-white text-ink " +
    "transition-all duration-200 " +
    "hover:border-brand hover:text-brand hover:-translate-y-px " +
    "active:translate-y-0 active:scale-[0.985] active:transition-none",
  ghost:
    "border border-transparent bg-transparent text-brand " +
    "transition-colors duration-150 " +
    "hover:bg-brand/10 " +
    "active:bg-brand/20 active:transition-none",
  onDark:
    "border border-white/20 bg-white/5 text-white " +
    "transition-all duration-200 " +
    "hover:border-brand hover:bg-brand/20 hover:text-white hover:-translate-y-px " +
    "active:translate-y-0 active:scale-[0.985] active:transition-none",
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
