type HandzJStrikeProps = {
  /** Colour of the strike */
  tone?: "amber" | "green" | "ivory";
  /** Slight dynamic angle */
  angled?: boolean;
  /** Width class, e.g. w-16, w-24, w-full */
  className?: string;
  /** Accessible label when the strike is meaningful, otherwise decorative */
  label?: string;
};

/**
 * HandzJ Strike — recurring art-directed line.
 * Amber = emphasis / transformation; Green = progress; Ivory = contrast on dark.
 */
export default function HandzJStrike({
  tone = "amber",
  angled = false,
  className = "w-16",
  label,
}: HandzJStrikeProps) {
  const toneClass =
    tone === "green"
      ? "hj-strike--green"
      : tone === "ivory"
        ? "hj-strike--ivory"
        : "hj-strike--amber";

  return (
    <span
      className={`hj-strike ${toneClass} ${angled ? "hj-strike--angled" : ""} ${className}`}
      role={label ? "img" : "presentation"}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
