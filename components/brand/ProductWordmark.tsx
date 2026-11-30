/**
 * HandzJ product wordmarks — designed lettering, not plain coloured text.
 * Each product has distinct proportions and colour hierarchy within Signature DNA.
 * Official company logo remains separate (BrandMark + public assets).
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
  size?: "sm" | "md" | "lg" | "xl";
  surface?: "light" | "dark";
  className?: string;
  showDescriptor?: boolean;
};

const sizeClass: Record<NonNullable<ProductWordmarkProps["size"]>, string> = {
  sm: "text-[1.125rem] leading-none sm:text-xl",
  md: "text-2xl leading-none sm:text-3xl",
  lg: "text-3xl leading-none sm:text-4xl",
  xl: "text-4xl leading-none sm:text-5xl lg:text-[3.5rem]",
};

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
    <span className="inline-flex flex-col items-start gap-1.5">
      <span className={`relative inline-flex items-baseline ${sizeClass[size]}`}>
        <span
          className={`relative font-bold tracking-[-0.06em] ${ivory}`}
          style={{ fontFeatureSettings: '"kern" 1' }}
        >
          K
          <span
            className="absolute left-[8%] top-[52%] h-[0.11em] w-[78%] -translate-y-1/2 -rotate-[14deg] rounded-[1px] bg-brand-amber"
            aria-hidden
          />
        </span>
        <span className="font-bold tracking-[-0.05em] text-brand-amber">a</span>
        <span className="font-bold tracking-[-0.05em] text-brand">z</span>
        <span className={`relative font-bold tracking-[-0.05em] ${ivory}`}>
          i
          <span
            className="absolute left-1/2 top-[0.08em] h-[0.18em] w-[0.18em] -translate-x-1/2 rounded-full bg-brand-amber"
            aria-hidden
          />
        </span>
      </span>
      {showDescriptor ? (
        <span
          className={`text-[0.65rem] font-medium uppercase tracking-[0.22em] ${
            surface === "dark" ? "text-silver" : "text-ink/55"
          }`}
        >
          by HandzJ
        </span>
      ) : null}
      <span className="sr-only">Kazi{showDescriptor ? " by HandzJ" : ""}</span>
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
  return (
    <span className="inline-flex flex-col items-start gap-2">
      <span className="relative inline-block">
        <span
          className={`inline-flex items-baseline font-bold tracking-[-0.045em] ${sizeClass[size]}`}
        >
          <span className="text-brand">O</span>
          <span className={primary}>perations</span>
        </span>
        <span
          className="mt-2 block h-[3px] w-[2.75rem] origin-left -rotate-[7deg] rounded-sm bg-brand-amber"
          aria-hidden
        />
      </span>
      <span
        className={`font-semibold tracking-[-0.03em] ${
          surface === "dark" ? "text-silver" : "text-ink/70"
        }`}
        style={{
          fontSize:
            size === "xl"
              ? "1.35rem"
              : size === "lg"
                ? "1.15rem"
                : size === "md"
                  ? "1rem"
                  : "0.9rem",
        }}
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
  const hz =
    surface === "dark" ? "text-silver-highlight" : "text-ink-soft";
  const name =
    product === "SENTE"
      ? "text-brand"
      : product === "POS"
        ? "text-brand-dark"
        : surface === "dark"
          ? "text-ivory"
          : "text-ink";

  return (
    <span className="inline-flex flex-col items-start gap-1">
      <span
        className={`inline-flex items-center font-bold tracking-[-0.04em] ${sizeClass[size]}`}
      >
        <span className={hz}>HZ</span>
        <span
          className="mx-[0.18em] inline-block h-[0.5em] w-[2.5px] rounded-full bg-brand-amber"
          aria-hidden
        />
        <span className={`${name} tracking-[-0.03em]`}>{product}</span>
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
    <span className="relative inline-block pb-1">
      <span
        className={`inline-flex flex-wrap items-baseline font-bold tracking-[-0.04em] ${sizeClass[size]}`}
      >
        <span className={base}>Bin</span>
        <span className="text-brand">g</span>
        <span className={base}>o</span>
        <span className="inline-block w-[0.28em]" aria-hidden />
        <span className="text-brand-amber">V</span>
        <span className={base}>intage</span>
      </span>
      <span
        className="absolute bottom-0 left-0 h-[2.5px] w-[42%] rounded-sm bg-brand"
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
    <span className="inline-flex flex-col items-start gap-1.5">
      <span
        className={`inline-flex flex-wrap items-baseline gap-x-[0.28em] font-bold tracking-[-0.04em] ${sizeClass[size]}`}
      >
        <span className="text-brand">Digital</span>
        <span className={base}>Receipts</span>
      </span>
      <span
        className={`text-[0.65rem] font-medium uppercase tracking-[0.2em] ${
          surface === "dark" ? "text-silver" : "text-ink/50"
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
  const mid = surface === "dark" ? "text-ivory" : "text-ink";
  return (
    <span className="inline-flex flex-col items-start gap-2">
      <span
        className={`inline-flex items-baseline font-bold tracking-[-0.05em] ${sizeClass[size]}`}
      >
        <span className="text-brand-dark">H</span>
        <span className={mid}>andz</span>
        <span className="text-brand">J</span>
      </span>
      <span
        className={`text-[0.65rem] font-medium uppercase tracking-[0.22em] ${
          surface === "dark" ? "text-silver" : "text-ink/50"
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
    <span className={`inline-flex select-none ${className}`}>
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
