import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import DiagnosticWizard from "@/components/diagnostic/DiagnosticWizard";
import ProductWordmark from "@/components/brand/ProductWordmark";
import HandzJStrike from "@/components/brand/HandzJStrike";
import { company, engagementSteps } from "@/lib/content";
import { diagnosticConfig } from "@/lib/diagnostic";

export const metadata: Metadata = {
  title: diagnosticConfig.displayName,
  description:
    "Describe an operational problem and receive a preliminary assessment from HandzJ Tech Solutions — practical next steps for process, systems, integration or automation in Uganda and East Africa.",
  alternates: {
    canonical: "/diagnostic",
  },
  openGraph: {
    title: `${diagnosticConfig.displayName} — HandzJ Tech Solutions`,
    description:
      "Something in your business isn't working as it should? Understand the problem and identify a practical way forward.",
    url: "/diagnostic",
    type: "website",
  },
};

export default function DiagnosticPage() {
  return (
    <>
      <section className="border-b border-mist bg-hj-dark text-white">
        <Container className="py-16 sm:py-20">
          <div className="max-w-3xl">
            <ProductWordmark
              id="operations-diagnostic"
              size="xl"
              surface="dark"
            />
            <div className="mt-6">
              <HandzJStrike tone="amber" angled className="w-20" />
            </div>
            <p className="mt-6 text-lg font-medium text-ivory/90">
              {company.promise}
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/65">
              {diagnosticConfig.intro} This guided experience is part of{" "}
              {company.name} — not a separate company identity. It produces
              preliminary guidance only; deeper work is scoped after conversation.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-b border-mist bg-white py-12 sm:py-16">
        <Container>
          <DiagnosticWizard />
        </Container>
      </section>

      <section className="bg-ink py-16 sm:py-20">
        <Container>
          <SectionHeading
            as="h2"
            tone="dark"
            title={diagnosticConfig.pathLabel}
            description="Commercial pathway after the preliminary guide — scope and pricing depend on the real requirements."
          />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {engagementSteps.map((s) => (
              <li
                key={s.step}
                className="rounded border border-white/10 bg-ink-soft p-5 shadow-hj-depth"
              >
                <p className="text-xs font-semibold text-brand">Step {s.step}</p>
                <p className="mt-2 text-sm font-semibold text-white">{s.title}</p>
                <p className="mt-2 text-xs leading-relaxed text-white/60">
                  {s.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
