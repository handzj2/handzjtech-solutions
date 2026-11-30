// Single source of verified site content.
// See DEVELOPMENT_CONTROL/CONTENT_CONTRACT.md — do not add unverified
// claims, statistics, testimonials, or contact details here.
//
// LE-1: contextual contact helpers and allowlists live here so pages
// cannot invent product/capability labels outside verified inventory.

export const company = {
  name: "HandzJ Tech Solutions",
  tagline: "We Build Brands. We Power Systems. We Drive Growth.",
  /** Customer-facing positioning — supports the tagline; not a replacement brand. */
  promise: "We make business operations work better.",
  positioning:
    "We help businesses solve operational problems, improve the way work gets done, connect their systems and put practical technology to work.",
  serviceModel: "Phone, WhatsApp, email, remote, or arranged on-site.",
  market: "Serving Uganda and the wider East African market, with services able to extend beyond it.",
};

/**
 * Capability areas presented as outcomes (not product marketing claims).
 * Used on home and solutions; tied to existing software + automation inventory.
 */
export const capabilityAreas: { title: string; description: string }[] = [
  {
    title: "Business operations assessment and improvement",
    description:
      "Understand how work actually runs, find the bottlenecks, and define a practical path forward.",
  },
  {
    title: "Business software and operational systems",
    description:
      "Lending, loan management, POS and related systems where software is the right intervention.",
  },
  {
    title: "Financial and administrative process solutions",
    description:
      "Support for payments, collections, reconciliation and day-to-day administrative work.",
  },
  {
    title: "System integration and data connectivity",
    description:
      "Connect tools and records that currently sit in separate places so teams work from the same picture.",
  },
  {
    title: "Workflow automation",
    description:
      "Reduce repetitive manual steps in spreadsheets, collections, reconciliation and browser work.",
  },
  {
    title: "Websites and digital customer acquisition",
    description:
      "Practical business websites and digital presence that support how you sell and serve customers.",
  },
  {
    title: "Reporting and decision support",
    description:
      "Make operational information easier to see and use when decisions depend on it.",
  },
  {
    title: "Implementation and ongoing support",
    description:
      "Configure, integrate or improve systems and stay available when operations need follow-through.",
  },
];

/** How a customer engages HandzJ — commercial pathway, not pricing. */
export const engagementSteps: { step: number; title: string; description: string }[] = [
  {
    step: 1,
    title: "Understand the problem",
    description:
      "An initial conversation about the business challenge — what is happening, who is affected, and what you want to improve.",
  },
  {
    step: 2,
    title: "Assess the operation",
    description:
      "Where deeper investigation is needed, a paid diagnostic or scoped professional assessment clarifies the real constraints.",
  },
  {
    step: 3,
    title: "Design the solution",
    description:
      "Identify the most practical intervention — process change, configuration, integration, automation, software or a combination.",
  },
  {
    step: 4,
    title: "Implement",
    description:
      "Configure, integrate, develop or improve the systems and processes agreed for the engagement.",
  },
  {
    step: 5,
    title: "Support and improve",
    description:
      "Ongoing support, monitoring and improvements where that is part of the agreed scope.",
  },
];

export const contact = {
  phone: { raw: "+256781909507", display: "0781 909 507" },
  whatsapp: { raw: "256757632884", display: "0757 632 884" },
  email: "handzj2@gmail.com",
};

export const contactLinks = {
  phoneHref: `tel:${contact.phone.raw}`,
  whatsappHref: `https://wa.me/${contact.whatsapp.raw}`,
  emailHref: `mailto:${contact.email}`,
};

export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/solutions" },
  { label: "Products", href: "/products" },
  { label: "Projects", href: "/projects" },
  { label: "Diagnostic", href: "/diagnostic" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const demoCta: NavItem = {
  label: "Start a diagnostic",
  href: "/diagnostic",
};

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Accessibility", href: "/accessibility" },
];

