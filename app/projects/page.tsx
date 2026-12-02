import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import ProjectPreview from "@/components/ProjectPreview";
import HandzJStrike from "@/components/brand/HandzJStrike";
import {
  projects,
  automationCategories,
  buildContactPageHref,
  buildWhatsAppUrl,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Client websites and HandzJ product deployments: Runda Technologies, Busia Farmers Supplies, Bingo Vintage, HandzJ Digital Receipts, HZ SENTE, and HZ Finance.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects — HandzJ Tech Solutions",
    description: "Client websites and HandzJ product deployments.",
    url: "/projects",
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-mist bg-ivory">
        <Container className="py-16 sm:py-20">
          <div className="system-line mb-6 max-w-[10rem] text-brand" aria-hidden="true" data-hj-reveal="fade">
            <span className="system-line-bar" />
          </div>
          <div data-hj-reveal>
            <SectionHeading
              as="h1"
              title="Projects"
              description="Client websites and HandzJ product deployments. Load a live preview where the site allows embedding, or open the full site to evaluate the work."
              strike="green"
            />
          </div>
        </Container>
      </section>

      {/* Project list — alternates bg-ink-deep and bg-ink-soft for visual rhythm */}
      <section className="bg-ink-deep py-16 sm:py-20">
        <Container>
          <ul className="grid gap-10 lg:gap-12">
            {projects.map((project, index) => (
              <li
                key={project.slug}
                className="overflow-hidden rounded border border-white/10 bg-ink-soft shadow-hj-depth"
                data-hj-reveal
                style={{ "--reveal-delay": `${index * 70}ms` } as React.CSSProperties}
              >
                {/* Colour-coded top border per project type */}
                <div
                  className={`h-0.5 w-full ${project.note === "HandzJ product" ? "bg-brand-orange" : "bg-brand"}`}
                  aria-hidden="true"
                />

                <div className="grid gap-0 lg:grid-cols-2">
                  <div className="border-b border-white/10 p-4 sm:p-5 lg:border-b-0 lg:border-r lg:border-white/10">
                    <ProjectPreview
                      name={project.name}
                      liveUrl={project.liveUrl}
                      image={project.image}
                      imageAlt={project.imageAlt}
                      embeddable={project.embeddable}
                      priority={index === 0}
                      tone="dark"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-6 pl-7 sm:p-8 sm:pl-9">
                    {/* Orange label for products, green for client work */}
                    <p className={`text-xs font-semibold uppercase tracking-widest ${project.note === "HandzJ product" ? "text-brand-orange" : "text-brand"}`}>
                      {project.note}
                    </p>
                    <h2 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                      {project.name}
                    </h2>
                    <div className="mt-2">
                      <HandzJStrike
                        tone={project.note === "HandzJ product" ? "amber" : "green"}
                        className="w-8"
                      />
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
                      {project.description}
                    </p>
                    {project.embeddable ? (
                      <p className="mt-3 text-xs text-white/40">Interactive live preview available — load from the panel or open the full site.</p>
                    ) : project.liveUrl ? (
                      <p className="mt-3 text-xs text-white/40">This site does not allow embedding. Use the screenshot and open the full site.</p>
                    ) : (
                      <p className="mt-3 text-xs text-white/40">Desktop application — no public web URL. Screenshot from the installed product UI.</p>
                    )}
                    <div className="mt-6 flex flex-wrap gap-3">
                      {project.liveUrl ? (
                        <Button href={project.liveUrl} external>Visit live site</Button>
                      ) : null}
                      <Button
                        href={buildContactPageHref({ intent: "project", projectSlug: project.slug })}
                        variant="onDark"
                      >
                        Discuss a similar project
                      </Button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Capability context — ivory, back to light */}
      <section className="border-t border-mist bg-ivory py-16 sm:py-20">
        <Container>
          <div data-hj-reveal>
            <SectionHeading
              as="h2"
              title="The kind of work client projects involve"
              description="Client engagements typically draw on the same automation categories we offer directly — scoped to that client's systems and process."
            />
          </div>
          <ul className="mt-10 flex flex-wrap gap-3">
            {automationCategories.map((category) => (
              <li key={category.slug}
                className="rounded border border-mist bg-white px-4 py-2 text-sm text-ink transition-colors duration-150 hover:border-brand/30 hover:text-brand">
                {category.name}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* CTA — green surface */}
      <section className="bg-hj-green py-16 sm:py-20">
        <Container>
          <div
            className="flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between"
            data-hj-reveal="scale"
          >
            <SectionHeading
              as="h2"
              tone="dark"
              title="Have a project in mind?"
              description="Tell us what you're working on and we'll let you know if it's a fit."
            />
            <div className="flex flex-shrink-0 flex-wrap gap-4">
              <Button href={buildContactPageHref({ intent: "project" })} variant="cta">
                Contact us
              </Button>
              <Button href={buildWhatsAppUrl({ intent: "project" })} external variant="onDark">
                WhatsApp
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
