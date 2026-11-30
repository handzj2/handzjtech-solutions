import HandzJStrike from "@/components/brand/HandzJStrike";

type SectionHeadingProps = {
  as?: "h1" | "h2" | "h3";
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  /** Optional signature strike — use sparingly, not on every heading */
  strike?: boolean | "amber" | "green" | "ivory";
  /** Optional eyebrow label above the title */
  eyebrow?: string;
};

export default function SectionHeading({
  as = "h2",
  title,
  description,
  align = "left",
  tone = "light",
  strike,
  eyebrow,
}: SectionHeadingProps) {
  const Heading = as;
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  const titleColor = tone === "dark" ? "text-white" : "text-ink";
  const descColor = tone === "dark" ? "text-white/70" : "text-ink/70";

  const headingSize =
    as === "h1"
      ? "hj-heading hj-heading--display text-3xl sm:text-4xl lg:text-5xl"
      : as === "h2"
        ? "hj-heading text-2xl sm:text-3xl"
        : "hj-heading text-xl sm:text-2xl";

  const strikeTone =
    strike === true
      ? tone === "dark"
        ? "amber"
        : "green"
      : strike === "amber" || strike === "green" || strike === "ivory"
        ? strike
        : null;

  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow ? (
        <p
          className={`hj-eyebrow mb-3 ${
            tone === "dark" ? "text-brand" : "text-brand"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <Heading className={`${headingSize} ${titleColor}`}>{title}</Heading>
      {strikeTone ? (
        <div
          className={`mt-4 ${align === "center" ? "flex justify-center" : ""}`}
        >
          <HandzJStrike tone={strikeTone} angled className="w-14" />
        </div>
      ) : null}
      {description ? (
        <p
          className={`${
            strikeTone ? "mt-5" : "mt-3"
          } text-base leading-relaxed sm:text-[1.05rem] ${descColor}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