export type Product = {
  name: string;
  slug: string;
  summary: string;
  // Presentational grouping only — not a verified feature claim.
  category: string;
  // Optional: set only for products that are live, separately-deployed
  // applications the visitor can enter directly (vs. products that route
  // through a demo/contact request). External link — opens in a new tab.
  appUrl?: string;
};

// Names only — no feature claims until verified from source projects.
// Current verified inventory — not a permanent ceiling (Lead Engine V2).
export const products: Product[] = [
  {
    name: "Bingo Vintage",
    slug: "bingo-vintage",
    summary: "Motorcycle/asset and cash lending platform.",
    category: "Lending",
  },
  {
    name: "HZ SENTE",
    slug: "hz-sente",
    summary: "Online SaaS cash lending platform.",
    category: "Lending",
  },
  {
    name: "HZ Finance",
    slug: "hz-finance",
    summary: "Desktop lending application.",
    category: "Loan management",
  },
  {
    name: "HZ POS",
    slug: "hz-pos",
    summary: "POS and business management software.",
    category: "Business management",
  },
  {
    name: "HandzJ Digital Receipts",
    slug: "digital-receipts",
    summary: "Create professional digital receipts that customers can verify online.",
    category: "Digital receipts",
    // Live product — a separate deployment, not a HandzJ Tech route.
    // See DEVELOPMENT_CONTROL/DECISIONS.md for the integration record.
    appUrl: "https://recipting.vercel.app/",
  },
];

export type AutomationCategory = {
  name: string;
  // Stable key for allowlists / query params (derived from name; not a new claim).
  slug: string;
  // Generic, dictionary-level description of the term itself — not a
  // specific claim about how HandzJ Tech implements it.
  description: string;
};

export const automationCategories: AutomationCategory[] = [
  {
    name: "Excel and data automation",
    slug: "excel-data",
    description: "Turning repetitive spreadsheet work into automated steps.",
  },
  {
    name: "Collections automation",
    slug: "collections",
    description: "Automating the tracking and follow-up work behind recovering payments.",
  },
  {
    name: "Reconciliation",
    slug: "reconciliation",
    description: "Automating the matching of records across systems or statements.",
  },
  {
    name: "Browser tools and extensions",
    slug: "browser-tools",
    description: "Small tools that automate tasks inside the browser.",
  },
  {
    name: "Custom business automation",
    slug: "custom-automation",
    description: "Automation scoped to a specific business process on request.",
  },
];

export type Project = {
  name: string;
  slug: string;
  /** Short label for the type of engagement (e.g. "Client website"). */
  note: string;
  /** Concise description of the business and the site delivered — verified from the live site. */
  description: string;
  /**
   * Live production URL when the product is available on the web.
   * Omit for desktop-only applications (no public URL).
   */
  liveUrl?: string;
  /** Local screenshot path under /public (webp preferred). */
  image: string;
  /** Accessible alt text describing the screenshot. */
  imageAlt: string;
  /**
   * Whether the live site permits iframe embedding (verified via response
   * headers / browser test). When false, the portfolio shows the screenshot
   * and a visit link only — never a proxy or security bypass.
   * Must be false when liveUrl is omitted.
   */
  embeddable: boolean;
};

