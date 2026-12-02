/**
 * Need Help — data model, categories and WhatsApp message builder.
 *
 * Content matches the approved directive specification exactly.
 * WhatsApp number: +256757632884 (existing contact.whatsapp.raw).
 */

export type CategoryId =
  | "website"
  | "software"
  | "automation"
  | "integration"
  | "process"
  | "something-else";

export type Category = {
  id: CategoryId;
  label: string;
  description: string;
  icon: string; // SVG path data
};

export type FollowUpOption = {
  id: string;
  label: string;
};

export const categories: Category[] = [
  {
    id: "website",
    label: "Website & digital presence",
    description: "Build or improve your online presence.",
    icon: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  },
  {
    id: "software",
    label: "Business software",
    description: "Get software built around your operations.",
    icon: "M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18",
  },
  {
    id: "automation",
    label: "Workflow automation",
    description: "Reduce repetitive work and manual processes.",
    icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
  },
  {
    id: "integration",
    label: "Systems integration",
    description: "Connect your tools, systems and data.",
    icon: "M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  },
  {
    id: "process",
    label: "Business process improvement",
    description: "Make the way your business works better.",
    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
  },
  {
    id: "something-else",
    label: "Something else",
    description: "Tell us what you have in mind.",
    icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
  },
];

export const followUpOptions: Record<CategoryId, FollowUpOption[]> = {
  website: [
    { id: "new-website", label: "New website" },
    { id: "improve-existing", label: "Improve an existing website" },
    { id: "online-presence", label: "Business online presence" },
    { id: "other-website", label: "Other website requirements" },
  ],
  software: [
    { id: "lending", label: "Lending and financial management" },
    { id: "retail", label: "Retail and sales management" },
    { id: "payroll", label: "Payroll and staff management" },
    { id: "custom", label: "Custom business software" },
    { id: "other-software", label: "Other software requirements" },
  ],
  automation: [
    { id: "repetitive-tasks", label: "Repetitive business tasks" },
    { id: "reporting", label: "Reporting and data processing" },
    { id: "workflow-improvement", label: "Workflow improvement" },
    { id: "other-automation", label: "Other automation requirements" },
  ],
  integration: [
    { id: "connect-systems", label: "Connect existing systems" },
    { id: "connect-tools", label: "Connect business tools" },
    { id: "data-exchange", label: "Data exchange" },
    { id: "reporting-integration", label: "Reporting integration" },
    { id: "other-integration", label: "Other integration requirements" },
  ],
  process: [
    { id: "improve-process", label: "Improve an existing process" },
    { id: "reduce-manual", label: "Reduce manual work" },
    { id: "visibility", label: "Improve operational visibility" },
    { id: "review-workflow", label: "Review an existing workflow" },
    { id: "other-process", label: "Other business challenges" },
  ],
  "something-else": [],
};

export type EnquiryJourney = {
  category: CategoryId | null;
  followUps: string[];
  description: string;
  timestamp: string;
};

export function emptyJourney(): EnquiryJourney {
  return {
    category: null,
    followUps: [],
    description: "",
    timestamp: new Date().toISOString(),
  };
}

export function getCategoryLabel(id: CategoryId): string {
  return categories.find((c) => c.id === id)?.label ?? id;
}

export function getFollowUpLabel(categoryId: CategoryId, optionId: string): string {
  return (
    followUpOptions[categoryId]?.find((o) => o.id === optionId)?.label ?? optionId
  );
}

/**
 * Build a WhatsApp message from the visitor's enquiry journey.
 * Returns the full URL-encoded wa.me link.
 */
export function buildWhatsAppEnquiry(journey: EnquiryJourney): string {
  const whatsappNumber = "256757632884";

  if (!journey.category) {
    return `https://wa.me/${whatsappNumber}`;
  }

  const categoryLabel = getCategoryLabel(journey.category);

  const followUpLines =
    journey.followUps.length > 0
      ? journey.followUps
          .map((id) => `  • ${getFollowUpLabel(journey.category!, id)}`)
          .join("\n")
      : "  • (no specific option selected)";

  const descriptionSection = journey.description.trim()
    ? `\nAdditional details:\n${journey.description.trim()}\n`
    : "";

  const message = [
    "Hello HandzJ,",
    "",
    `I would like help with: ${categoryLabel}.`,
    "",
    "My requirements:",
    followUpLines,
    descriptionSection,
    "I would like to discuss how HandzJ can help.",
    "",
  ].join("\n");

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
