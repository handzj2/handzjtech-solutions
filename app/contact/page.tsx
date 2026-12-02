import type { Metadata } from "next";
import BrandMark from "@/components/brand/BrandMark";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import HandzJStrike from "@/components/brand/HandzJStrike";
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
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact — HandzJ Tech Solutions",
    description: "Reach us by phone, WhatsApp, or email. Request a demo or discuss lending software, business systems, or process automation.",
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
      {/* Hero — graphite, anchored identity */}
      <section className="border-b border-white/10 bg-ink-soft">
        <Container className="py-16 sm:py-20">
          <div className="system-line mb-6 max-w-[10rem] text-brand" aria-hidden="true" data-hj-reveal="fade">
            <span className="system-line-bar" />
          </div>
          <div className="mb-6 inline-block rounded-md bg-ink px-3 py-2 shadow-hj-depth" data-hj-reveal>
            <BrandMark variant="lockup" href={null} />
          </div>
          <div data-hj-reveal style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
            <SectionHeading
              as="h1"
              tone="dark"
              title="Contact"
              description="Reach us by phone, WhatsApp, or email. If you used the Operations Diagnostic, share that summary when you message us."
              strike="green"
            />
          </div>
          {contextSummary ? (
            <div
              className="mt-6 inline-flex items-center gap-2 rounded border border-brand/30 bg-brand/10 px-4 py-2.5"
              data-hj-reveal
              style={{ "--reveal-delay": "140ms" } as React.CSSProperties}
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand flex-shrink-0" aria-hidden="true" />
              <p className="text-sm text-white/90">
                <span className="font-medium text-brand">You&apos;re asking about:</span>{" "}
                {contextSummary}
              </p>
            </div>
          ) : null}
        </Container>
      </section>

      {/* Contact methods — three distinct cards on deep ink */}
      <section className="bg-ink-deep py-16 sm:py-20">
        <Container>
          <div className="grid gap-5 sm:grid-cols-3" data-hj-reveal>
            {/* Phone — primary */}
            <a
              href={contactLinks.phoneHref}
              className="group flex flex-col rounded border border-white/10 bg-ink-soft p-6 transition-all duration-200 hover:border-brand/40 hover:shadow-hj-depth focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <div className="mb-3 h-6 w-1 rounded-full bg-brand transition-all duration-200 group-hover:w-8" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-widest text-brand">Call us</p>
              <p className="mt-2 text-lg font-semibold tracking-tight text-white">{contact.phone.display}</p>
              <p className="mt-2 text-xs text-white/45">Phone call</p>
              <div className="mt-4">
                <HandzJStrike tone="green" className="w-6" />
              </div>
            </a>

            {/* WhatsApp — orange accent */}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded border border-white/10 bg-ink-soft p-6 transition-all duration-200 hover:border-brand-orange/40 hover:shadow-hj-depth focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <div className="mb-3 h-6 w-1 rounded-full bg-brand-orange transition-all duration-200 group-hover:w-8" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-orange">WhatsApp</p>
              <p className="mt-2 text-lg font-semibold tracking-tight text-white">{contact.whatsapp.display}</p>
              <p className="mt-2 text-xs text-white/45">Opens WhatsApp with your context ready</p>
              <div className="mt-4">
                <HandzJStrike tone="amber" className="w-6" />
              </div>
            </a>

            {/* Email — amber accent */}
            <a
              href={emailHref}
              className="group flex flex-col rounded border border-white/10 bg-ink-soft p-6 transition-all duration-200 hover:border-brand-amber/40 hover:shadow-hj-depth focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <div className="mb-3 h-6 w-1 rounded-full bg-brand-amber transition-all duration-200 group-hover:w-8" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-amber">Email</p>
              <p className="mt-2 text-base font-semibold tracking-tight text-white break-all">{contact.email}</p>
              <p className="mt-2 text-xs text-white/45">Opens with your subject and context ready</p>
              <div className="mt-4">
                <HandzJStrike tone="amber" className="w-6" />
              </div>
            </a>
          </div>

          <p className="mt-10 max-w-2xl text-sm leading-relaxed text-white/50" data-hj-reveal>
            We work by phone, WhatsApp, email, remotely, or by arranged on-site visit. No physical office address is published at this time.
          </p>
        </Container>
      </section>

      {/* CTA — green surface */}
      <section className="bg-hj-green py-12 sm:py-16">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between" data-hj-reveal="scale">
            <div>
              <p className="text-sm font-semibold text-white">Not sure what to ask?</p>
              <p className="mt-1 text-sm text-white/75">Start the operations diagnostic — describe the problem and we&apos;ll guide the conversation.</p>
            </div>
            <Button href="/diagnostic" variant="cta" className="shrink-0">
              Start Kazi Diagnostic
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