export const projects: Project[] = [
  {
    name: "Runda Technologies",
    slug: "runda-technologies",
    note: "Client website",
    description:
      "Electronics retail website with product catalogue, brand categories, and repair and maintenance services for phones, computers, TVs, and home electronics.",
    liveUrl: "https://rundatechnologies.com",
    image: "/projects/runda-technologies-home.webp",
    imageAlt:
      "Homepage of Runda Technologies showing the product catalogue, brand filters, and buy, swap, and repair actions",
    embeddable: true,
  },
  {
    name: "Busia Farmers Supplies",
    slug: "busia-farmers-supplies",
    note: "Client website",
    description:
      "Agricultural supplies website for a farmers' inputs and advisory business serving Mbale, Busia, and Kampala — product browsing, field activity records, and partner information.",
    liveUrl: "http://busiafamerssuupplies.com/",
    image: "/projects/busia-farmers-supplies-home.webp",
    imageAlt:
      "Homepage of Busia Farmers Supplies Limited with the company mission, field support highlights, and buyer and partner calls to action",
    embeddable: false,
  },
  {
    name: "Bingo Vintage",
    slug: "bingo-vintage",
    note: "HandzJ product",
    description:
      "Motorcycle and cash lending application with loan products, a repayment calculator, and sign-in for applicants and operators.",
    liveUrl: "https://bingo-vintage.vercel.app/",
    image: "/projects/bingo-vintage-home.webp",
    imageAlt:
      "Bingo Vintage homepage with the loan calculator and apply-for-a-loan call to action",
    // Browser-verified: iframe rendered the live marketing UI.
    embeddable: true,
  },
  {
    name: "HandzJ Digital Receipts",
    slug: "digital-receipts",
    note: "HandzJ product",
    description:
      "Digital receipt management — create a professional receipt image, share it, and let customers verify it online without a printer.",
    liveUrl: "https://recipting.vercel.app/",
    image: "/projects/digital-receipts-home.webp",
    imageAlt:
      "HandzJ Digital Receipts homepage showing the product message and a sample verified receipt",
    // X-Frame-Options: DENY and CSP frame-ancestors 'none' — embedding blocked.
    embeddable: false,
  },
  {
    name: "HZ SENTE",
    slug: "hz-sente",
    note: "HandzJ product",
    description:
      "Online SaaS cash lending platform for tracking disbursements, collections, expected amounts, and arrears from a cloud workspace.",
    liveUrl: "https://hz-finance-lyart.vercel.app/",
    image: "/projects/hz-sente-home.webp",
    imageAlt:
      "HZ SENTE online lending platform homepage with lending-book summary and log-in actions",
    // Live deployment brands as HZ SENTE. Headers do not block framing, but
    // browser embed tests showed a blank frame; screenshot + full-site link.
    embeddable: false,
  },
  {
    name: "HZ Finance",
    slug: "hz-finance",
    note: "Desktop application",
    description:
      "Desktop lending application (HZ Finance Pro) for loan management, collections, reports, and day-to-day microfinance operations — not a public web product.",
    // No public web URL — desktop only. Screenshot from owner-supplied app UI.
    image: "/projects/hz-finance-dashboard.webp",
    imageAlt:
      "HZ Finance Pro desktop application dashboard showing collections, outstanding, overdue, and related loan metrics",
    embeddable: false,
  },
];


// ---------------------------------------------------------------------------
// LE-1 contextual contact (allowlists + URL builders)
// ---------------------------------------------------------------------------

/** Approved CTA intents — owner-locked for LE-1; diagnostic extends assessment. */
export type ContactIntent =
  | "demo"
  | "product"
  | "automation"
  | "assessment"
  | "diagnostic"
  | "project"
  | "general";

export const contactIntents: Record<
  ContactIntent,
  { id: ContactIntent; label: string }
> = {
  demo: { id: "demo", label: "Request a Demo" },
  product: { id: "product", label: "Discuss a Product" },
  automation: { id: "automation", label: "Automate a Process" },
  assessment: { id: "assessment", label: "Request an Operations Assessment" },
  diagnostic: { id: "diagnostic", label: "Business Operations Diagnostic" },
  project: { id: "project", label: "Discuss a Project" },
  general: { id: "general", label: "General Enquiry" },
};

const INTENT_IDS = new Set<string>(Object.keys(contactIntents));
const PRODUCT_SLUGS = new Set(products.map((p) => p.slug));
const AUTOMATION_SLUGS = new Set(automationCategories.map((a) => a.slug));
const PROJECT_SLUGS = new Set(projects.map((p) => p.slug));

