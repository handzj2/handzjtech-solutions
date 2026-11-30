/**
 * Designed product wordmarks — letter-level colour and optional strike.
 * Not plain typed labels. Each product keeps a distinct treatment while
 * sharing HandzJ DNA (palette, geometry, strike).
 *
 * Kazi treatment is available when the owner sets the public name to Kazi;
 * until then use "operations-diagnostic" for the working feature name.
 */

export type WordmarkId =
  | "kazi"
  | "operations-diagnostic"
  | "hz-sente"
  | "hz-finance"
  | "hz-pos"
  | "bingo-vintage"
  | "digital-receipts"
  | "handzj";

type ProductWordmarkProps = {
  id: WordmarkId;
  /** Visual size */
  size?: "sm" | "md" | "lg" | "xl";
  /** Surface the wordmark sits on */
  surface?: "light" | "dark";
  className?: string;
  /** Show "by HandzJ" / product descriptor where defined */
  showDescriptor?: boolean;
};

const sizeClass: Record<NonNullable<ProductWordmarkProps["size"]>, string> = {
  sm: "text-lg sm:text-xl",
  md: "text-2xl sm:text-3xl",
  lg: "text-3xl sm:text-4xl",
  xl: "text-4xl sm:text-5xl lg:text-6xl",
};

type LetterSpec = { ch: string; className: string };

function Letters({
  letters,
  size,
}: {
  letters: LetterSpec[];
  size: NonNullable<ProductWordmarkProps["size"]>;
}) {
  return (
    <span className={`hj-wordmark ${sizeClass[size]}`} aria-hidden="true">
      {letters.map((L, i) => (
        <span key={`${L.ch}-${i}`} className={L.className}>
          {L.ch}
        </span>
      ))}
    </span>
  );
}

/** Kazi — K ivory, a amber, z green, i ivory + amber dot; amber strike on K. */
function KaziMark({
  size,
  surface,
  showDescriptor,
}: {
  size: NonNullable<ProductWordmarkProps["size"]>;
  surface: "light" | "dark";
  showDescriptor: boolean;
}) {
  const ivory = surface === "dark" ? "text-ivory" : "text-ink";
  return (
    <span className="inline-flex flex-col items-start gap-1">
      <span className="relative inline-block">
        <Letters
          size={size}
          letters={[
            { ch: "K", className: ivory },
            { ch: "a", className: "text-brand-amber" },
            { ch: "z", className: "text-brand" },
            { ch: "i", className: `${ivory} relative` },
          ]}
        />
        {/* Amber tittle on i */}
        <span
          className="pointer-events-none absolute text-brand-amber"
          style={{
            right: "0.08em",
            top: size === "xl" || size === "lg" ? "0.12em" : "0.08em",
            fontSize: "0.35em",
            lineHeight: 1,
          }}
          aria-hidden
        >
          •
        </span>
        {/* Amber strike across K */}
        <span
          className="pointer-events-none absolute left-0 top-[55%] h-[0.12em] w-[0.55em] -translate-y-1/2 -rotate-[12deg] rounded-sm bg-brand-amber"
          aria-hidden
        />
      </span>
      {showDescriptor ? (
        <span
          className={`hj-wordmark-sub ${
            surface === "dark" ? "text-ivory/70" : "text-ink/60"
          }`}
        >
          by HandzJ
        </span>
      ) : null}
      <span className="sr-only">Kazi by HandzJ</span>
    </span>
  );
}

function OperationsDiagnosticMark({
  size,
  surface,
}: {
  size: NonNullable<ProductWordmarkProps["size"]>;
  surface: "light" | "dark";
}) {
  const primary = surface === "dark" ? "text-ivory" : "text-ink";
  const accent = "text-brand";
  return (
    <span className="inline-flex flex-col items-start gap-2">
      <span className="relative inline-block">
        <span className={`hj-wordmark ${sizeClass[size]} ${primary}`}>
          <span className={accent}>O</span>
          <span>perations</span>
        </span>
        <span
          className="mt-1 block h-[3px] w-[2.5rem] -rotate-[6deg] rounded-sm bg-brand-amber"
          aria-hidden
        />
      </span>
      <span
        className={`hj-wordmark text-[0.55em] font-semibold tracking-tight ${
          surface === "dark" ? "text-silver" : "text-ink/70"
        }`}
        style={{ fontSize: size === "xl" ? "1.25rem" : size === "lg" ? "1.1rem" : "0.95rem" }}
      >
        Diagnostic
      </span>
      <span className="sr-only">Operations Diagnostic</span>
    </span>
  );
}

