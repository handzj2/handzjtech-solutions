import Container from "@/components/Container";
import Button from "@/components/Button";
import HandzJStrike from "@/components/brand/HandzJStrike";
import BrandMark from "@/components/brand/BrandMark";

export default function NotFound() {
  return (
    <>
      {/* Dark hero — identity remains even on error */}
      <section className="bg-ink-deep border-b border-white/10">
        <Container className="py-20 sm:py-28">
          <div className="system-line mb-6 max-w-[8rem] text-brand" aria-hidden="true">
            <span className="system-line-bar" />
          </div>
          <div className="inline-block rounded-md bg-ink-soft px-3 py-2 shadow-hj-depth mb-6">
            <BrandMark variant="lockup" href={null} />
          </div>
          {/* Amber large 404 — deliberate accent */}
          <p className="text-7xl font-bold tracking-tight text-brand-amber sm:text-8xl" aria-hidden="true">404</p>
          <h1 className="hj-heading hj-heading--display mt-4 text-2xl text-white sm:text-3xl">
            We couldn&apos;t find that page.
          </h1>
          <div className="mt-4">
            <HandzJStrike tone="ivory" angled className="w-12" />
          </div>
          <p className="mt-6 max-w-md text-base leading-relaxed text-white/65">
            The page you&apos;re looking for doesn&apos;t exist or may have moved. Use the navigation above or return home.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/" variant="cta">Back to home</Button>
            <Button href="/contact" variant="onDark">Contact us</Button>
            <Button href="/diagnostic" variant="onDark">Start Kazi</Button>
          </div>
        </Container>
      </section>

      {/* Quick links — help them find what they were looking for */}
      <section className="bg-ivory py-12 sm:py-16">
        <Container>
          <p className="hj-eyebrow mb-6">Where to go</p>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Solutions", href: "/solutions", desc: "What we do and how we work" },
              { label: "Products", href: "/products", desc: "Lending, POS and digital receipts software" },
              { label: "Projects", href: "/projects", desc: "Client sites and HandzJ products" },
              { label: "About", href: "/about", desc: "About the company" },
            ].map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="group flex flex-col rounded border border-mist bg-white p-4 transition-all duration-200 hover:border-brand/30 hover:shadow-hj-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <span className="text-sm font-semibold text-ink group-hover:text-brand transition-colors duration-150">{item.label}</span>
                  <span className="mt-1 text-xs text-ink/55">{item.desc}</span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
