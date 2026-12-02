import Container from "@/components/Container";
import HandzJStrike from "@/components/brand/HandzJStrike";
import Link from "next/link";

type LegalPageProps = {
  title: string;
  description: string;
  updated: string;
  children: React.ReactNode;
};

/**
 * Shared shell for all legal / policy pages.
 * Provides a branded hero header and consistent document layout.
 */
export default function LegalPage({ title, description, updated, children }: LegalPageProps) {
  return (
    <>
      {/* Branded hero — graphite surface, consistent with other inner pages */}
      <section className="border-b border-white/10 bg-ink-soft">
        <Container className="py-12 sm:py-16">
          <div className="system-line mb-5 max-w-[8rem] text-brand" aria-hidden="true">
            <span className="system-line-bar" />
          </div>
          <p className="hj-eyebrow mb-3">Legal</p>
          <h1 className="hj-heading text-2xl text-white sm:text-3xl">{title}</h1>
          <div className="mt-3">
            <HandzJStrike tone="amber" className="w-10" />
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/65">{description}</p>
          <p className="mt-3 text-xs text-white/35">Last updated: {updated}</p>
        </Container>
      </section>

      {/* Document body — ivory background */}
      <section className="bg-ivory py-12 sm:py-16">
        <Container>
          <div className="max-w-2xl">
            {children}
          </div>
          {/* Back link */}
          <div className="mt-16 border-t border-mist pt-8">
            <Link
              href="/"
              className="text-sm font-medium text-brand transition-colors hover:text-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              ← Back to HandzJ Tech Solutions
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