function HzFamilyMark({
  product,
  size,
  surface,
}: {
  product: "SENTE" | "Finance" | "POS";
  size: NonNullable<ProductWordmarkProps["size"]>;
  surface: "light" | "dark";
}) {
  const hzColor = surface === "dark" ? "text-silver-highlight" : "text-ink-soft";
  const nameColor =
    product === "SENTE"
      ? "text-brand"
      : product === "Finance"
        ? surface === "dark"
          ? "text-ivory"
          : "text-ink"
        : "text-brand-dark";

  return (
    <span className="inline-flex flex-col items-start gap-1">
      <span className={`hj-wordmark ${sizeClass[size]}`}>
        <span className={`${hzColor} tracking-tight`}>HZ</span>
        <span className="mx-[0.12em] inline-block h-[0.55em] w-[2px] self-center bg-brand-amber opacity-90" aria-hidden />
        <span className={nameColor}>{product}</span>
      </span>
      <span className="sr-only">HZ {product}</span>
    </span>
  );
}

function BingoMark({
  size,
  surface,
}: {
  size: NonNullable<ProductWordmarkProps["size"]>;
  surface: "light" | "dark";
}) {
  const base = surface === "dark" ? "text-ivory" : "text-ink";
  return (
    <span className="relative inline-block">
      <Letters
        size={size}
        letters={[
          { ch: "B", className: base },
          { ch: "i", className: base },
          { ch: "n", className: base },
          { ch: "g", className: "text-brand" },
          { ch: "o", className: base },
          { ch: " ", className: "w-[0.25em]" },
          { ch: "V", className: "text-brand-amber" },
          { ch: "intage", className: base },
        ]}
      />
      <span
        className="absolute -bottom-1 left-0 h-[2px] w-[40%] rounded-sm bg-brand"
        aria-hidden
      />
      <span className="sr-only">Bingo Vintage</span>
    </span>
  );
}

function DigitalReceiptsMark({
  size,
  surface,
}: {
  size: NonNullable<ProductWordmarkProps["size"]>;
  surface: "light" | "dark";
}) {
  const base = surface === "dark" ? "text-ivory" : "text-ink";
  return (
    <span className="inline-flex flex-col items-start gap-1">
      <span className={`hj-wordmark ${sizeClass[size]} ${base}`}>
        <span className="text-brand">Digital</span>
        <span className="mx-[0.2em]" />
        <span>Receipts</span>
      </span>
      <span
        className={`hj-wordmark-sub ${
          surface === "dark" ? "text-ivory/60" : "text-ink/55"
        }`}
      >
        HandzJ
      </span>
      <span className="sr-only">HandzJ Digital Receipts</span>
    </span>
  );
}

function HandzJMark({
  size,
  surface,
}: {
  size: NonNullable<ProductWordmarkProps["size"]>;
  surface: "light" | "dark";
}) {
  const base = surface === "dark" ? "text-ivory" : "text-ink";
  return (
    <span className="inline-flex flex-col items-start gap-1.5">
      <span className={`hj-wordmark ${sizeClass[size]} ${base}`}>
        <span className="text-brand-dark">H</span>
        <span>andz</span>
        <span className="text-brand">J</span>
      </span>
      <span
        className={`hj-wordmark-sub ${
          surface === "dark" ? "text-silver" : "text-ink/55"
        }`}
      >
        Tech Solutions
      </span>
      <span className="sr-only">HandzJ Tech Solutions</span>
    </span>
  );
}

export default function ProductWordmark({
  id,
  size = "md",
  surface = "light",
  className = "",
  showDescriptor = false,
}: ProductWordmarkProps) {
  return (
    <span className={`inline-flex ${className}`}>
      {id === "kazi" ? (
        <KaziMark size={size} surface={surface} showDescriptor={showDescriptor} />
      ) : id === "operations-diagnostic" ? (
        <OperationsDiagnosticMark size={size} surface={surface} />
      ) : id === "hz-sente" ? (
        <HzFamilyMark product="SENTE" size={size} surface={surface} />
      ) : id === "hz-finance" ? (
        <HzFamilyMark product="Finance" size={size} surface={surface} />
      ) : id === "hz-pos" ? (
        <HzFamilyMark product="POS" size={size} surface={surface} />
      ) : id === "bingo-vintage" ? (
        <BingoMark size={size} surface={surface} />
      ) : id === "digital-receipts" ? (
        <DigitalReceiptsMark size={size} surface={surface} />
      ) : (
        <HandzJMark size={size} surface={surface} />
      )}
    </span>
  );
}

/** Map verified product slug → wordmark id */
export function wordmarkIdForProductSlug(slug: string): WordmarkId | null {
  switch (slug) {
    case "bingo-vintage":
      return "bingo-vintage";
    case "hz-sente":
      return "hz-sente";
    case "hz-finance":
      return "hz-finance";
    case "hz-pos":
      return "hz-pos";
    case "digital-receipts":
      return "digital-receipts";
    default:
      return null;
  }
}
