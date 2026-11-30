/**
 * Business Operations Diagnostic — configurable feature content & assessment logic.
 *
 * Display name is configurable. Do not hardcode a product brand (e.g. "Kazi")
 * until the owner confirms it. Working name: Business Operations Diagnostic.
 *
 * Assessment is preliminary guidance only — not a paid professional audit.
 * No financial savings, timelines, or cost estimates are invented.
 */

export const diagnosticConfig = {
  /** Working feature name — change here when a product name is approved. */
  displayName: "Kazi",
  shortName: "Kazi",
  tagline: "Diagnose · Optimise · Transform",
  descriptor: "by HandzJ",
  /**
   * Wordmark id for ProductWordmark CSS mark; official raster brand art is preferred on page.
   */
  wordmarkId: "kazi" as const,
  /** Official Kazi brand art */
  brandImage: "/brand/kazi-branding-dark-web.png",
  intro:
    "Something in your business isn't working as it should? Let's understand what's happening and identify a practical way forward.",
  disclaimer:
    "This is a preliminary guide based on what you share. It is not a complete professional audit. A paid diagnostic or scoped assessment may still be needed before implementation.",
  pathLabel: "How engagement usually works",
};

export type IndustryOption =
  | "retail-wholesale"
  | "financial-services"
  | "agriculture-supply"
  | "services-other"
  | "prefer-not-say";

export const industryOptions: { id: IndustryOption; label: string }[] = [
  { id: "retail-wholesale", label: "Retail, wholesale or distribution" },
  { id: "financial-services", label: "Financial services, SACCO or microfinance" },
  { id: "agriculture-supply", label: "Agriculture or supply chain" },
  { id: "services-other", label: "Other services or mixed operations" },
  { id: "prefer-not-say", label: "Prefer not to say" },
];

export type FrequencyOption = "daily" | "weekly" | "monthly" | "occasional";

export const frequencyOptions: { id: FrequencyOption; label: string }[] = [
  { id: "daily", label: "Daily or almost every day" },
  { id: "weekly", label: "Weekly" },
  { id: "monthly", label: "Monthly or less often" },
  { id: "occasional", label: "Occasionally / when it surfaces" },
];

/** Suggested problem prompts — open description is still primary. */
export const problemExamples = [
  "We struggle to reconcile payments.",
  "Our stock records do not match actual stock.",
  "We use several systems that don't communicate.",
  "We spend too much time preparing reports.",
  "We lose track of customer orders.",
  "Our staff repeat the same manual tasks.",
  "We need a system to manage a particular operation.",
  "Our existing software is not serving us properly.",
];

export type InterventionType =
  | "process-improvement"
  | "software-optimisation"
  | "system-integration"
  | "workflow-automation"
  | "custom-software"
  | "reporting-visibility"
  | "website-digital"
  | "professional-assessment";

export type DiagnosticAnswers = {
  problemText: string;
  businessName: string;
  industry: IndustryOption | "";
  currentProcess: string;
  existingTools: string;
  mainDifficulty: string;
  frequency: FrequencyOption | "";
  whoAffected: string;
  desiredOutcome: string;
};

export type AssessmentResult = {
  problemSummary: string;
  likelyBottleneck: string;
  contributingFactors: string[];
  recommendedFirstIntervention: InterventionType;
  interventionLabel: string;
  interventionRationale: string;
  informationStillNeeded: string[];
  suggestedNextStep: string;
  priorityNotes: string[];
};

const INTERVENTION_LABELS: Record<InterventionType, string> = {
  "process-improvement": "Process improvement",
  "software-optimisation": "Existing software configuration or optimisation",
  "system-integration": "System integration and data connectivity",
  "workflow-automation": "Workflow automation",
  "custom-software": "Custom software development (only if justified)",
  "reporting-visibility": "Reporting and information visibility",
  "website-digital": "Website or digital customer acquisition",
  "professional-assessment": "Professional assessment before recommending a solution",
};

function containsAny(text: string, terms: string[]): boolean {
  const t = text.toLowerCase();
  return terms.some((term) => t.includes(term));
}

