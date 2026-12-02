import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import {
  company,
  products,
  automationCategories,
  capabilityAreas,
  engagementSteps,
  buildContactPageHref,
  buildWhatsAppUrl,
} from "@/lib/content";
import { diagnosticConfig } from "@/lib/diagnostic";
import ProductWordmark, { wordmarkIdForProductSlug } from "@/components/brand/ProductWordmark";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Business operations solutions from HandzJ Tech Solutions: assessment, software, integration, automation and digital systems for SMEs, retail, financial services and agriculture.",
  alternates: {
    canonical: "/solutions",
  },
  openGraph: {
    title: "Solutions — HandzJ Tech Solutions",
    description:
      "We make business operations work better — process, systems, integration and automation matched to the real problem.",
    url: "/solutions",
    type: "website",
  },
};

export default function SolutionsPage() {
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
          <div data-hj-reveal>
            <SectionHeading
              as="h1"
              title="Solutions"
              description={company.promise}
              eyebrow="How we help"
              strike="green"
            />
          </div>
          <p
            className="mt-4 max-w-2xl text-base leading-relaxed text-ink/75"
            data-hj-reveal
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
          >
            {company.positioning}
          </p>
          <p
            className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/65"
            data-hj-reveal
            style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
          >
            We work with businesses that run on a mix of people, spreadsheets,
            WhatsApp, mobile money and software that may not talk to each other.
            Bring the operational problem — we help identify whether the next
            step is process change, configuration, integration, automation,
            software or a combination.
          </p>
          <div
            className="mt-8"
            data-hj-reveal
            style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
          >
            <Button href="/diagnostic">{diagnosticConfig.displayName}</Button>
          </div>
        </Container>
      </section>

      {/* Capability areas */}
      <section className="border-b border-mist bg-white py-16 sm:py-20">
        <Container>
          <div data-hj-reveal>
            <SectionHeading
              as="h2"
              title="Capability areas"
              description="Organised by outcome. Existing products and automation categories sit underneath these capabilities."
            />
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {capabilityAreas.map((area, i) => (
              <li
                key={area.title}
                className="rounded border border-mist bg-ivory p-5 transition-colors duration-150 hover:border-brand/30 hover:bg-white"
                data-hj-reveal
                style={{ "--reveal-delay": `${i * 45}ms` } as React.CSSProperties}
              >
                <p className="text-sm font-semibold text-ink">{area.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">
                  {area.description}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Engagement steps */}
      <section className="bg-ink py-16 sm:py-20">
        <Container>
          <div data-hj-reveal>
            <SectionHeading
              as="h2"
              tone="dark"
              title="How engagement works"
              description="No invented prices. Scope and cost follow the actual requirements after we understand the problem."
            />
          </div>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {engagementSteps.map((s, i) => (
              <li
                key={s.step}
                className="hj-card-dark p-5"
                data-hj-reveal
                style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}
              >
                {/* Amber step number — refined emphasis */}
                <p className="text-xs font-semibold text-brand-amber">Step {s.step}</p>
                <p className="mt-2 text-sm font-semibold text-white">{s.title}</p>
                <p className="mt-2 text-xs leading-relaxed text-white/60">
                  {s.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Software */}
      <section className="bg-ink py-16 sm:py-20">
        <Container>
          <div
            className="mb-3 flex items-center gap-3"
            data-hj-reveal="fade"
          >
            <span className="h-px w-8 bg-brand" aria-hidden="true" />
            <p className="text-sm font-medium text-brand">Software</p>
          </div>
          <div data-hj-reveal>
            <SectionHeading
              as="h2"
              tone="dark"
              title="Software solutions"
              description="Lending, business-management, and digital receipts platforms. Full feature detail is published once verified from each product."
            />
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, i) => (
              <div
                key={product.slug}
                className="hj-card-dark flex flex-col p-6"
                data-hj-reveal
                style={{ "--reveal-delay": `${i * 55}ms` } as React.CSSProperties}
              >
                <p className="text-xs font-medium text-brand">{product.category}</p>
                <div className="mt-2">
                  {wordmarkIdForProductSlug(product.slug) ? (
                    <ProductWordmark
                      id={wordmarkIdForProductSlug(product.slug)!}
                      size="sm"
                      surface="dark"
                    />
                  ) : (
                    <p className="text-base font-semibold text-white">{product.name}</p>
                  )}
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/65">
                  {product.summary}
                </p>
                <Link
                  href={buildContactPageHref({
                    intent: "product",
                    productSlug: product.slug,
                  })}
                  className="mt-4 text-sm font-medium text-brand transition-colors duration-150 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  Discuss this product
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-8" data-hj-reveal>
            <Link
              href="/products"
              className="text-sm font-medium text-brand transition-colors duration-150 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              See all products →
            </Link>
          </div>
        </Container>
      </section>

      {/* Automation */}
      <section className="border-t border-mist bg-ivory py-16 sm:py-20">
        <Container>
          <div
            className="mb-3 flex items-center gap-3"
            data-hj-reveal="fade"
          >
            <span className="h-px w-8 bg-brand" aria-hidden="true" />
            <p className="text-sm font-medium text-brand">Automation</p>
          </div>
          <div data-hj-reveal>
            <SectionHeading
              as="h2"
              title="Automation solutions"
              description="We automate the manual, repetitive work behind day-to-day operations. Each engagement is scoped to the specific process — the categories below describe the kind of work, not a fixed package."
            />
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {automationCategories.map((category, i) => (
              <div
                key={category.slug}
                className="hj-card flex flex-col p-6"
                data-hj-reveal
                style={{ "--reveal-delay": `${i * 50}ms` } as React.CSSProperties}
              >
                <p className="text-xs font-medium text-brand">Capability</p>
                <p className="mt-2 text-base font-semibold text-ink">{category.name}</p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">
                  {category.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href={buildContactPageHref({
                      intent: "automation",
                      capabilitySlug: category.slug,
                    })}
                    className="text-sm font-medium text-brand transition-colors duration-150 hover:text-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    Automate this process
                  </Link>
                  <Link
                    href={buildWhatsAppUrl({
                      intent: "automation",
                      subjectLabel: category.name,
                    })}
                    className="text-sm font-medium text-ink/70 transition-colors duration-150 hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div
            className="mt-12 flex flex-col items-start gap-4 rounded border border-mist bg-white p-6 sm:flex-row sm:items-center sm:justify-between"
            data-hj-reveal
          >
            <div>
              <p className="text-base font-semibold text-ink">
                Not sure which process to start with?
              </p>
              <p className="mt-1 text-sm text-ink/65">
                Request an automation assessment — we&apos;ll help you narrow the scope.
              </p>
            </div>
            <Button href={buildContactPageHref({ intent: "assessment" })}>
              Request an Automation Assessment
            </Button>
          </div>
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
              title="Not sure which fits?"
              description="Tell us what you're trying to solve and we'll point you to the right product or automation approach."
            />
            <Button href={buildContactPageHref({ intent: "general" })}>
              Contact us
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
