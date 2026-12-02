import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import DiagnosticWizard from "@/components/diagnostic/DiagnosticWizard";
import { company, engagementSteps } from "@/lib/content";
import { diagnosticConfig } from "@/lib/diagnostic";

export const metadata: Metadata = {
  title: `${diagnosticConfig.displayName} — Operations Diagnostic`,
  description:
    "Kazi by HandzJ: describe an operational problem and receive a preliminary assessment — practical next steps for process, systems, integration or automation in Uganda and East Africa.",
  alternates: { canonical: "/diagnostic" },
  openGraph: {
    title: "Kazi by HandzJ — Diagnose · Optimise · Transform",
    description: "Something in your business isn't working as it should? Understand the problem and identify a practical way forward.",
    url: "/diagnostic",
    type: "website",
    images: [{ url: "/brand/kazi-branding-dark-web.png" }],
  },
};

export default function DiagnosticPage() {
  return (
    <>
      {/* Hero — deep ink, Kazi brand art */}
      <section className="border-b border-white/10 bg-ink-deep text-white">
        <Container className="py-10 sm:py-14">
          {/* Orange section marker — decisive action */}
          <div className="mb-6 flex items-center gap-3">
            <div className="h-6 w-1 rounded-full bg-brand-orange" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-orange">
              {diagnosticConfig.descriptor}
            </span>
          </div>
          <div className="overflow-hidden rounded-lg border border-white/10 shadow-hj-depth-lg" data-hj-reveal="scale">
            <Image
              src={diagnosticConfig.brandImage}
              alt="Kazi by HandzJ — Diagnose, Optimise, Transform"
              width={1000}
              height={667}
              className="h-auto w-full object-cover object-center"
              priority
              sizes="(max-width: 1280px) 100vw, 1200px"
            />
          </div>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/70" data-hj-reveal>
            {diagnosticConfig.intro}{" "}
            <span className="text-white/90">
              Kazi is a HandzJ experience — not a separate company. Preliminary guidance only; deeper work is scoped after conversation.
            </span>
          </p>
          <p className="mt-3 text-sm font-medium text-brand">{company.promise}</p>
        </Container>
      </section>

      {/* Wizard — white surface, clean focus */}
      <section className="border-b border-mist bg-white py-12 sm:py-16">
        <Container>
          <DiagnosticWizard />
        </Container>
      </section>

      {/* Engagement path — graphite, amber step numbers */}
      <section className="bg-ink-soft py-16 sm:py-20">
        <Container>
          <div data-hj-reveal>
            <SectionHeading
              as="h2"
              tone="dark"
              title={diagnosticConfig.pathLabel}
              description="Commercial pathway after the preliminary guide — scope and pricing depend on the real requirements."
              strike="amber"
            />
          </div>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {engagementSteps.map((s, i) => (
              <li
                key={s.step}
                className="rounded border border-white/10 bg-ink p-5"
                data-hj-reveal
                style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}
              >
                {/* Amber step number — deliberate accent on graphite */}
                <p className="text-xs font-bold text-brand-amber">Step {s.step}</p>
                <p className="mt-2 text-sm font-semibold text-white">{s.title}</p>
                <p className="mt-2 text-xs leading-relaxed text-white/60">{s.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