export function isContactIntent(value: string): value is ContactIntent {
  return INTENT_IDS.has(value);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getAutomationBySlug(slug: string): AutomationCategory | undefined {
  return automationCategories.find((a) => a.slug === slug);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export type ContactContextInput = {
  intent?: string | string[] | undefined;
  product?: string | string[] | undefined;
  capability?: string | string[] | undefined;
  project?: string | string[] | undefined;
};

export type ResolvedContactContext = {
  intent: ContactIntent | null;
  intentLabel: string | null;
  /** Display label for the subject of interest (product, automation, or project name). */
  subjectLabel: string | null;
  productSlug: string | null;
  capabilitySlug: string | null;
  projectSlug: string | null;
};

function firstString(value: string | string[] | undefined): string | null {
  if (typeof value === "string") return value;
  if (Array.isArray(value) && typeof value[0] === "string") return value[0];
  return null;
}

/**
 * Resolve display-only contact context from query params.
 * Unknown values are ignored (safe default = plain contact).
 * Never returns raw user strings for rendering — only allowlisted labels.
 */
export function resolveContactContext(
  input: ContactContextInput
): ResolvedContactContext {
  const intentRaw = firstString(input.intent);
  const productRaw = firstString(input.product);
  const capabilityRaw = firstString(input.capability);
  const projectRaw = firstString(input.project);

  const intent =
    intentRaw && isContactIntent(intentRaw) ? intentRaw : null;
  const intentLabel = intent ? contactIntents[intent].label : null;

  let subjectLabel: string | null = null;
  let productSlug: string | null = null;
  let capabilitySlug: string | null = null;
  let projectSlug: string | null = null;

  if (productRaw && PRODUCT_SLUGS.has(productRaw)) {
    productSlug = productRaw;
    subjectLabel = getProductBySlug(productRaw)?.name ?? null;
  } else if (capabilityRaw && AUTOMATION_SLUGS.has(capabilityRaw)) {
    capabilitySlug = capabilityRaw;
    subjectLabel = getAutomationBySlug(capabilityRaw)?.name ?? null;
  } else if (projectRaw && PROJECT_SLUGS.has(projectRaw)) {
    projectSlug = projectRaw;
    subjectLabel = getProjectBySlug(projectRaw)?.name ?? null;
  }

  return {
    intent,
    intentLabel,
    subjectLabel,
    productSlug,
    capabilitySlug,
    projectSlug,
  };
}

export type BuildContactOptions = {
  intent: ContactIntent;
  /** Verified display label only (product name, automation name, project name). */
  subjectLabel?: string;
};

function prefillBody(intent: ContactIntent, subjectLabel?: string): string {
  const intentLabel = contactIntents[intent].label;
  const interest = subjectLabel?.trim() || "HandzJ Tech Solutions";
  return [
    "Hello HandzJ Tech,",
    "",
    `I'm interested in ${interest}.`,
    "",
    `I'd like to discuss: ${intentLabel}.`,
    "",
  ].join("\n");
}

/** WhatsApp deep link with editable prefill. Uses existing number only. */
export function buildWhatsAppUrl(options: BuildContactOptions): string {
  const text = prefillBody(options.intent, options.subjectLabel);
  return `https://wa.me/${contact.whatsapp.raw}?text=${encodeURIComponent(text)}`;
}

/** mailto with subject/body context. Uses existing email only. */
export function buildMailtoUrl(options: BuildContactOptions): string {
  const intentLabel = contactIntents[options.intent].label;
  const subject = options.subjectLabel
    ? `${intentLabel} — ${options.subjectLabel}`
    : intentLabel;
  const body = prefillBody(options.intent, options.subjectLabel);
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Internal contact page link preserving allowlisted context. */
export function buildContactPageHref(options: {
  intent: ContactIntent;
  productSlug?: string;
  capabilitySlug?: string;
  projectSlug?: string;
}): string {
  const params = new URLSearchParams();
  params.set("intent", options.intent);
  if (options.productSlug && PRODUCT_SLUGS.has(options.productSlug)) {
    params.set("product", options.productSlug);
  }
  if (options.capabilitySlug && AUTOMATION_SLUGS.has(options.capabilitySlug)) {
    params.set("capability", options.capabilitySlug);
  }
  if (options.projectSlug && PROJECT_SLUGS.has(options.projectSlug)) {
    params.set("project", options.projectSlug);
  }
  return `/contact?${params.toString()}`;
}
