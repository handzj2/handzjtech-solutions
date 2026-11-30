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
      <section className="border-b border-mist bg-ivory">
        <Container className="py-16 sm:py-20">
          <div className="system-line mb-6 max-w-[10rem] text-brand" aria-hidden="true">
            <span className="system-line-bar" />
          </div>
          <div className="rounded-lg bg-ink p-6 sm:p-8 inline-block shadow-hj-depth">
            <BrandMark variant="wordmark" href={null} />
          </div>
          <div className="mt-6">
            <HandzJStrike tone="green" angled className="w-14" />
          </div>
          <SectionHeading
            as="h1"
            title="About the company"
            description={company.promise}
          />
          <p className="mt-4 max-w-2xl text-base text-ink/80">{company.tagline}</p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/65">
            {company.positioning}
          </p>
        </Container>
      </section>

      <section className="bg-ink py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 sm:grid-cols-3">
            <div className="rounded border border-white/10 bg-ink-soft p-6">
              <p className="text-sm font-semibold text-white">What we do</p>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                Help businesses solve operational problems with the right mix of
                process improvement, software, integration and automation —
                including lending and business-management systems where they fit.
              </p>
            </div>
            <div className="rounded border border-white/10 bg-ink-soft p-6">
              <p className="text-sm font-semibold text-white">Where we work</p>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                {company.market}
              </p>
            </div>
            <div className="rounded border border-white/10 bg-ink-soft p-6">
              <p className="text-sm font-semibold text-white">How we work</p>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                {company.serviceModel}
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-mist bg-ivory py-16 sm:py-20">
        <Container>
          <SectionHeading
            as="h2"
            title="A note on what's on this site"
            description="We publish what we can verify, and mark the rest as pending rather than guess."
          />
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink/70">
            We don&apos;t yet publish a company history, team bios, an office
            address, or client statistics on this site — that content is
            pending and will be added once it&apos;s confirmed. If you&apos;d like to
            know more about us directly, reach out by phone, WhatsApp, or
            email.
          </p>
        </Container>
      </section>

      <section className="bg-ink py-16 sm:py-20">
        <Container>
          <div className="flex flex-col items-start gap-8 rounded border border-white/10 bg-ink-soft p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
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
