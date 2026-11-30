import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Container from "@/components/Container";
import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import ProjectPreview from "@/components/ProjectPreview";
import {
  company,
  products,
  automationCategories,
  projects,
  capabilityAreas,
  buildWhatsAppUrl,
  buildContactPageHref,
} from "@/lib/content";
import { diagnosticConfig } from "@/lib/diagnostic";
import HandzJStrike from "@/components/brand/HandzJStrike";
import ProductWordmark, { wordmarkIdForProductSlug } from "@/components/brand/ProductWordmark";
import BrandMark from "@/components/brand/BrandMark";

export const metadata: Metadata = {
  title: {
    absolute: `${company.name} — ${company.promise}`,
  },
  description:
    "HandzJ Tech Solutions makes business operations work better — process improvement, systems, integration and automation for SMEs, retail, financial services and agriculture in Uganda and East Africa.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${company.name} — ${company.promise}`,
    description:
      "Solve operational problems with practical process, software, integration and automation. Start with a Business Operations Diagnostic.",
    url: "/",
    type: "website",
  },
};

export default function HomePage() {
  const demoWhatsApp = buildWhatsAppUrl({ intent: "general" });
  const [featuredProject, ...supportingProjects] = projects;

  return (
    <>
      {/* LIGHT hero — operations-first positioning */}
      <section className="relative border-b border-mist bg-ivory">
        <Container className="py-20 sm:py-28 lg:py-32">
          <div className="max-w-3xl">
            <div className="system-line mb-6 max-w-[12rem] text-brand" aria-hidden="true">
              <span className="system-line-bar" />
            </div>
            <div className="inline-block rounded-md bg-ink px-3 py-2 shadow-hj-depth">
              <BrandMark variant="lockup" href={null} priority />
            </div>
            <h1 className="hj-heading hj-heading--display mt-6 text-3xl text-ink sm:text-4xl lg:text-5xl">
              {company.promise}
            </h1>
            <div className="mt-4">
              <HandzJStrike tone="amber" angled className="w-16" />
            </div>
            <p className="mt-4 text-base font-medium text-ink/80 sm:text-lg">
              {company.tagline}
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
              {company.positioning} Approach us with a real business challenge —
              even when you are not sure which technology you need. We work with
              SMEs, retailers, financial services, agriculture and teams running
              on spreadsheets, WhatsApp and disconnected tools across Uganda and
              East Africa.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/diagnostic">{diagnosticConfig.shortName}</Button>
              <Button href={demoWhatsApp} external variant="secondary">
                Chat on WhatsApp
              </Button>
            </div>
            <p className="mt-6 text-sm text-ink/55">
              Or explore{" "}
              <Link
                href="/solutions"
                className="font-medium text-brand hover:text-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                how we help
              </Link>
              ,{" "}
              <Link
                href="/products"
                className="font-medium text-brand hover:text-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                products
              </Link>
              , and{" "}
              <Link
                href="/projects"
                className="font-medium text-brand hover:text-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                selected work
              </Link>
              .
            </p>
          </div>
        </Container>
      </section>

      {/* Brand splash — official HandzJ branding art */}
      <section className="border-b border-mist bg-ink" aria-label="HandzJ Tech Solutions brand">
        <Container className="py-10 sm:py-12">
          <div className="overflow-hidden rounded-lg border border-white/10 shadow-hj-depth">
            <Image
              src="/brand/handzj-branding-splash-og.png"
              alt="HandzJ Tech Solutions — We Build Brands. We Power Systems. We Drive Growth. Software development, web solutions, automation, business solutions, and IT support."
              width={1200}
              height={675}
              className="h-auto w-full object-cover object-center"
              sizes="(max-width: 1280px) 100vw, 1200px"
              priority
            />
          </div>
        </Container>
      </section>

      {/* DARK — What problems we solve */}
      <section className="bg-ink py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                Why businesses come
              </p>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Operational problems — stated in plain language
              </h2>
              <div className="mt-5">
                <HandzJStrike tone="amber" angled className="w-14" />
              </div>
              <p className="mt-6 text-sm leading-relaxed text-white/65">
                You do not need a technology brief to start. If the work is
                slow, error-prone, or scattered across tools, that is enough
                context for a useful conversation.
              </p>
              <div className="mt-8">
                <Button href="/diagnostic">Describe your situation</Button>
              </div>
            </div>
            <ol className="lg:col-span-7 space-y-0 divide-y divide-white/10 border-y border-white/10">
              {[
                "Payments and collections that are hard to reconcile",
                "Stock or order records that do not match reality",
                "Systems and spreadsheets that do not talk to each other",
                "Reports that take too long to prepare",
                "Staff repeating the same manual steps every day",
                "Software that is in place but not serving the operation",
              ].map((item, i) => (
                <li
                  key={item}
                  className="flex gap-4 py-4 text-sm leading-relaxed text-white/80"
                >
                  <span className="w-7 shrink-0 font-semibold tabular-nums text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* LIGHT — Capabilities */}
      <section className="border-t border-mist bg-ivory py-16 sm:py-20">
        <Container>
          <SectionHeading
            as="h2"
            title="How HandzJ can help"
            description="Services organised around outcomes. The right intervention follows the problem — not the other way around."
          />
          <ul className="mt-12 grid gap-px overflow-hidden rounded border border-mist bg-mist sm:grid-cols-2 lg:grid-cols-4">
            {capabilityAreas.map((area) => (
              <li
                key={area.title}
                className="flex flex-col bg-white p-5 sm:p-6"
              >
                <p className="text-sm font-semibold tracking-tight text-ink">
                  {area.title}
                </p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/65">
                  {area.description}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/solutions">See solutions</Button>
            <Button href="/diagnostic" variant="secondary">
              {diagnosticConfig.shortName}
            </Button>
          </div>
        </Container>
      </section>

      {/* DARK — Software we build */}
      <section className="bg-ink py-20 sm:py-24">
        <Container>
          <SectionHeading
            as="h2"
            tone="dark"
            title="Operational software we build"
            description="Lending, business-management, and digital receipts systems — used where software is the right intervention, named without unverified feature claims."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <div
                key={product.slug}
                className="flex flex-col rounded border border-white/10 bg-ink-soft p-6 transition-colors hover:border-brand/40"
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
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href={buildContactPageHref({
                      intent: "product",
                      productSlug: product.slug,
                    })}
                    className="text-sm font-medium text-brand hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    Discuss this product
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* LIGHT — Automation */}
      <section className="border-t border-mist bg-ivory py-20 sm:py-24">
        <Container>
          <SectionHeading
            as="h2"
            title="Automation we deliver"
            description="High-level categories only; specifics are scoped per engagement. Current inventory — not a permanent ceiling."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {automationCategories.map((category) => (
              <li
                key={category.slug}
                className="flex flex-col rounded border border-mist bg-white px-5 py-4"
              >
                <p className="text-sm font-medium text-ink">{category.name}</p>
                <Link
                  href={buildContactPageHref({
                    intent: "automation",
                    capabilitySlug: category.slug,
                  })}
                  className="mt-3 text-sm font-medium text-brand hover:text-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  Automate this process
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Button href="/diagnostic" variant="secondary">
              Start {diagnosticConfig.shortName}
            </Button>
          </div>
        </Container>
      </section>

      {/* LIGHT — Selected work (image-led portfolio) */}
      <section className="border-t border-mist bg-ivory py-20 sm:py-24">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              as="h2"
              title="Selected work"
              description="Real client websites and HandzJ products. Screenshots show the live work; open a full site where one exists."
              strike="green"
            />
            <Link
              href="/projects"
              className="shrink-0 text-sm font-medium text-brand hover:text-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              View all projects
            </Link>
          </div>

          {featuredProject ? (
            <>
              {/* Featured — larger, editorial layout */}
              <article className="mt-12 overflow-hidden rounded border border-mist bg-white">
                <div className="grid lg:grid-cols-5">
                  <div className="p-3 sm:p-4 lg:col-span-3 lg:p-5">
                    <ProjectPreview
                      name={featuredProject.name}
                      liveUrl={featuredProject.liveUrl}
                      image={featuredProject.image}
                      imageAlt={featuredProject.imageAlt}
                      embeddable={featuredProject.embeddable}
                      priority
                      tone="light"
                    />
                  </div>
                  <div className="flex flex-col justify-center border-t border-mist p-6 sm:p-8 lg:col-span-2 lg:border-l lg:border-t-0">
                    <p className="text-xs font-medium uppercase tracking-wide text-brand">
                      {featuredProject.note}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                      {featuredProject.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink/70 sm:text-base">
                      {featuredProject.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      {featuredProject.liveUrl ? (
                        <Button href={featuredProject.liveUrl} external>
                          Visit live site
                        </Button>
                      ) : null}
                      <Button href="/projects" variant="secondary">
                        View project
                      </Button>
                    </div>
                  </div>
                </div>
              </article>

              {/* Supporting projects — image-led grid */}
              <ul className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {supportingProjects.map((project) => (
                  <li
                    key={project.slug}
                    className="flex flex-col overflow-hidden rounded border border-mist bg-white"
                  >
                    <div className="p-3 sm:p-4">
                      <ProjectPreview
                        name={project.name}
                        liveUrl={project.liveUrl}
                        image={project.image}
                        imageAlt={project.imageAlt}
                        embeddable={project.embeddable}
                        tone="light"
                      />
                    </div>
                    <div className="flex flex-1 flex-col border-t border-mist p-5">
                      <p className="text-xs font-medium uppercase tracking-wide text-brand">
                        {project.note}
                      </p>
                      <h3 className="mt-1 text-base font-semibold text-ink">
                        {project.name}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">
                        {project.description}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-medium text-brand hover:text-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                          >
                            Visit live site
                            <span className="sr-only">
                              {" "}
                              for {project.name} (opens in a new tab)
                            </span>
                          </a>
                        ) : (
                          <span className="text-sm text-ink/50">
                            Desktop application
                          </span>
                        )}
                        <Link
                          href="/projects"
                          className="text-sm font-medium text-ink/60 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                        >
                          Details
                        </Link>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </Container>
      </section>

      {/* DARK CTA */}
      <section className="bg-ink py-20 sm:py-24">
        <Container>
          <div className="flex flex-col items-start gap-8 rounded border border-white/10 bg-ink-soft p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <SectionHeading
              as="h2"
              tone="dark"
              title="Ready to improve how the work gets done?"
              description="Start with the operations diagnostic, or contact us with the problem you are facing. Implementation scope depends on the real requirements."
            />
            <div className="flex flex-shrink-0 flex-wrap gap-4">
              <Button href="/diagnostic">{diagnosticConfig.shortName}</Button>
              <Button href={buildContactPageHref({ intent: "general" })} variant="secondary">
                Contact us
              </Button>
              <Button
                href={buildWhatsAppUrl({ intent: "general" })}
                external
                variant="secondary"
              >
                WhatsApp
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