/**
 * Rule-based preliminary assessment from visitor answers.
 * Prefers process, configuration, integration and automation over custom build.
 */
export function buildAssessment(answers: DiagnosticAnswers): AssessmentResult {
  const blob = [
    answers.problemText,
    answers.mainDifficulty,
    answers.currentProcess,
    answers.existingTools,
    answers.desiredOutcome,
  ]
    .join(" ")
    .toLowerCase();

  const hasMultipleSystems = containsAny(blob, [
    "several system",
    "multiple system",
    "don't communicate",
    "do not communicate",
    "not connected",
    "disconnected",
    "separate system",
    "different system",
  ]);
  const hasReconciliation = containsAny(blob, [
    "reconcil",
    "payment match",
    "mobile money",
    "collections",
    "arrears",
    "disbursement",
    "loan book",
    "repayment",
  ]);
  const hasStock = containsAny(blob, [
    "stock",
    "inventory",
    "warehouse",
    "store record",
  ]);
  const hasReporting = containsAny(blob, [
    "report",
    "dashboard",
    "visibility",
    "see the numbers",
    "excel report",
  ]);
  const hasManualRepetition = containsAny(blob, [
    "manual",
    "repeat",
    "copy paste",
    "spreadsheet",
    "excel",
    "same task",
  ]);
  const hasOrders = containsAny(blob, [
    "order",
    "delivery",
    "customer track",
    "fulfil",
  ]);
  const hasWebsite = containsAny(blob, [
    "website",
    "online presence",
    "customers find us",
    "digital marketing",
  ]);
  const hasSoftwareFit = containsAny(blob, [
    "existing software",
    "current system",
    "not serving",
    "not working properly",
    "configure",
    "pos",
    "point of sale",
    "lending software",
  ]);
  const wantsNewSystem = containsAny(blob, [
    "need a system",
    "build a system",
    "new software",
    "custom software",
    "new platform",
  ]);

  let recommended: InterventionType = "professional-assessment";
  let rationale =
    "The description points to an operational issue that needs a short professional conversation before locking a technical path.";

  if (hasMultipleSystems) {
    recommended = "system-integration";
    rationale =
      "Disconnected systems often create double entry, reconciliation work and inconsistent records. Connecting data flows is usually a better first step than replacing everything.";
  } else if (hasReconciliation || (hasManualRepetition && hasReporting)) {
    recommended = "workflow-automation";
    rationale =
      "Repeated matching, follow-up or report preparation is a strong candidate for structured automation on top of tools you already use.";
  } else if (hasStock || hasOrders) {
    recommended = "process-improvement";
    rationale =
      "Stock and order gaps are often a mix of process discipline and tool fit. Clarifying the operating process usually comes before buying or building software.";
  } else if (hasSoftwareFit) {
    recommended = "software-optimisation";
    rationale =
      "When existing software is already in place, configuration and how teams use it often unlock more value than a new product.";
  } else if (hasReporting) {
    recommended = "reporting-visibility";
    rationale =
      "Reporting load usually means data is scattered or not structured for decisions. Visibility work can start small without a full platform rewrite.";
  } else if (hasWebsite) {
    recommended = "website-digital";
    rationale =
      "Customer acquisition and information gaps on the web are addressed with practical digital presence work, not necessarily operational software.";
  } else if (wantsNewSystem) {
    recommended = "professional-assessment";
    rationale =
      "A request for a new system should be tested against process and existing tools first. Custom development is only justified after that check.";
  } else if (hasManualRepetition) {
    recommended = "workflow-automation";
    rationale =
      "Repetitive manual work is a common starting point for automation once the steps and exceptions are clear.";
  }

  const contributingFactors: string[] = [];
  if (hasMultipleSystems) contributingFactors.push("Systems or records that do not share data cleanly");
  if (hasManualRepetition) contributingFactors.push("Manual, repeated steps (often in spreadsheets or chat)");
  if (hasReconciliation) contributingFactors.push("Payment or collections matching effort");
  if (hasStock) contributingFactors.push("Gap between recorded and actual stock or inventory");
  if (hasReporting) contributingFactors.push("Time spent assembling operational reports");
  if (answers.frequency === "daily")
    contributingFactors.push("Issue appears frequently (daily), so small process friction compounds");
  if (!answers.existingTools.trim())
    contributingFactors.push("Existing tools were not fully described — tool landscape still unclear");
  if (contributingFactors.length === 0)
    contributingFactors.push("Operational friction described in the problem statement; root cause not yet confirmed");

  const informationStillNeeded: string[] = [
    "How many people touch this process in a typical week",
    "Whether any existing software or mobile-money tools must stay in place",
  ];
  if (!answers.businessName.trim())
    informationStillNeeded.unshift("Business name and approximate size of the operation");
  if (!answers.existingTools.trim())
    informationStillNeeded.push("List of current tools (spreadsheets, POS, lending software, WhatsApp workflows, etc.)");
  if (!answers.whoAffected.trim())
    informationStillNeeded.push("Which roles are most affected (owners, cashiers, field staff, finance)");
  if (recommended === "custom-software" || wantsNewSystem)
    informationStillNeeded.push("Whether a simpler process or configuration change could meet the need first");

  const priorityNotes: string[] = [
    "Prefer fixing process and connectivity before commissioning new software.",
    "Implementation scope and pricing depend on the real requirements after discussion.",
  ];
  if (answers.frequency === "daily")
    priorityNotes.unshift("High frequency suggests prioritising a quick win on the most painful step.");

  const problemSummary =
    answers.problemText.trim().slice(0, 280) ||
    answers.mainDifficulty.trim().slice(0, 280) ||
    "Operational difficulty described during the diagnostic.";

  const likelyBottleneck =
    answers.mainDifficulty.trim() ||
    (hasMultipleSystems
      ? "Information and work split across systems that do not connect"
      : hasManualRepetition
        ? "Manual effort repeating the same operational steps"
        : "Unclear or strained operational process around the stated problem");

  return {
    problemSummary,
    likelyBottleneck,
    contributingFactors,
    recommendedFirstIntervention: recommended,
    interventionLabel: INTERVENTION_LABELS[recommended],
    interventionRationale: rationale,
    informationStillNeeded,
    suggestedNextStep:
      "Share this preliminary assessment with HandzJ (WhatsApp or email), then book an initial conversation. Where a deeper look is needed, a paid diagnostic can follow before any implementation.",
    priorityNotes,
  };
}

