import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import { company, contact, contactLinks } from "@/lib/content";
import BrandMark from "@/components/brand/BrandMark";
import HandzJStrike from "@/components/brand/HandzJStrike";

export const metadata: Metadata = {
  title: "About",
  description:
    "About HandzJ Tech Solutions — we make business operations work better through process improvement, practical software, integration and automation in Uganda and East Africa.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About — HandzJ Tech Solutions",
    description:
      "Business operations engineering: understand the problem, choose the right intervention, make it work.",
    url: "/about",
    type: "website",
  },
};

export default function AboutPage() {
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
            className="rounded-lg bg-ink p-6 sm:p-8 inline-block shadow-hj-depth"
            data-hj-reveal
          >
            <BrandMark variant="wordmark" href={null} />
          </div>
          <div
            className="mt-6"
            data-hj-reveal="fade"
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
          >
            <HandzJStrike tone="green" angled className="w-14" />
          </div>
          <div
            data-hj-reveal
            style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
          >
            <SectionHeading
              as="h1"
              title="About the company"
              description={company.promise}
            />
          </div>
          <p
            className="mt-4 max-w-2xl text-base text-ink/80"
            data-hj-reveal
            style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
          >
            {company.tagline}
          </p>
          <p
            className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/65"
            data-hj-reveal
            style={{ "--reveal-delay": "200ms" } as React.CSSProperties}
          >
            {company.positioning}
          </p>
        </Container>
      </section>

      {/* Three facts */}
      <section className="bg-ink py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              {
                title: "What we do",
                body: "Help businesses solve operational problems with the right mix of process improvement, software, integration and automation — including lending and business-management systems where they fit.",
              },
              {
                title: "Where we work",
                body: company.market,
              },
              {
                title: "How we work",
                body: company.serviceModel,
              },
            ].map((item, i) => (
              <div
                key={item.title}
                className="hj-card-dark p-6"
                data-hj-reveal
                style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
              >
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{item.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Content note */}
      <section className="border-t border-mist bg-ivory py-16 sm:py-20">
        <Container>
          <div data-hj-reveal>
            <SectionHeading
              as="h2"
              title="A note on what's on this site"
              description="We publish what we can verify, and mark the rest as pending rather than guess."
            />
          </div>
          <p
            className="mt-6 max-w-2xl text-sm leading-relaxed text-ink/70"
            data-hj-reveal
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
          >
            We don&apos;t yet publish a company history, team bios, an office
            address, or client statistics on this site — that content is
            pending and will be added once it&apos;s confirmed. If you&apos;d like to
            know more about us directly, reach out by phone, WhatsApp, or
            email.
          </p>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-ink py-16 sm:py-20">
        <Container>
          <div
            className="flex flex-col items-start gap-8 rounded border border-white/10 bg-ink-soft p-8 shadow-hj-depth sm:flex-row sm:items-center sm:justify-between sm:p-10"
            data-hj-reveal="scale"
          >
            <SectionHeading
              as="h2"
              tone="dark"
              title="Get in touch"
              description={contact.email}
            />
            <div className="flex flex-shrink-0 flex-wrap gap-4">
              <Button href="/contact">Contact us</Button>
              <Button href={contactLinks.whatsappHref} external variant="secondary">
                WhatsApp us
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
