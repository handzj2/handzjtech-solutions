import Container from "@/components/Container";
import Button from "@/components/Button";
import ProductWordmark from "@/components/brand/ProductWordmark";
import HandzJStrike from "@/components/brand/HandzJStrike";

export default function NotFound() {
  return (
    <section className="bg-ivory">
      <Container className="flex min-h-[60vh] flex-col items-start justify-center py-20">
        <div className="system-line mb-6 max-w-[8rem] text-brand" aria-hidden="true">
          <span className="system-line-bar" />
        </div>
        <p className="hj-eyebrow">404</p>
        <h1 className="hj-heading hj-heading--display mt-3 text-2xl text-ink sm:text-3xl">
          We couldn&apos;t find that page
        </h1>
        <div className="mt-4">
          <HandzJStrike tone="amber" className="w-12" />
        </div>
        <p className="mt-5 max-w-md text-base leading-relaxed text-ink/70">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
          Return to{" "}
          <span className="inline-block align-middle">
            <ProductWordmark id="handzj" size="sm" surface="light" />
          </span>{" "}
          or contact us and we&apos;ll point you the right way.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/">Back to home</Button>
          <Button href="/contact" variant="secondary">
            Contact us
          </Button>
          <Button href="/diagnostic" variant="ghost">
            Operations Diagnostic
          </Button>
        </div>
      </Container>
    </section>
  );
}
