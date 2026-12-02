import type { Metadata } from "next";
import BrandMark from "@/components/brand/BrandMark";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import {
  contact,
  contactLinks,
  resolveContactContext,
  buildWhatsAppUrl,
  buildMailtoUrl,
  type ContactIntent,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact HandzJ Tech Solutions by phone (0781 909 507), WhatsApp (0757 632 884), or email (handzj2@gmail.com). Request a demo or discuss a product or automation need.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact — HandzJ Tech Solutions",
    description:
      "Reach us by phone, WhatsApp, or email. Request a demo or discuss lending software, business systems, or process automation.",
    url: "/contact",
    type: "website",
  },
};

type ContactPageProps = {
  searchParams?: Record<string, string | string[] | undefined>;
};

export default function ContactPage({ searchParams = {} }: ContactPageProps) {
  const ctx = resolveContactContext({
    intent: searchParams.intent,
    product: searchParams.product,
    capability: searchParams.capability,
    project: searchParams.project,
  });

  const intent: ContactIntent = ctx.intent ?? "general";
  const subjectLabel = ctx.subjectLabel ?? undefined;

  const whatsappHref = buildWhatsAppUrl({ intent, subjectLabel });
  const emailHref = buildMailtoUrl({ intent, subjectLabel });

  const contextSummary =
    ctx.subjectLabel || ctx.intentLabel
      ? [ctx.intentLabel, ctx.subjectLabel].filter(Boolean).join(" · ")
      : null;

  return (
    <>
      {/* Hero */}
      <section className="border-b border-mist bg-ivory">
        <Container className="py-16 sm:py-20">
          <div
            className="system-line mb-6 max-w-[10rem] text-brand"
            aria-hidden="true"
            data-hj-reveal="fade"
          >
            <span className="system-line-bar" />
          </div>
          <div
            className="mb-6 inline-block rounded-md bg-ink px-3 py-2 shadow-hj-depth"
            data-hj-reveal
          >
            <BrandMark variant="lockup" href={null} />
          </div>
          <div
            data-hj-reveal
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
          >
            <SectionHeading
              as="h1"
              title="Contact"
              description="Reach us by phone, WhatsApp, or email. A contact form will be added once a processor is confirmed. If you used the Operations Diagnostic, share that summary when you message us."
              strike="green"
            />
          </div>
          {contextSummary ? (
            <p
              className="mt-6 max-w-2xl rounded border border-mist bg-white px-4 py-3 text-sm text-ink"
              data-hj-reveal
              style={{ "--reveal-delay": "140ms" } as React.CSSProperties}
            >
              <span className="font-medium text-brand">You&apos;re asking about:</span>{" "}
              {contextSummary}
            </p>
          ) : null}
        </Container>
      </section>

      {/* Contact methods */}
      <section className="bg-ink py-16 sm:py-20">
        <Container>
          <div
            className="flex flex-col gap-4 sm:flex-row sm:flex-wrap"
            data-hj-reveal
          >
            <Button href={contactLinks.phoneHref}>
              Call {contact.phone.display}
            </Button>
            <Button href={whatsappHref} external variant="secondary">
              WhatsApp {contact.whatsapp.display}
            </Button>
            <Button href={emailHref} variant="secondary">
              Email {contact.email}
            </Button>
          </div>
          <p
            className="mt-10 max-w-2xl text-sm leading-relaxed text-white/55"
            data-hj-reveal
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
          >
            We currently work by phone, WhatsApp, email, remotely, or by arranged
            on-site visit. No physical office address is published at this time.
          </p>
        </Container>
      </section>
    </>
  );
}