/** Build a plain-text summary suitable for WhatsApp / email prefill. */
export function formatAssessmentForHandoff(
  answers: DiagnosticAnswers,
  result: AssessmentResult
): string {
  const industryLabel =
    industryOptions.find((o) => o.id === answers.industry)?.label || "Not specified";
  const frequencyLabel =
    frequencyOptions.find((o) => o.id === answers.frequency)?.label || "Not specified";

  return [
    "Hello HandzJ Tech,",
    "",
    "I completed the Kazi diagnostic (by HandzJ) on your website. Summary:",
    "",
    `Business: ${answers.businessName.trim() || "Not provided"}`,
    `Industry: ${industryLabel}`,
    `Frequency: ${frequencyLabel}`,
    "",
    "Problem:",
    answers.problemText.trim() || "(not provided)",
    "",
    `Main difficulty: ${answers.mainDifficulty.trim() || "(not provided)"}`,
    `Current process: ${answers.currentProcess.trim() || "(not provided)"}`,
    `Existing tools: ${answers.existingTools.trim() || "(not provided)"}`,
    `Who is affected: ${answers.whoAffected.trim() || "(not provided)"}`,
    `Desired improvement: ${answers.desiredOutcome.trim() || "(not provided)"}`,
    "",
    "Preliminary assessment (from the site — not a full audit):",
    `- Likely bottleneck: ${result.likelyBottleneck}`,
    `- Suggested first intervention: ${result.interventionLabel}`,
    `- Rationale: ${result.interventionRationale}`,
    "",
    "I would like to discuss next steps.",
    "",
  ].join("\n");
}
